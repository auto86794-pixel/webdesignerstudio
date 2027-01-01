export async function deliverLead(data, config, deps) {
 let id;
 if (deps.storageEnabled) {
  try {id=await deps.insertLead(data);} catch {console.error('Studio lead storage unavailable');}
 }
 let accepted=false;
 try {accepted=await deps.sendContact(data,config);} catch {}
 if (id) {
  try {await deps.setDelivery(id,accepted?'accepted':'failed');} catch {console.error('Studio lead delivery status unavailable');}
 }
 return {accepted:Boolean(accepted),stored:Boolean(id)};
}
