import Papa from 'papaparse';
import {webLink} from './webLink';

export type Entry = { row: number; url: string; filename: string; raw: string };
type Batch = { rows: Entry[]; error?: 'size' | 'limit' | 'format' };
export const maxBytes = 512 * 1024;

export function parseBatch(source: string, csv: boolean): Batch {
  if (!source) return {rows:[]};
  if (source.length > maxBytes || new TextEncoder().encode(source).length > maxBytes) return {rows:[],error:'size'};
  const value = source.replace(/^\uFEFF/,'');
  let records: string[][] = [];
  let urlIndex = 0, nameIndex = -1, offset = 1;
  if (csv) {
    const firstLine = value.split(/\r?\n/,1)[0];
    const delimiter = /^"?\s*(name|url)\s*"?\s*;/i.test(firstLine) ? ';' : ',';
    const parsed = Papa.parse<string[]>(value,{delimiter,skipEmptyLines:'greedy',preview:102});
    if (parsed.errors.length) return {rows:[],error:'format'};
    records = parsed.data;
    const header = records[0]?.map(s=>s.trim().toLowerCase()) || [];
    if (header.includes('url')) {
      urlIndex = header.indexOf('url');
      nameIndex = header.indexOf('name');
      if (header.length !== (nameIndex < 0 ? 1 : 2)) return {rows:[],error:'format'};
      records.shift();
      offset++;
    }
  } else {
    records = value.split(/\r\n?|\n/).map(line=>[line]);
  }

  const rows: Entry[] = [];
  for (let i=0;i<records.length;i++) {
    const record = records[i];
    if (!csv && !record[0].trim()) continue;
    if (rows.length === 100) return {rows:[],error:'limit'};
    const raw = record[urlIndex]?.trim() || '';
    const label = nameIndex < 0 ? '' : (record[nameIndex] || '').trim();
    const stem = Array.from(label.normalize('NFC').replace(/[^\p{L}\p{N}\p{M}_-]+/gu,'-').replace(/^-+|-+$/g,'')).slice(0,48).join('') || 'qr';
    const filename = String(rows.length+1).padStart(3,'0') + '-' + stem + '.png';
    const url = record.length === (nameIndex < 0 ? 1 : 2) && !/^[\\/]|[\u0000-\u001f\u007f\uFFFD]/.test(raw) ? webLink(raw) : '';
    rows.push({row:i+offset,raw,filename,url:url.length <= 2000 ? url : ''});
  }
  return {rows};
}

export async function makeZip(rows: Entry[], progress: (count:number)=>void, signal: AbortSignal) {
  if (!rows.length || rows.length>100 || rows.some(r=>!r.url)) throw Error('Invalid batch');
  const [{default:QR}, {zipSync}] = await Promise.all([import('qrcode'),import('fflate')]);
  const files: Record<string,Uint8Array> = Object.create(null);
  for (const [index,row] of rows.entries()) {
    if (signal.aborted) throw Error('Cancelled');
    const png = await QR.toDataURL(row.url,{width:768,margin:4,errorCorrectionLevel:'M'});
    const data = atob(png.slice(png.indexOf(',')+1));
    const bytes = new Uint8Array(data.length);
    for (let i=0;i<data.length;i++) bytes[i]=data.charCodeAt(i);
    files[row.filename] = bytes;
    progress(index+1);
    await new Promise(resolve=>setTimeout(resolve,0));
  }
  if (signal.aborted) throw Error('Cancelled');
  // PNGs are already compressed.
  return zipSync(files,{level:0});
}
