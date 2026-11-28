/* Camadas de leitura: contexto, cronologia, vocabulário e revisão. */
function contextSourceLinks(id){return atlasContext[id].sources.map(([label,url])=>`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></li>`).join('')}
function renderContext(id){
 const c=atlasContext[id];
 document.getElementById('context-overview').innerHTML=`<div class="context-intro"><span class="context-label">PARA SE SITUAR</span><h2>Além da primeira impressão</h2><p>${c.perspective}</p></div><dl class="context-facts">${c.facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
 document.getElementById('context-timeline').innerHTML=c.timeline.map(([date,title,body],i)=>`<li><span class="timeline-dot" aria-hidden="true">${i+1}</span><span class="context-label">${date}</span><h3>${title}</h3><p>${body}</p></li>`).join('');
 document.getElementById('context-glossary').innerHTML=c.glossary.map(([term,definition])=>`<details><summary>${term}</summary><p>${definition}</p></details>`).join('');
 document.getElementById('context-questions').innerHTML=c.questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
 document.getElementById('context-takeaway').innerHTML=`<span class="context-label">UM OLHAR MAIS ATENTO</span><h3>${c.takeaway[0]}</h3><p>${c.takeaway[1]}</p>`;
 const [question,options,correct,explanation]=c.quiz;
 const quiz=document.getElementById('context-quiz');
 quiz.innerHTML=`<span class="context-label">PAUSA PARA REFLETIR</span><h3 id="quiz-question">${question}</h3><div class="quiz-options" role="group" aria-labelledby="quiz-question">${options.map((option,i)=>`<button type="button" data-answer="${i}" aria-pressed="false"><span aria-hidden="true">${String.fromCharCode(65+i)}</span>${option}</button>`).join('')}</div><p class="quiz-feedback" role="status" aria-live="polite"></p>`;
 quiz.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{const right=Number(button.dataset.answer)===correct;quiz.querySelectorAll('button').forEach(b=>{b.classList.remove('correct','retry');b.setAttribute('aria-pressed',String(b===button))});button.classList.add(right?'correct':'retry');quiz.querySelector('.quiz-feedback').textContent=right?'Isso mesmo. '+explanation:'Vale tentar outra opção. '+explanation}));
 document.querySelectorAll('[data-jump]').forEach(button=>{button.onclick=()=>{const target=document.getElementById(button.dataset.jump);target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});target.querySelector('h2')?.focus({preventScroll:true})}});
}
