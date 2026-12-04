import {relations,traits,memories,feelings,occasions,titles,genres,voices,atmospheres} from './biblioteca.mjs';
export const VERSION='1.0.0';
export const WHATSAPP='5588999065051';
export const plans={musical:{label:'Enredo Musical',cents:2990,includes:['Música completa personalizada','Letra']},memorias:{label:'Enredo Memórias',cents:4490,includes:['Música completa personalizada','Letra','Capa musical personalizada','Miniensaio digital com 2 fotografias']}};
const own=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
const options=(o,keys=Object.keys(o))=>keys.map(id=>({id,label:o[id].label}));
const clean=(v,max=80)=>String(v??'').normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim().slice(0,max).trim();
const pick=(v,allowed,label)=>{if(!allowed.includes(v))throw new Error(`Escolha uma opção válida: ${label}.`);return v;};
export const formatPrice=cents=>(cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export const recipientOptions=options(relations);
export const musicalOptions={genres,voices,atmospheres};
export function getQuestions(relation,occasion){
 if(!own(relations,relation))throw new Error('Selecione o destinatário.');
 const r=relations[relation];
 const excluded=['namoro','namorados','maes','pais'];
 const allowed=Object.keys(occasions).filter(k=>!excluded.includes(k)|| (['namoro','namorados'].includes(k)&&relation==='casal')||(k==='maes'&&['mae','avos','familia','especial'].includes(relation))||(k==='pais'&&['pai','avos','familia','especial'].includes(relation)));
 const fs=Object.keys(feelings).filter(k=>occasion!=='memoria'||!['esperanca','desculpas'].includes(k));
 return {occasions:options(occasions,allowed),traits:options(traits,r.traits),memories:options(memories,[...r.memories,'nenhuma']),feelings:options(feelings,fs),duration:['casal','amizade'].includes(relation)?'Há quantos anos vocês estão juntos ou se conhecem? (opcional)':null};
}
export function normalizeAnswers(raw){
 if(!raw||!own(relations,raw.relation))throw new Error('Selecione para quem é a música.');
 const q=getQuestions(raw.relation,raw.occasion),ids=k=>q[k].map(v=>v.id);
 const name=clean(raw.name,60),useName=raw.useName!==false;
 if(useName&&!name)throw new Error('Informe o nome ou escolha não mencionar nomes na letra.');
 const relation=raw.relation,occasion=pick(raw.occasion,ids('occasions'),'ocasião'),trait=pick(raw.trait,ids('traits'),'característica'),memory=pick(raw.memory,ids('memories'),'lembrança'),feeling=pick(raw.feeling,ids('feelings'),'sentimento');
 let years=null;
 if(q.duration&&raw.years!==undefined&&raw.years!==null&&String(raw.years).trim()!==''){
  if(!/^\d{1,3}$/.test(String(raw.years).trim())||Number(raw.years)<1||Number(raw.years)>120)throw new Error('Informe um número inteiro de 1 a 120 anos, ou deixe em branco.');
  years=Number(raw.years);
 }
 return {relation,occasion,trait,memory,feeling,name,useName,years,genre:pick(raw.genre??'Prefiro que a Enredo escolha',genres,'gênero musical'),voice:pick(raw.voice??'Prefiro que a Enredo escolha',voices,'voz'),atmosphere:pick(raw.atmosphere??'Prefiro que a Enredo escolha',atmospheres,'atmosfera'),story:clean(raw.story,800),sender:clean(raw.sender,60)};
}
function yearBlock(a,i){
 if(!a.years)return null;
 const time=a.years===1?'Um ano':`${a.years} anos`;
 return i===0?[`${time} faz parte da nossa história`.replace(/^(\d+) anos faz /,'$1 anos fazem '),'Um tempo que eu quis recordar','Entre os capítulos que já vivemos','Este merece um lugar no cantar']:[`${time} no livro da nossa história`,'Em páginas que eu desejo guardar','Cada capítulo tem seu significado','E hoje o transformo em cantar'];
}
export function createLyrics(raw){
 const a=normalizeAnswers(raw);
 return [0,1].map(i=>{
  const chorus=[...feelings[a.feeling].verses[i]];
  if(a.useName)chorus.unshift(...(i===0?[`${a.name}, esta canção é pra você`,'Feita com o sentimento que quero expressar']:[`${a.name}, esta melodia leva meu afeto`,'Como uma carta que aprendeu a cantar']));
  const sections=[{label:'Verso 1',lines:[...relations[a.relation].verses[i]]},{label:'Verso 2',lines:[...traits[a.trait].verses[i]]},{label:'Refrão',lines:chorus},{label:'Verso 3',lines:[...memories[a.memory].verses[i]]}];
  const years=yearBlock(a,i);if(years)sections.push({label:'Verso adicional',lines:years});
  sections.push({label:'Ponte',lines:[...occasions[a.occasion].verses[i]]},{label:'Refrão final',lines:[...chorus]});
  const title=titles[a.feeling][i];
  const text=sections.map(s=>`[${s.label}]\n${s.lines.join('\n')}`).join('\n\n');
  return {id:i===0?'A':'B',title,style:i===0?'Direta e sentimental':'Poética e delicada',sections,text};
 });
}
export function createOrder(raw,{choice,adjustment='none',notes='',plan,confirmed=false}={}){
 const answers=normalizeAnswers(raw),lyrics=createLyrics(answers);
 pick(choice,['A','B','custom'],'letra');pick(adjustment,['none','add'],'personalização');
 if(!own(plans,plan))throw new Error('Selecione um plano.');
 if(confirmed!==true)throw new Error('Confirme seu interesse real antes de enviar o pedido.');
 const extra=clean(notes,800);
 if((choice==='custom'||adjustment==='add')&&!extra&&!answers.story)throw new Error('Conte o que gostaria de acrescentar ou alterar.');
 const selected=choice==='custom'?lyrics:lyrics.filter(l=>l.id===choice);
 return {version:VERSION,answers,choice,adjustment:choice==='custom'?'custom':adjustment,notes:extra,plan,confirmed,lyrics:selected};
}
export function orderMessage(o){
 if(!o||!o.confirmed||!own(plans,o.plan)||!o.lyrics?.length)throw new Error('Pedido incompleto.');
 const a=o.answers,p=plans[o.plan];
 const lines=['Olá, Enredo! Quero encomendar minha música personalizada.','',`*PEDIDO ENREDO — ${VERSION}*`,`Destinatário: ${a.name||'Não informado'}`,`Mencionar nome na letra: ${a.useName?'Sim':'Não'}`,`Relacionamento: ${relations[a.relation].label}`,`Ocasião: ${occasions[a.occasion].label}`,`Característica: ${traits[a.trait].label}`,`Lembrança: ${memories[a.memory].label}`,`Sentimento: ${feelings[a.feeling].label}`];
 if(a.years)lines.push(`Tempo de relacionamento: ${a.years} ano(s)`);
 if(a.sender)lines.push(`De: ${a.sender}`);
 lines.push(`Gênero: ${a.genre}`,`Voz: ${a.voice}`,`Atmosfera: ${a.atmosphere}`,`Detalhes da história: ${a.story||'Não informados'}`,'',`*PLANO: ${p.label}*`,...p.includes.map(s=>`• ${s}`),`Total: ${formatPrice(p.cents)}`,'Pagamento agora: R$ 0,00. Pagamento somente após aprovação da prévia.','',`*LETRA:* ${o.choice==='custom'?'Nenhuma aprovada; enviar as duas bases para composição personalizada':o.adjustment==='add'?'Base escolhida, aguardando ajustes':'Base escolhida, sem ajustes solicitados'}`,`Alterações solicitadas: ${o.notes||'Nenhuma alteração adicional informada'}`);
 for(const l of o.lyrics)lines.push('',`*LETRA ${l.id} — ${l.title}*`,l.text);
 lines.push('','Confirmo que conheço o valor e tenho intenção real de adquirir o produto caso goste da prévia.');
 return lines.join('\n');
}
export function makeWhatsAppLink(message,phone=WHATSAPP){
 if(!/^\d{10,15}$/.test(phone))throw new Error('Número de WhatsApp inválido.');
 return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
