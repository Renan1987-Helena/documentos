{
let sb,T='',R=null,aba=0,sujo=false,salvando=null,tm=0,carregando=0;const mini=new Map(),msg=(t,x)=>{$('#tit').textContent=t;$('#abas').hidden=$('#pb').hidden=true;$('#corpo').innerHTML=`<p class="card">${esc(x)}</p>`};
const wa=t=>`https://wa.me/${fone(CONFIG.whatsapp)}?text=${encodeURIComponent(t)}`;
const pacote=()=>({v:P.v,pes:P.pes,docs:P.docs,txt:P.txt,lgpd:P.lgpd});
/* Gravação: uma por vez, sempre com a versão mais nova. */
const salva=()=>{sujo=true;$('#grav').textContent='Salvando...';clearTimeout(tm);tm=setTimeout(grava,700);prog()};
function grava(){clearTimeout(tm);if(salvando)return salvando;if(!sujo)return Promise.resolve(true);
 return salvando=(async()=>{let ok=true;while(sujo&&ok){sujo=false;const{data,error}=await sb.rpc('cliente_salva',{t:T,d:pacote()}).then(x=>x,e=>({error:e}));
   if(error){ok=false;sujo=true;$('#grav').textContent='Sem conexão, tentando de novo';tm=setTimeout(grava,5000)}
   else if(data===false){ok=false;fechou();return false}}
  if(ok)$('#grav').textContent='Salvo';return ok})().finally(()=>salvando=null)}
const fechou=()=>{sujo=false;P=null;$('#grav').textContent='';msg('Este link não aceita mais alterações','Ele venceu ou os documentos já foram enviados. Fale com o contador pelo WhatsApp (21) 99248-8041.')};
function prog(){const t=total(),f=falta().length,n=Math.round((t-f)/t*100);$('#pg').style.width=n+'%';$('#pgt').textContent=f?`${n}% pronto. ${f>1?'Faltam '+f+' itens':'Falta 1 item'}.`:'Tudo preenchido. Pode enviar.'}

const listaEtapas=()=>{const l=passos(),f=l.filter(x=>P.ok[x[1]]).length;return`<div class="card"><h2>Andamento: ${f} de ${l.length} etapas concluídas</h2><ol class="ps">${l.map((x,i)=>`<li class="${P.ok[x[1]]?'f':''}"><span class="num">${i+1}</span><div><span class="t">${x[1]}${P.ok[x[1]]?' (feito)':''}</span><p class="mut">${x[2]}</p><span class="q">${x[0]}</span></div></li>`).join('')}</ol></div>`};
function tela(){
 $('#tit').textContent=D().t;
 if(!R.pode_editar){$('#abas').hidden=$('#pb').hidden=true;$('#corpo').innerHTML=(R.recado?`<div class="recado"><b>Recado do contador</b>\n${esc(R.recado)}</div>`:'')+`<div class="estado"><h2>${R.concluido?'Serviço concluído':R.enviado?'Recebemos seus documentos':'Preenchimento fechado'}</h2><p>${R.concluido?'Obrigado pela confiança.':(R.enviado?'Enviado em '+hora(R.enviado)+'. ':'')+'Acompanhe as etapas por este mesmo link.'}</p>${R.agora?`<p style="margin-top:14px"><a class="bt pri" target="_blank" rel="noopener" href="${esc(wa('Olá, sou '+R.cliente+'. Acabei de enviar os documentos pelo link: '+D().t+'.'))}">Avisar o contador no WhatsApp</a></p>`:''}</div>`+listaEtapas();return}
 $('#abas').hidden=$('#pb').hidden=false;$('#abas .w>div').innerHTML=['Dados','Documentos','Etapas','Enviar'].map((t,i)=>`<button role="tab" id="aba${i}" aria-selected="${i==aba}" data-aba="${i}">${ic(['dados','doc','etapas','envia'][i])}${t}</button>`).join('');
 const prox=t=>`<p style="margin-top:24px"><button class="pri" data-aba="${aba+1}">${t}</button></p>`;let h=R.recado?`<div class="recado"><b>Recado do contador</b>\n${esc(R.recado)}</div>`:'';
 if(aba==0)h+=`<p class="card" style="margin-bottom:18px">Olá, ${esc(R.cliente)}. Tudo é salvo sozinho, você pode parar e voltar pelo mesmo link até ${dia(R.expira)}. Não repasse o link. Não digite aqui a senha do gov.br, do banco ou do certificado digital.</p>`
  +D().g.map(([t,c])=>`<fieldset><legend>${t}</legend><div class="cps">${vis(c,P.v).map(x=>campo(x,P.v,'v_')).join('')}</div></fieldset>`).join('')
  +`<fieldset><legend>${so()?'Titular':'Sócios'}</legend>${pess().map((x,i)=>`<div class="pes"><header><h3>${esc(nomeP(x,i))}</h3>${i?`<button data-tira="${x.k}">Remover</button>`:''}</header><div class="cps">${vis(pessoa(D().mei,D().s),x).map(c=>campo(c,x,x.k+'_')).join('')}</div></div>`).join('')}${so()?'':'<button data-mais>Adicionar sócio</button>'}</fieldset>`+prox('Ir para documentos');
 if(aba==1){let g='';h+='<p class="mut">Para cada item, tire a foto, anexe a imagem ou o PDF, ou digite a informação. Pode juntar várias fotos no mesmo item.</p>'
  +docs().map(({k,d,g:gr})=>{const l=P.docs[k]||[],t=P.txt[k],s=l.length?`${l.length} ${l.length>1?'arquivos':'arquivo'}`:cheio(t)?'Digitado':d[4]?'Opcional':'Falta',cab=gr!=g?`<h2 style="margin:28px 0 12px">${esc(g=gr)}</h2>`:'';
   return cab+`<section class="doc"><header><span class="bola">${icDoc(d[0])}</span><h3>${d[1]}</h3><span class="sit ${l.length||cheio(t)?'ok':''}" id="s_${k}">${s}</span></header><p class="mut sm">${d[2]}</p>
   ${l.length?`<div class="arq">${l.map((f,i)=>`<figure>${mini.has(f.p)?`<img src="${mini.get(f.p)}" alt="${esc(f.n)}">`:`<div class="pdf">${f.t=='application/pdf'?'PDF':'Foto recebida'}</div>`}<figcaption>${esc(f.n)}</figcaption><button data-xdoc="${k}" data-i="${i}">Remover</button></figure>`).join('')}</div>`:''}
   <div class="acs"><span class="bt pri">${ic('foto')}Tirar foto<input type="file" id="f_${k}" aria-label="Tirar foto: ${d[1]}" accept="image/*" capture="environment" data-arq="${k}"></span><span class="bt">${ic('clipe')}Anexar<input type="file" id="a_${k}" aria-label="Anexar arquivo: ${d[1]}" accept="image/*,application/pdf" multiple data-arq="${k}"></span>${t==null?`<button data-dig="${k}">${ic('tecla')}Digitar</button>`:''}</div>
   ${t!=null?`<textarea id="t_${k}" data-txt="${k}" aria-label="Digitar: ${d[1]}" placeholder="Digite aqui os dados do documento">${esc(t)}</textarea>`:''}<p class="err sm" id="e_${k}" role="status"></p></section>`}).join('')+prox('Ver as etapas')}
 if(aba==2)h+=listaEtapas()+prox('Ir para o envio');
 if(aba==3){const f=falta();h+=`<div class="card"><h2>Enviar ao contador</h2>${f.length?`<div class="falta"><b>${f.length>1?`Ainda faltam ${f.length} itens`:'Ainda falta 1 item'}.</b> Você pode enviar assim, e o contador reabre o link se precisar.<ul>${f.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:'<p style="margin-top:8px">Está tudo preenchido.</p>'}
  <label class="ck" style="margin:12px 0"><input type="checkbox" id="lgpd" ${P.lgpd?'checked':''}><span>Autorizo o escritório a guardar e usar estes dados e documentos só para este serviço.</span></label><button class="pri" id="enviar" ${P.lgpd?'':'disabled'}>Enviar documentos</button><p id="st" role="status" style="margin-top:14px"></p></div>`}
 $('#corpo').innerHTML=h;prog()}
const refaz=id=>{const y=scrollY;tela();scrollTo(0,y);if(id)document.getElementById(id)?.focus({preventScroll:true})};
const poe=(id,x)=>{const i=id.indexOf('_'),p=id.slice(0,i),c=id.slice(i+1);(p=='v'?P.v:P.pes.find(q=>q.k==p))[c]=x};

document.addEventListener('input',e=>{const t=e.target,c=t.dataset;if(!P)return;
 if(c.c){if(t.tagName=='SELECT')return;const m=masc(c.t,t.value);if(m!=t.value)t.value=m;poe(c.c,t.value);salva();const er=document.getElementById(t.id+'_e');if(er&&!erro(c.t,t.value))er.textContent=''}
 if(c.txt!=null){P.txt[c.txt]=t.value;salva();const s=document.getElementById('s_'+c.txt);if(s&&!(P.docs[c.txt]||[]).length){s.textContent=cheio(t.value)?'Digitado':'Falta';s.classList.toggle('ok',cheio(t.value))}}});
document.addEventListener('change',async e=>{const t=e.target,c=t.dataset;if(!P)return;
 if(c.c){if(t.tagName=='SELECT'){poe(c.c,t.value);salva();refaz(t.id)}else{const er=document.getElementById(t.id+'_e');if(er)er.textContent=erro(c.t,t.value)}}
 if(c.m){poe(c.m,[...document.querySelectorAll('[data-m="'+c.m+'"]:checked')].map(x=>x.value));salva();refaz(t.id)}
 if(t.id=='lgpd'){P.lgpd=t.checked;salva();$('#enviar').disabled=!t.checked}
 if(c.arq){const k=c.arq,fs=[...t.files],m=[],diz=x=>{const e=document.getElementById('e_'+k);if(e)e.textContent=x};carregando++;
  for(const[i,f]of fs.entries()){diz(`Enviando ${i+1} de ${fs.length}...`);try{const r=await trata(f),b=new Blob([r.b],{type:r.t}),p=`${T}/${k}_${crypto.randomUUID()}.${r.t=='application/pdf'?'pdf':'jpg'}`;
    const{error}=await sb.storage.from('documentos').upload(p,b,{contentType:r.t,upsert:false});if(error)throw Error('O arquivo não subiu. Confira a internet e tente de novo.');if(!P)break;
    if(r.t!='application/pdf')mini.set(p,URL.createObjectURL(b));(P.docs[k]=P.docs[k]||[]).push({n:f.name.slice(0,120),t:r.t,p});salva()}catch(x){m.push(x.message)}}
  carregando--;if(P&&aba==1){refaz('a_'+k);diz(m[0]||'')}}});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!P)return;const c=b.dataset;
 if(c.aba){aba=+c.aba;tela();const y=$('.topo').offsetHeight-34;if(scrollY>y)scrollTo(0,y);return}
 if('mais'in c){const k=novaChave();P.pes.push({k,nac:'Brasileira'});salva();return refaz(k+'_nome')}
 if(c.tira){if(!c.sim){c.sim=1;b.textContent='Confirmar';return}P.pes=P.pes.filter(x=>x.k!=c.tira);for(const o of[P.docs,P.txt])for(const k in o)if(k.startsWith(c.tira+'_'))delete o[k];salva();return refaz()}
 if(c.dig){P.txt[c.dig]='';return refaz('t_'+c.dig)}
 if(c.xdoc){P.docs[c.xdoc].splice(+c.i,1);salva();return refaz('a_'+c.xdoc)}
 if(b.id=='enviar'){const st=$('#st');if(carregando){st.textContent='Espere os arquivos terminarem de subir.';return}b.disabled=true;st.className='';st.textContent='Enviando...';
  if(salvando)await salvando;clearTimeout(tm);if(!P)return;const{data,error}=await sb.rpc('cliente_envia',{t:T,d:pacote()}).then(x=>x,e=>({error:e}));
  if(error){st.className='err';st.textContent='Não consegui enviar. Confira a internet e tente de novo.';b.disabled=false;return}
  if(!data)return fechou();sujo=false;$('#grav').textContent='';R={...R,pode_editar:false,enviado:new Date().toISOString(),recado:'',agora:true};tela();scrollTo(0,0)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&P&&sujo)grava()});
addEventListener('beforeunload',e=>{if(sujo||carregando)e.preventDefault()});
addEventListener('hashchange',()=>location.reload());

(async()=>{try{sb=conecta(true)}catch(e){return msg('App ainda não configurado',e.message)}
 T=location.hash.slice(1);if(!/^[0-9a-f]{64}$/.test(T))return msg('Link incompleto','Peça ao contador o link do seu serviço. WhatsApp (21) 99248-8041.');
 const{data,error}=await sb.rpc('cliente_abre',{t:T}).then(x=>x,e=>({error:e}));
 if(error)return msg('Não consegui abrir','Confira a internet e abra o link de novo. Se continuar, avise o contador pelo WhatsApp (21) 99248-8041.');
 if(!data||!S[data.tipo])return msg('Link vencido ou inválido','Peça um novo link ao contador pelo WhatsApp (21) 99248-8041.');
 R=data;P={tipo:data.tipo,cliente:data.cliente,...limpa(data.dados),ok:data.etapas||{}};tela()})();
}
