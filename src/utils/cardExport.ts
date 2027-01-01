import type { VCardData } from '../types';

export function vcfText(content: string) {
  const enc = new TextEncoder();
  return content.split(/\r?\n/).map(line => {
    let bytes = 0, result = '';
    for (const ch of line) {
      const size = enc.encode(ch).length;
      if (bytes + size > 75) {
        result += '\r\n ';
        bytes = 1;
      }
      result += ch;
      bytes += size;
    }
    return result;
  }).join('\r\n') + '\r\n';
}

export const palettes = [
  ['#10263e', '#bce9dd', '#ffffff'],
  ['#fff6e6', '#922f1e', '#39180f'],
  ['#332263', '#f3d6ff', '#ffffff']
] as const;

export async function renderCards(data: VCardData, content: string, style: number,
  logo: HTMLImageElement | null, scan: string, rtl: boolean) {
  const {default: QRCode} = await import('qrcode');
  const qr = QRCode.create(content, { errorCorrectionLevel: 'M' }).modules;
  const [bg, accent, ink] = palettes[style];
  const name = [data.firstName, data.lastName].filter(Boolean).join(' ').trim() || data.company || data.email || data.phone;
  const front = document.createElement('canvas'), back = document.createElement('canvas');
  let overflow = false;
  for (const canvas of [front, back]) {
    canvas.width = 1350;
    canvas.height = 750;
    const c = canvas.getContext('2d')!;
    const isFront = canvas === front;
    c.fillStyle = bg;
    c.fillRect(0,0,1350,750);
    c.fillStyle = accent;
    if (style === 0) c.fillRect(0,0,1350,18);
    if (style === 1) {
      c.lineWidth = 4;
      c.strokeStyle = accent;
      c.strokeRect(30,30,1290,690);
    }
    if (style === 2) {
      c.beginPath();
      c.arc(rtl ? 0 : 1350,0,180,0,Math.PI*2);
      c.fill();
    }
    const line = (value: string, y: number, size: number, width: number, color = ink as string, bold = false) => {
      if (!value) return;
      c.textAlign = rtl ? 'right' : 'left';
      c.direction = /[\u0590-\u08ff]/.test(value) ? 'rtl' : 'ltr';
      c.fillStyle = color;
      do {
        c.font = (bold ? '700 ' : '400 ') + size + 'px Arial, sans-serif';
        if (c.measureText(value).width <= width) break;
        size--;
      } while (size >= 30);
      if (size < 30) overflow = true;
      c.fillText(value, rtl ? 1250 : 100, y, width);
    };
    if (isFront) {
      if (logo) {
        const scale = Math.min(300/logo.width,140/logo.height);
        const w = logo.width*scale, h = logo.height*scale;
        c.drawImage(logo,rtl ? 1250-w : 100,160-h/2,w,h);
      } else {
        c.fillStyle = accent;
        c.fillRect(rtl ? 1130 : 100,145,120,12);
      }
      line(name,390,100,1140,ink,true);
      line(data.jobTitle,490,49,1130,accent);
      line(data.company !== name ? data.company : '',615,50,1130,ink,true);
    } else {
      line(scan,146,40,555,accent,true);
      const details = [data.phone,data.workPhone,data.email,data.website].filter(Boolean);
      if (!details.length) details.push(name);
      details.forEach((v,i) => line(v,300+i*94,42,555));
      // Preserve the full quiet zone and align every module to the pixel grid.
      const moduleSize = Math.floor(570/(qr.size+8));
      const side = moduleSize*(qr.size+8);
      const x = (rtl ? 365 : 985) - Math.floor(side/2);
      const y = 375 - Math.floor(side/2);
      c.fillStyle = 'white';
      c.fillRect(x,y,side,side);
      c.fillStyle = 'black';
      for (let row=0;row<qr.size;row++) for (let col=0;col<qr.size;col++) {
        if (qr.get(row,col)) c.fillRect(x+(col+4)*moduleSize,y+(row+4)*moduleSize,moduleSize,moduleSize);
      }
    }
  }
  return { images: [front.toDataURL(),back.toDataURL()], overflow };
}

export async function cardPDF(images: string[]) {
  const { PDFDocument } = await import('pdf-lib');
  const doc = await PDFDocument.create();
  const width = 90*72/25.4, height = 50*72/25.4;
  for (const image of images) {
    const png = await doc.embedPng(image);
    doc.addPage([width,height]).drawImage(png,{x:0,y:0,width,height});
  }
  return new Blob([new Uint8Array(await doc.save())], { type: 'application/pdf' });
}