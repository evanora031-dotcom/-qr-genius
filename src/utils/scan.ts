import jsQR from 'jsqr';

// Only expose explicit web addresses. Never fetch or navigate during decoding.
export function webDestination(raw: string) {
  if (!/^https?:\/\/[^/]/i.test(raw) || /[\s\\\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(raw)) return null;
  try {
    const url = new URL(raw);
    return url.username || url.password ? null : url;
  } catch {
    return null;
  }
}

export function readPixels(frame: ImageData) {
  return jsQR(frame.data, frame.width, frame.height, { inversionAttempts: 'attemptBoth' })?.data || null;
}

export function readFrame(canvas: HTMLCanvasElement, source: CanvasImageSource, w: number, h: number, limit: number) {
  if (!w || !h) return null;
  const scale = Math.min(1,limit/Math.max(w,h));
  const width = Math.max(1,Math.round(w*scale));
  const height = Math.max(1,Math.round(h*scale));
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const ctx = canvas.getContext('2d',{willReadFrequently:true});
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,width,height);
  ctx.drawImage(source,0,0,width,height);
  return readPixels(ctx.getImageData(0,0,width,height));
}
