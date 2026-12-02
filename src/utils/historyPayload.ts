import type { QRType, VCardData } from '../types';
import { formatPayload } from './qrFormatter';

// Split on unescaped semicolons, then undo the escapes used by the encoder.
function fields(value: string, vcard = false): string[] {
  const result: string[] = [];
  let field = '';
  for (let i = 0; i < value.length; i++) {
    const c = value[i];
    if (c === ';') {
      result.push(field);
      field = '';
    } else if (c === '\\' && i + 1 < value.length) {
      const escaped = value[++i];
      field += vcard && escaped === 'n' ? '\n' : escaped;
    } else {
      field += c;
    }
  }
  result.push(field);
  return result;
}

function contact(content: string): VCardData {
  const lines = new Map(content.split(/\r?\n/).map(line => {
    const colon = line.indexOf(':');
    return [line.slice(0, colon), line.slice(colon + 1)];
  }));
  const get = (key: string) => fields(lines.get(key) ?? '', true);
  const [lastName, firstName] = get('N');
  const [, , street, city, state, zip, country] = get('ADR;TYPE=WORK');
  return { lastName, firstName, street, city, state, zip, country,
    company: get('ORG')[0], jobTitle: get('TITLE')[0], phone: get('TEL;TYPE=CELL')[0],
    workPhone: get('TEL;TYPE=WORK')[0], email: get('EMAIL')[0], website: get('URL')[0], notes: get('NOTE')[0] };
}

function unpack(type: QRType, content: string) {
  switch (type) {
    case 'wifi': {
      const parts = new Map(fields(content.slice(5)).map(part => [part.slice(0, 1), part.slice(2)]));
      return { ssid: parts.get('S'), password: parts.get('P'), encryption: parts.get('T'), hidden: parts.get('H') === 'true' };
    }
    case 'whatsapp': {
      const url = new URL(content);
      return { countryCode: '', phoneNumber: '+' + url.pathname.slice(1), message: url.searchParams.get('text') ?? '' };
    }
    case 'email': {
      const url = new URL(content);
      return { email: content.slice(7).split('?')[0], subject: url.searchParams.get('subject') ?? '', body: url.searchParams.get('body') ?? '' };
    }
    case 'sms': {
      const [, phoneNumber, message] = /^smsto:([^:]*):([\s\S]*)$/.exec(content) ?? [];
      return { phoneNumber, message };
    }
    case 'maps': {
      const url = new URL(content);
      const query = url.searchParams.get('query') ?? '';
      const coordinates = url.search.includes(','); // The encoder escapes commas in street addresses.
      const [latitude, longitude] = coordinates ? query.split(',') : ['', ''];
      return { locationType: coordinates ? 'coordinates' : 'address', latitude, longitude, address: coordinates ? '' : query };
    }
    case 'vcard': return contact(content);
    case 'phone': return content.replace(/^tel:/, '');
    default: return content;
  }
}

export function restoreHistoryPayload(type: QRType, content: string) {
  try {
    const payload = unpack(type, content);
    if (formatPayload(type, payload) === content) return { type, payload };
  } catch {
    // Older entries may use encodings the current form cannot represent.
  }
  return { type: 'text' as const, payload: content };
}
