import QRCode from 'qrcode';
import {webLink} from './webLink';

export function menuURL(raw: string) {
  if (/^[\\/]|[\u0000-\u001f\u007f]/.test(raw.trim())) return '';
  const href = webLink(raw);
  return href.length <= 1200 ? href : '';
}

export function foreground(hex:string) {
  const [r,g,b] = [1,3,5].map(i=>{
    const x = parseInt(hex.slice(i,i+2),16)/255;
    return x<=0.04045 ? x/12.92 : ((x+0.055)/1.055)**2.4;
  });
  return 0.2126*r + 0.7152*g + 0.0722*b > 0.179 ? '#000000' : '#ffffff';
}

export type MenuOptions = {
  url:string; name:string; title:string; caption:string; location:string;
  color:string; logo:HTMLImageElement|null; hotel:boolean;
};

export function drawMenu(canvas:HTMLCanvasElement, opts:MenuOptions) {
  const {url,name,title,caption,location,color,logo,hotel}=opts;
  canvas.width=1120;
  canvas.height=1600;
  const c=canvas.getContext('2d');
  if(!c) throw Error('Canvas unavailable');
  const ink=foreground(color);
  c.fillStyle=color;
  c.fillRect(0,0,1120,1600);
  c.strokeStyle=ink;
  c.lineWidth=3;
  c.globalAlpha=0.7;
  c.strokeRect(40,40,1040,1520);
  c.globalAlpha=1;
  c.textAlign='center';
  c.textBaseline='middle';
  c.lineCap='round';
  c.lineJoin='round';
  let overflow=false;
  const line = (value:string,y:number,size:number,width:number,serif=false) => {
    if(!value) return;
    c.direction=/[\u0590-\u08ff]/.test(value)?'rtl':'ltr';
    c.fillStyle=ink;
    do {
      c.font=(serif?'bold ':'500 ')+size+'px '+(serif?'Georgia, serif':'Arial, sans-serif');
      if(c.measureText(value).width<=width) break;
      size-=2;
    } while(size>=32);
    if(size<32) overflow=true;
    c.fillText(value,560,y,width);
  };
  if(logo) {
    const k=Math.min(344/logo.width,134/logo.height);
    c.fillStyle='#ffffff';
    c.beginPath();c.roundRect(370,76,380,162,22);c.fill();
    c.drawImage(logo,560-logo.width*k/2,157-logo.height*k/2,logo.width*k,logo.height*k);
  } else {
    // Cloche for room service and place setting for dining.
    c.lineWidth=7;
    c.beginPath();
    if(hotel) {
      c.arc(560,190,79,Math.PI,Math.PI*2);
      c.moveTo(463,191);c.lineTo(657,191);
      c.moveTo(491,209);c.lineTo(629,209);
      c.moveTo(560,111);c.lineTo(560,90);
      c.moveTo(549,90);c.lineTo(571,90);
    } else {
      c.arc(560,155,59,0,Math.PI*2);
      c.moveTo(602,155);c.arc(560,155,42,0,Math.PI*2);
      c.moveTo(466,94);c.lineTo(466,214);
      c.moveTo(451,94);c.lineTo(451,130);c.quadraticCurveTo(466,154,481,130);c.lineTo(481,94);
      c.moveTo(656,215);c.lineTo(656,94);c.quadraticCurveTo(631,117,639,162);c.lineTo(656,162);
    }
    c.stroke();
  }
  line(name,316,76,932,true);
  c.fillStyle=ink;
  c.fillRect(350,400,170,3);c.fillRect(600,400,170,3);
  c.save();c.translate(560,402);c.rotate(Math.PI/4);c.fillRect(-10,-10,20,20);c.restore();
  line(title,505,88,932,true);
  c.fillStyle='#fff';
  c.beginPath();c.roundRect(210,600,700,700,36);c.fill();
  if(url) {
    const qr=QRCode.create(url,{errorCorrectionLevel:'M'}).modules;
    const unit=Math.floor(670/(qr.size+8));
    const left=560-Math.floor(unit*qr.size/2);
    const top=950-Math.floor(unit*qr.size/2);
    c.fillStyle='#000';
    for(let y=0;y<qr.size;y++) for(let x=0;x<qr.size;x++)
      if(qr.get(y,x)) c.fillRect(left+unit*x,top+unit*y,unit,unit);
  } else {
    c.fillStyle='#475569';
    c.font='bold 72px sans-serif';
    c.fillText('https://',560,950);
  }
  line(caption,1386,48,930);
  line(location || (url?new URL(url).hostname:''),1482,42,920);
  return overflow;
}

// At 91 x 130 mm each, four cards fit within common home printer margins.
export async function menuPDF(png:string, sheet:boolean) {
  const {PDFDocument}=await import('pdf-lib');
  const doc=await PDFDocument.create();
  const img=await doc.embedPng(png);
  const mm=72/25.4;
  const page=doc.addPage(sheet?[210*mm,297*mm]:[91*mm,130*mm]);
  for(const x of sheet?[11,108]:[0]) for(const y of sheet?[15.5,151.5]:[0])
    page.drawImage(img,{x:x*mm,y:y*mm,width:91*mm,height:130*mm});
  return new Blob([new Uint8Array(await doc.save())],{type:'application/pdf'});
}
