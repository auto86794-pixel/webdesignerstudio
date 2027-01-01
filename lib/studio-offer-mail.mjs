import {getContactConfig} from './contact.mjs';
import {sendSmtpEmail} from './brevo-transport.mjs';
import {offerNumber} from './studio-offer.mjs';
export async function sendOffer(offer,pdf,config=getContactConfig(),fetcher=fetch,smtpSender=sendSmtpEmail){
 if(!config.ready||!(/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/u.test(offer.email)))return false;
 const subject='Webdesigner Studio - '+offerNumber(offer.id)+' árajánlat';
 const message='Üdvözöljük!\n\nA megkeresésére készített árajánlatot csatolva küldjük. Kérdéseivel keressen minket.\n\nÜdvözlettel,\nWebdesigner Studio';
 const filename=offerNumber(offer.id)+'.pdf';
 if(config.transport==='smtp')return (await smtpSender({...config,receiver:offer.email},{subject,textContent:message,attachments:[{filename,content:pdf,contentType:'application/pdf'}]})).accepted===true;
 const r=await fetcher('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':config.apiKey,'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({sender:{name:'Webdesigner Studio',email:config.sender},to:[{email:offer.email}],subject,textContent:message,attachment:[{name:filename,content:pdf.toString('base64')}]}),signal:AbortSignal.timeout(10000),cache:'no-store'});
 return r.status===201;
}
