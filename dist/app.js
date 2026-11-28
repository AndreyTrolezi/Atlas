/* Atlas: dados editoriais, símbolos SVG e navegação sem dependências. */
const topics=[['História','Uma tradição ao longo do tempo'],['Origem','Onde tudo começou'],['Curiosidades','Pequenas descobertas'],['Cultura','Expressões de uma identidade'],['Crenças principais','Ideias para começar a entender'],['Símbolos','Formas que carregam sentidos'],['Festas e tradições','Celebrações e encontros'],['Influência no mundo','Heranças que atravessam fronteiras']];
const religions=[
{id:'hinduismo',name:'Hinduísmo',color:'#a26b30',pale:'#f8eddb',hover:'#f2dfbc',region:'SUL DA ÁSIA · MÚLTIPLAS TRADIÇÕES',subtitle:'Muitos caminhos, uma busca pelo sentido.',intro:'Um conjunto diverso de tradições nascidas no sul da Ásia. Filosofia, rituais e devoção se encontram em maneiras plurais de compreender a vida e o sagrado.',content:[
'As tradições hindus se desenvolveram durante milênios. Os Vedas fazem parte de suas fontes antigas, enquanto novos textos, movimentos devocionais e escolas filosóficas transformaram suas práticas ao longo do tempo.',
'O Hinduísmo não possui um único fundador nem uma única data de origem. Suas raízes estão no subcontinente indiano, em diferentes comunidades e tradições religiosas.',
'Não existe uma única forma de ser hindu. Há tradições centradas em diferentes divindades e escolas que interpretam o sagrado de modos distintos. A Bhagavad Gita integra uma obra maior: o Mahabharata.',
'Narrativas, música, dança, arquitetura e festivais participam da vida religiosa. As práticas domésticas e os costumes regionais são tão importantes para muitas comunidades quanto os grandes templos.',
'Dharma, karma e moksha são conceitos importantes em muitas escolas. Referem-se, de modos diversos, ao viver e agir, às consequências das ações e à libertação do ciclo de renascimentos.',
'Om é uma sílaba sagrada presente em diversas tradições indianas. Seu sinal gráfico, usado nesta interface, não resume a variedade de símbolos do Hinduísmo.',
'Diwali, associado às luzes, e Holi, conhecido pelas cores, estão entre os festivais mais conhecidos. Narrativas, datas e maneiras de celebrar variam conforme a região e a comunidade.',
'Tradições hindus integram a história cultural do sul da Ásia e de suas diásporas. Textos filosóficos, artes e práticas como o yoga circulam pelo mundo, em contextos religiosos e seculares.']},
{id:'cristianismo',name:'Cristianismo',color:'#647c9b',pale:'#eaf0f6',hover:'#d5e2ee',region:'ORIENTE MÉDIO · TRADIÇÃO ABRAÂMICA',subtitle:'Uma história em torno da vida de Jesus.',intro:'Surgido no contexto do judaísmo antigo, o Cristianismo reúne comunidades que têm em Jesus Cristo sua referência central. Suas expressões se diversificaram ao longo dos séculos.',content:[
'As primeiras comunidades cristãs se formaram no século I. A tradição se difundiu pelo mundo romano e por outras regiões, dando origem, ao longo do tempo, a diferentes igrejas.',
'O Cristianismo surgiu na Judeia e em regiões vizinhas, no contexto judaico do século I, a partir da vida e dos ensinamentos de Jesus e do testemunho de seus seguidores.',
'Cristãos não pertencem todos à mesma igreja. Catolicismo, tradições ortodoxas e protestantismos reúnem formas distintas de organização, liturgia e interpretação bíblica.',
'Música sacra, pintura, arquitetura e literatura são algumas de suas expressões culturais. Comunidades locais também desenvolveram tradições próprias de celebração e convivência.',
'A fé em Jesus Cristo é central. A maioria das tradições cristãs afirma a Trindade: Pai, Filho e Espírito Santo. Amor ao próximo, ressurreição e salvação são temas fundamentais.',
'A cruz remete à crucificação de Jesus e, para os cristãos, à relação entre morte, redenção e ressurreição. Outros símbolos incluem o peixe e a pomba.',
'A Páscoa celebra a ressurreição de Jesus; o Natal, seu nascimento. Os calendários e costumes variam entre igrejas, incluindo diferenças nas datas de algumas celebrações.',
'O Cristianismo influenciou artes, instituições, calendários e debates éticos em diversas sociedades. Sua história inclui tanto iniciativas de cuidado quanto conflitos e relações complexas com o poder.']},
{id:'islamismo',name:'Islamismo',color:'#477f75',pale:'#e5f0eb',hover:'#cce4da',region:'PENÍNSULA ARÁBICA · TRADIÇÃO ABRAÂMICA',subtitle:'Fé, comunidade e vida cotidiana.',intro:'O Islã é uma tradição monoteísta surgida na Península Arábica no século VII. Seus seguidores, os muçulmanos, reconhecem o Alcorão como revelação divina.',content:[
'O Islã surgiu no século VII com a pregação de Muhammad, conhecido em português como Maomé. A migração de Meca para Medina, em 622, marca o início de seu calendário.',
'Meca e Medina, na atual Arábia Saudita, são centrais em sua história inicial. A tradição se expandiu por muitas regiões, formando sociedades culturalmente diversas.',
'Muçulmano e árabe não são sinônimos. Há grandes comunidades muçulmanas fora do mundo árabe, incluindo o sul e o sudeste da Ásia. O árabe possui um papel importante na recitação do Alcorão.',
'Caligrafia, arquitetura e padrões geométricos são expressões conhecidas de culturas islâmicas. Essas culturas também apresentam ampla diversidade de línguas, culinárias e costumes.',
'A unicidade de Deus é central. Profissão de fé, oração, contribuição aos necessitados, jejum no Ramadã e peregrinação a Meca, para quem pode realizá-la, formam os cinco pilares.',
'O crescente tem associação histórica com sociedades muçulmanas, mas não é um símbolo obrigatório ou universal do Islã. É empregado aqui como referência visual histórica.',
'O Ramadã é um mês de jejum e reflexão. O Eid al-Fitr celebra seu encerramento; o Eid al-Adha está relacionado à narrativa de Abraão e ao período da peregrinação.',
'Sociedades de tradição islâmica contribuíram para filosofia, medicina, matemática, literatura e artes. Hoje, comunidades muçulmanas participam de contextos culturais muito diferentes em todo o mundo.']},
{id:'judaismo',name:'Judaísmo',color:'#6a749c',pale:'#edeef7',hover:'#dbddf0',region:'ORIENTE MÉDIO · TRADIÇÃO ABRAÂMICA',subtitle:'Memória, estudo e continuidade.',intro:'Religião e tradição histórica do povo judeu, o Judaísmo conecta vida comunitária, estudo e práticas transmitidas entre gerações. Há diferentes maneiras de viver essa identidade.',content:[
'Suas raízes estão nos antigos israelitas. A história judaica inclui os períodos dos templos de Jerusalém, o desenvolvimento do judaísmo rabínico e a vida de comunidades na diáspora.',
'O Judaísmo se formou no antigo Oriente Próximo. Narrativas sobre Abraão e Moisés ocupam lugar central na tradição, embora narrativa religiosa e reconstrução histórica não sejam a mesma coisa.',
'O debate e a interpretação têm um papel marcante no estudo judaico. A identidade judaica pode envolver dimensões religiosas, familiares, culturais e históricas.',
'Línguas como o hebraico, o iídiche e o ladino integram diferentes histórias judaicas. Há tradições asquenazes, sefarditas e mizrahis, entre muitas outras experiências comunitárias.',
'A unicidade de Deus, a aliança e a vida orientada por ensinamentos e mandamentos são temas centrais. A Torá e sua interpretação ocupam lugar importante na tradição.',
'A estrela de Davi tornou-se um sinal amplamente reconhecido da identidade judaica. A menorá, candelabro de sete braços, é um símbolo de origem mais antiga.',
'O Shabat é o descanso semanal, do pôr do sol de sexta ao de sábado. Pessach recorda o Êxodo; Yom Kippur é dedicado à expiação e à reflexão.',
'Textos e tradições judaicas influenciaram o Cristianismo e o Islã. As comunidades da diáspora produziram contribuições diversas à literatura, filosofia, ciência e vida cultural.']},
{id:'budismo',name:'Budismo',color:'#9f8744',pale:'#f5f0df',hover:'#ebe0bd',region:'SUL DA ÁSIA · TRADIÇÕES DO DESPERTAR',subtitle:'Um olhar atento para a experiência de viver.',intro:'Tradições inspiradas nos ensinamentos de Siddhartha Gautama, o Buda. Com diferentes escolas, o Budismo aborda o sofrimento, suas causas e os caminhos de libertação.',content:[
'O Budismo surgiu no sul da Ásia em meados do primeiro milênio antes da era comum. Ao se difundir, desenvolveu diferentes escolas e formas de prática.',
'Siddhartha Gautama viveu na região entre o atual Nepal e o norte da Índia. Buda significa “desperto”: é um título associado ao seu despertar e aos ensinamentos que transmitiu.',
'Nem toda prática budista se resume à meditação. Ética, estudo, rituais, devoção e apoio à comunidade também podem fazer parte da vida de seus praticantes.',
'Templos, esculturas, caligrafia e literatura refletem os encontros entre o Budismo e diferentes culturas. Theravada, Mahayana e Vajrayana abrangem variadas tradições.',
'As Quatro Nobres Verdades tratam do sofrimento, de suas causas, de sua cessação e do caminho para isso. O Nobre Caminho Óctuplo articula sabedoria, conduta ética e disciplina mental.',
'A roda do Dharma representa os ensinamentos. Seus oito raios são frequentemente associados ao Nobre Caminho Óctuplo. O lótus também tem presença em muitas tradições.',
'Vesak celebra acontecimentos da vida do Buda em diversas comunidades. Os calendários, nomes e modos de celebrar variam entre países e escolas.',
'O Budismo marcou a filosofia, a arte e a vida social em várias regiões da Ásia. Práticas de meditação também circulam em contextos seculares, distintos de suas tradições religiosas de origem.']},
{id:'umbanda',name:'Umbanda',color:'#598d99',pale:'#e8f2f4',hover:'#cfe7ec',region:'BRASIL · TRADIÇÃO AFRO-BRASILEIRA',subtitle:'Encontro, acolhimento e espiritualidade.',intro:'Religião brasileira plural, formada por encontros entre referências africanas, indígenas, espíritas e cristãs. Seus terreiros possuem histórias e maneiras próprias de praticar.',content:[
'A Umbanda se consolidou no Brasil no início do século XX. O relato de 1908 ligado a Zélio de Moraes é importante em muitas comunidades, mas não esgota a diversidade de suas origens.',
'Sua formação está ligada a ambientes urbanos brasileiros e a práticas religiosas anteriores. O Rio de Janeiro ocupa lugar relevante nessa história, que envolve múltiplos grupos e processos.',
'Não existe uma autoridade única que organize todos os terreiros. Termos, rituais e formas de compreender os orixás e as entidades variam entre casas e vertentes.',
'Pontos cantados, narrativas orais e encontros comunitários participam da transmissão de saberes. A presença de instrumentos e a organização das giras variam conforme a casa.',
'Muitas vertentes valorizam a caridade, os orixás e o trabalho com entidades espirituais, como caboclos e pretos-velhos. As interpretações desses elementos não são idênticas em todos os terreiros.',
'Pontos riscados e outros elementos possuem significados próprios em seus contextos rituais. A composição de luz e ondas usada aqui é uma ilustração editorial, não um símbolo universal da Umbanda.',
'Giras e festas dedicadas a orixás e entidades integram os calendários de muitas casas. Datas, homenagens e relações com festas católicas variam segundo a tradição do terreiro.',
'A Umbanda participa da cultura brasileira por meio de cantos, memórias e redes comunitárias. Conhecer sua diversidade ajuda a enfrentar estereótipos e a intolerância religiosa.']},
{id:'candomble',name:'Candomblé',color:'#a16e55',pale:'#f5eae3',hover:'#ecd6c8',region:'BRASIL · TRADIÇÕES DE MATRIZ AFRICANA',subtitle:'Ancestralidade que permanece viva.',intro:'Um conjunto de tradições afro-brasileiras que preserva e recria saberes de diferentes povos africanos. Comunidade, ancestralidade, natureza e oralidade têm papel fundamental.',content:[
'O Candomblé se estruturou no Brasil a partir de tradições africanas em contextos de escravização e resistência. Terreiros se tornaram espaços de continuidade cultural, religiosa e comunitária.',
'Suas raízes envolvem diferentes povos africanos, especialmente de regiões da África Ocidental e Central. Na Bahia e em outras partes do Brasil, essas heranças assumiram formas próprias.',
'As “nações” do Candomblé guardam referências linguísticas e rituais distintas. Ketu, Jeje e Angola são exemplos; não é adequado tratar todas as casas como iguais.',
'Os saberes são transmitidos por convivência, oralidade e participação na comunidade. Cantos, ritmos, alimentos, vestimentas e gestos possuem sentidos específicos em cada tradição.',
'Conforme a nação, o culto se dirige a orixás, voduns ou inquices. As relações com ancestralidade, comunidade e forças da natureza são centrais, com diferenças entre as tradições.',
'Objetos e emblemas estão ligados a divindades e contextos próprios. A árvore ilustrada no Atlas alude à natureza e à continuidade; não representa um emblema universal do Candomblé.',
'Festas e ciclos rituais seguem os fundamentos de cada casa. Música e dança têm funções religiosas. Certos conhecimentos e momentos são reservados aos iniciados e devem ser respeitados.',
'O Candomblé tem presença importante na cultura afro-brasileira, nas artes e na preservação de memórias. Sua história também inclui resistência à perseguição e luta por respeito religioso.']}
];
const symbols=[
'<path d="M24 43c-10-14 20-23 25-11 7 15-11 20-21 15 13-5 30-1 28 13-3 20-33 20-39 3M53 45c13-17 27-9 28 7 1 18-20 24-26 11M57 23q13 8 23-4"/><circle cx="69" cy="11" r="3" fill="currentColor" stroke="none"/>',
'<path d="M43 15h14v26h24v14H57v30H43V55H19V41h24z"/>',
'<path d="M66 16a35 35 0 1 0 19 54A31 31 0 0 1 66 16Z"/><path d="m76 22 3 8 9 1-7 5 2 9-7-5-8 5 3-9-7-5 9-1z" stroke-width="2"/>',
'<path d="m50 12 34 59H16zM50 88 16 29h68z"/>',
'<circle cx="50" cy="50" r="32"/><circle cx="50" cy="50" r="8"/><circle cx="50" cy="50" r="39" stroke-width="1"/><path d="M50 11v31m0 16v31M11 50h31m16 0h31M22 22l22 22m12 12 22 22M22 78l22-22m12-12 22-22"/>',
'<path d="M42 65V42h16v23M50 42c-14-8-3-19 0-26 4 8 15 17 0 26ZM18 73q16-12 32 0t32 0M18 84q16-12 32 0t32 0M26 22l6 6m36 0 6-6M50 5v5"/>',
'<path d="M50 84V32m0 25L32 41m18 27 20-19M34 87h32M50 36C33 37 25 25 29 17c16 0 23 8 21 19Zm0 14c0-18 13-28 26-25 2 15-10 26-26 25ZM35 60C21 63 13 53 14 43c13-4 23 3 21 17Zm30 6c-1-16 10-23 22-21 1 13-8 23-22 21Z"/>'];
const svg=(i,cls='')=>`<svg class="${cls}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[i]}</svg>`;
const $=id=>document.getElementById(id);let current=0,animating=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const point=(r,a)=>[340+r*Math.cos(a*Math.PI/180),340+r*Math.sin(a*Math.PI/180)];
religions.forEach((r,i)=>{const a=-115.714+i*360/7,b=a+360/7,m=(a+b)/2,p=point(309,a),q=point(309,b),s=point(114,b),t=point(114,a),c=point(215,m);const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.classList.add('sector');g.setAttribute('role','button');g.setAttribute('tabindex','0');g.setAttribute('aria-label',`Explorar ${r.name}`);g.style.cssText=`--pale:${r.pale};--hover:${r.hover};--color:${r.color}`;g.innerHTML=`<path class="slice" d="M${p}A309 309 0 0 1 ${q}L${s}A114 114 0 0 0 ${t}Z"/><g class="symbol" transform="translate(${c[0]-28} ${c[1]-40}) scale(.56)" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${symbols[i]}</g><text x="${c[0]}" y="${c[1]+34}" text-anchor="middle">${r.name}</text>`;g.addEventListener('click',e=>navigate(i,e));g.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();navigate(i,e)}if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key)){e.preventDefault();const delta=['ArrowRight','ArrowDown'].includes(e.key)?1:-1;$('wheel').children[(i+delta+7)%7].focus()}});const preview=()=>{$('center-label').textContent=r.name.toUpperCase();$('center-hint').textContent='Clique para descobrir'};const reset=()=>{$('center-label').innerHTML='O MUNDO É<br>PLURAL.';$('center-hint').textContent='Por onde vamos começar?'};g.addEventListener('mouseenter',preview);g.addEventListener('focus',preview);g.addEventListener('mouseleave',reset);g.addEventListener('blur',reset);$('wheel').appendChild(g)});
function render(i){current=i;const r=religions[i];document.documentElement.style.setProperty('--accent',r.color);document.documentElement.style.setProperty('--tint',r.pale);$('home').hidden=true;$('detail').hidden=false;$('region').textContent=r.region;$('religion-title').textContent=r.name;$('subtitle').textContent=r.subtitle;$('description').textContent=r.intro;$('hero-symbol').innerHTML=svg(i);$('cards').innerHTML='';topics.forEach(([title,desc],j)=>{const b=document.createElement('button');b.className='card';b.innerHTML=`${topicThumbnail(r.id,j)}<div class="card-top"><span>0${j+1}</span><span><svg class="arrow-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg></span></div><h3>${title}</h3><p>${desc}</p>`;b.addEventListener('click',()=>openTopic(i,j));$('cards').appendChild(b)});renderMedia(r.id);renderContext(r.id);document.title=`${r.name} — Atlas`;window.scrollTo(0,0);$('religion-title').focus({preventScroll:true})}
async function navigate(i,e){if(animating)return;animating=true;const r=religions[i],el=$('transition');el.style.background=r.pale;const x=e?.clientX||innerWidth/2,y=e?.clientY||innerHeight/2;el.style.left=x-10+'px';el.style.top=y-10+'px';if(!reduced.matches){await el.animate([{opacity:1,transform:'scale(0)'},{opacity:1,transform:`scale(${Math.hypot(innerWidth,innerHeight)/8})`}],{duration:440,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'}).finished}history.pushState(null,'','#'+r.id);render(i);if(!reduced.matches){await el.animate([{opacity:1},{opacity:0}],{duration:280,fill:'forwards'}).finished;el.getAnimations().forEach(a=>a.cancel())}animating=false}
function home(focus=true){$('detail').hidden=true;$('home').hidden=false;document.title='Atlas — um mundo de tradições';window.scrollTo(0,0);if(focus)$('wheel').children[current].focus({preventScroll:true})}
async function goHome(updateHistory=true){
 if(animating || $('detail').hidden)return;
 animating=true;
 const el=$('transition');
 try {
  if(reduced.matches){if(updateHistory)history.pushState(null,'',location.pathname+location.search);home();return}
  // Reverse the entrance: the current color gathers back into its wheel sector.
  const cover=Math.hypot(innerWidth,innerHeight)/8;
  el.style.background=religions[current].pale;
  el.style.left=(innerWidth/2-10)+'px';el.style.top=(innerHeight/2-10)+'px';
  await el.animate([{opacity:0,transform:`scale(${cover})`},{opacity:1,transform:`scale(${cover})`}],{duration:220,easing:'ease-in',fill:'forwards'}).finished;
  if(updateHistory)history.pushState(null,'',location.pathname+location.search);
  home(false);
  const sector=$('wheel').children[current];
  const bounds=sector.querySelector('.symbol').getBoundingClientRect();
  el.style.left=(bounds.left+bounds.width/2-10)+'px';el.style.top=(bounds.top+bounds.height/2-10)+'px';
  await el.animate([{opacity:1,transform:`scale(${cover})`},{opacity:0,transform:'scale(0)'}],{duration:620,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'}).finished;
  sector.focus({preventScroll:true});
 } finally {el.getAnimations().forEach(a=>a.cancel());animating=false}
}
function openPanel(title,body,kicker='SOBRE O PROJETO'){$('panel').classList.remove('photo-panel');$('panel-title').textContent=title;$('panel-body').innerHTML=body;$('panel-kicker').textContent=kicker;$('panel').showModal();$('panel').scrollTop=0;$('panel-title').focus({preventScroll:true})}
$('back').onclick=()=>goHome();$('explore').onclick=()=>goHome();document.querySelector('.brand').onclick=e=>{e.preventDefault();goHome()};$('close').onclick=()=>$('panel').close();$('panel').addEventListener('click',e=>{if(e.target===$('panel')){const b=$('panel').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('panel').close()}});$('next').onclick=e=>navigate((current+1)%religions.length,e);
const sourceLinks='<p><a href="https://openstax.org/books/introduction-sociology-3e/pages/15-2-world-religions" target="_blank" rel="noopener noreferrer">OpenStax · Introdução às religiões</a><br><a href="https://sacredart.caaar.duke.edu/religions/brazilian-candomble-and-umbanda/" target="_blank" rel="noopener noreferrer">Duke University · Candomblé e Umbanda</a></p>';
$('about').onclick=()=>openPanel('Conhecer é abrir caminhos.','<p>O Atlas é um protótipo educacional para explorar religiões com curiosidade, respeito e liberdade de pensamento. Não propõe conversão nem hierarquiza crenças.</p><p>Estas sete tradições são um recorte inicial, não um mapa completo das religiões ou das visões não religiosas. Os textos são introdutórios e não substituem o contato com as próprias comunidades.</p><p>As cores são escolhas editoriais. As ilustrações de Umbanda e Candomblé não são símbolos universais.</p>'+sourceLinks);
$('sources').onclick=()=>openPanel('Fontes e contexto','<p>Conteúdo introdutório, sintetizado para esta experiência. Para aprofundar o estudo e conhecer contextos históricos e culturais:</p>'+'<ul>'+contextSourceLinks(religions[current].id)+'</ul>'+ '<p>As referências são pontos de partida. Há diferenças internas que um resumo não consegue abranger.</p>','PARA CONTINUAR A DESCOBERTA');
function route(){const i=religions.findIndex(r=>'#'+r.id===location.hash);i>=0?render(i):home(false)}window.addEventListener('popstate',()=>{if(!location.hash&&!$('detail').hidden)goHome(false);else route()});route();

function openTopic(i,j){
 const r=religions[i],extra=deeperContent[r.id][j];
 let sections='';
 for(let n=0;n<extra.length;n+=2)sections+=`<section><h3>${extra[n]}</h3><p>${extra[n+1]}</p></section>`;
 sections+=`<section class="topic-context"><h3>Para conectar as ideias</h3><p>${atlasContext[r.id].additions[j]}</p></section>`;
 openPanel(topics[j][0],`${topicIllustration(r.id,j)}<p class="topic-summary">${r.content[j]}</p><button class="read-more" id="read-more" aria-expanded="false" aria-controls="extended-reading"><span>Ler mais</span><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg></button><div id="extended-reading" hidden>${sections}<p class="reading-note">Um primeiro olhar: cada comunidade pode viver e interpretar essa tradição de formas diferentes.</p></div>`,r.name+' / '+String(j+1).padStart(2,'0'));
 const toggle=$('read-more'),content=$('extended-reading');let busy=false;
 toggle.onclick=async()=>{
  if(busy)return;busy=true;
  const expanding=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(expanding));toggle.querySelector('span').textContent=expanding?'Ler menos':'Ler mais';
  if(expanding)content.hidden=false;
  const height=content.scrollHeight;
  if(!reduced.matches)await content.animate(expanding?[{height:'0px',opacity:0},{height:height+'px',opacity:1}]:[{height:height+'px',opacity:1},{height:'0px',opacity:0}],{duration:300,easing:'ease-in-out'}).finished;
  content.hidden=!expanding;busy=false;
 };
}
