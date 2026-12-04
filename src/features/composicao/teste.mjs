import assert from 'node:assert/strict';
import {createLyrics,createOrder,orderMessage,makeWhatsAppLink,getQuestions,recipientOptions,plans} from './motor.mjs';
import {relations,traits,memories,feelings,occasions} from './biblioteca.mjs';
const base={relation:'casal',name:'Rafael & Sofia',occasion:'namoro',trait:'companheirismo',memory:'encontro',feeling:'amor',years:12,genre:'MPB',voice:'Feminina',atmosphere:'Romântica',story:'Nascimento da filha Sofia'};
let count=0;
for(const {id:relation} of recipientOptions){
 const q=getQuestions(relation);
 for(const {id:occasion} of q.occasions)for(const {id:trait} of q.traits)for(const {id:memory} of q.memories)for(const {id:feeling} of getQuestions(relation,occasion).feelings){
  const input={...base,relation,occasion,trait,memory,feeling};
  const [a,b]=createLyrics(input);
  assert.notEqual(a.text,b.text);assert(a.text.includes(base.name));assert(b.text.includes(base.name));
  for(const l of [a,b]){assert(!/undefined|null|\{\{/.test(l.text));assert(l.sections.every(s=>s.lines.length>=4&&s.lines.every(x=>x.trim())));assert(l.text.includes('[Refrão final]'));}
  assert.deepEqual(createLyrics({...input,genre:'Rock'}),[a,b]);count++;
 }
}
const a=createLyrics(base);assert(a[0].text.includes('12 anos'));assert(!createLyrics({...base,useName:false})[0].text.includes(base.name));
assert(!createLyrics({...base,story:'Um detalhe totalmente exclusivo XYZ'})[0].text.includes('XYZ'));
assert.throws(()=>createLyrics({...base,years:-1}));assert.throws(()=>createLyrics({...base,relation:'mae'}));
assert.throws(()=>createOrder(base,{choice:'A',plan:'musical'}));assert.throws(()=>createOrder({...base,story:''},{choice:'custom',plan:'musical',confirmed:true}));
for(const choice of ['A','B','custom'])for(const plan of Object.keys(plans)){
 const o=createOrder(base,{choice,adjustment:'add',notes:'Incluir Sofia e a viagem.',plan,confirmed:true});const m=orderMessage(o);const url=new URL(makeWhatsAppLink(m));
 assert.equal(url.searchParams.get('text'),m);assert.equal(url.pathname,'/5588999065051');assert(m.includes('Incluir Sofia e a viagem.'));assert(m.includes(base.story));
 for(const l of o.lyrics)assert(m.includes(l.text));assert.equal(o.lyrics.length,choice==='custom'?2:1);
}
console.log(`OK: ${count.toLocaleString('pt-BR')} combinações de respostas válidas verificadas; ${count*2} letras verificadas estruturalmente. WhatsApp, preços, validação e invariância do gênero: OK.`);
console.log('Atenção: teste automatizado não avalia poesia, métrica, rimas ou entrega real no WhatsApp.');
