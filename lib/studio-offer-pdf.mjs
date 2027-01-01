import PDFDocument from 'pdfkit';
import path from 'node:path';
import {ft,totals,offerNumber} from './studio-offer.mjs';
import {getPrivacyConfig} from './privacy.mjs';
const ink='#193D30', gold='#94703D', muted='#56645C', cream='#F5F0E4';
const font=weight=>path.join(process.cwd(),'assets','fonts','DejaVuSans'+(weight==='bold'?'-Bold':'')+'.ttf');
const safe=v=>String(v??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g,'');
export async function offerPDF(offer,issuer=getPrivacyConfig()){
 const doc=new PDFDocument({size:'A4',margin:45,font:font('regular'),bufferPages:true,info:{Title:'Webdesigner Studio - '+offerNumber(offer.id)}});
 doc.registerFont('Regular',font('regular'));doc.registerFont('Bold',font('bold'));
 const chunks=[];const completed=new Promise((resolve,reject)=>{doc.on('data',c=>chunks.push(c));doc.on('end',()=>resolve(Buffer.concat(chunks)));doc.on('error',reject);});
 const W=505;let y=45;
 function line(t,x,yy,w,size=10,bold=false,color=ink,align='left'){doc.font(bold?'Bold':'Regular').fontSize(size).fillColor(color).text(safe(t),x,yy,{width:w,align,lineBreak:true});}
 function measure(t,w,size=10,bold=false){return doc.font(bold?'Bold':'Regular').fontSize(size).heightOfString(safe(t),{width:w});}
 function header(first){doc.rect(0,0,595.28,13).fill(ink);line('Webdesigner Studio',45,35,350,18,true);line(offerNumber(offer.id),390,40,160,11,true,gold,'right');doc.moveTo(45,69).lineTo(550,69).strokeColor(gold).stroke();y=85;if(first){line('ÁRAJÁNLAT',45,y,W,24,true);y+=36;line(offer.title,45,y,W,15,true);y+=measure(offer.title,W,15,true)+13;line('Kelt: '+new Date(offer.created_at).toISOString().slice(0,10)+'  |  Érvényes: '+offer.valid_until,45,y,W,10,false,muted);y+=24;const a='Ajánlatadó\n'+issuer.name+'\n'+issuer.address+'\n'+issuer.email;const b='Címzett\n'+offer.name+'\n'+offer.email;const h=Math.max(measure(a,229),measure(b,229))+24;doc.roundedRect(45,y,W,h,5).fill(cream);line(a,57,y+12,229);line(b,315,y+12,222);y+=h+20;}}
 function page(){doc.addPage();header(false);}
 function ensure(h){if(y+h>770)page();}
 const t=totals(offer.items,offer.pricing_mode,Number(offer.vat_rate));
 function tableHead(){doc.rect(45,y,W,26).fill(ink);line('Tétel',53,y+7,215,9,true,'#FFFFFF');line('Db',270,y+7,32,9,true,'#FFFFFF','right');line('Egységár',310,y+7,105,9,true,'#FFFFFF','right');line(offer.pricing_mode==='gross'?'Bruttó':'Nettó',420,y+7,120,9,true,'#FFFFFF','right');y+=26;}
 header(true);ensure(65);line('Tételek • '+(offer.pricing_mode==='gross'?'Bruttó':'Nettó')+' árak',45,y,W,12,true);y+=21;tableHead();
 for(let i=0;i<t.lines.length;i++){const r=t.lines[i];const h=Math.max(34,measure(r.title,211,10)+16);if(y+h>770){page();tableHead();}if(i%2===0)doc.rect(45,y,W,h).fill('#FAF8F2');line(r.title,53,y+8,211);line(r.quantity,270,y+8,32,10,false,ink,'right');line(ft(r.unitPrice),310,y+8,105,10,false,ink,'right');line(ft(offer.pricing_mode==='gross'?r.gross:r.net),420,y+8,120,10,true,ink,'right');y+=h;}
 y+=12;ensure(90);line('Nettó összesen: '+ft(t.net),45,y,W,11,false,ink,'right');y+=19;line('ÁFA ('+offer.vat_rate+'%): '+ft(t.vat),45,y,W,11,false,ink,'right');y+=22;doc.roundedRect(45,y,W,40,6).fill(ink);line('Fizetendő összesen',58,y+11,220,12,true,'#FFFFFF');line(ft(t.gross),283,y+11,253,13,true,'#FFFFFF','right');y+=55;
 if(offer.note){const h=measure(offer.note,W,10);ensure(20+h+35);line('Megjegyzés',45,y,W,12,true);y+=20;for(const paragraph of safe(offer.note).split('\n')){const words=paragraph.split(/\s+/);let part='';for(const word of words){const candidate=part?part+' '+word:word;if(part&&measure(candidate,W)>260){ensure(measure(part,W)+5);line(part,45,y,W);y+=measure(part,W)+5;part=word;}else part=candidate;}if(part){const ph=measure(part,W);ensure(ph+5);line(part,45,y,W);y+=ph+5;}}}
 ensure(32);line('Az ajánlat nem számla. Az elfogadás és a teljesítés feltételei külön egyeztetendők.',45,y,W,9,false,muted);const pages=doc.bufferedPageRange();for(let i=0;i<pages.count;i++){doc.switchToPage(i);doc.moveTo(45,780).lineTo(550,780).strokeColor('#D6CAB3').stroke();line('webdesignerstudio.hu',45,785,300,9,false,muted);line((i+1)+' / '+pages.count,450,785,100,9,false,muted,'right');}doc.end();return completed;
}
