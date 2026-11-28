/* Cards de YouTube e galeria. Todos os dados ficam em media.js. */
function youtubeLink(value){
 try {const u=new URL(value);if(!['http:','https:'].includes(u.protocol))return null;
 const h=u.hostname.toLowerCase().replace(/^www\./,'');let id='';
 if(h==='youtu.be')id=u.pathname.split('/')[1];
 else if(['youtube.com','m.youtube.com','music.youtube.com'].includes(h))id=u.searchParams.get('v')||(/^\/(shorts|embed|live)\//.test(u.pathname)?u.pathname.split('/')[2]:'');
 if(!/^[\w-]{11}$/.test(id||''))return null;
 return {id,url:'https://www.youtube.com/watch?v='+id};
 }catch{return null}
}
const mediaEscape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mediaUrl(s,local=false){try{const u=new URL(s,location.href);return ['https:','http:'].includes(u.protocol)||(local&&u.protocol==='file:')?u.href:''}catch{return ''}}
function renderMedia(id){
 const media=atlasMedia[id]||{},videos=document.getElementById('video-list'),gallery=document.getElementById('image-list');videos.replaceChildren();gallery.replaceChildren();
 const valid=(media.videos||[]).map(v=>typeof v==='string'?{url:v}:v).map(v=>({...v,parsed:youtubeLink(v.url)})).filter(v=>v.parsed);
 if(!valid.length){videos.innerHTML='<div class="media-empty"><span class="video-outline" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="7" width="34" height="26" rx="7"/><path d="m17 14 10 6-10 6z"/></svg></span><div><h3>Novas perspectivas, em breve.</h3><p>Este espaço vai reunir vídeos selecionados para aprofundar a descoberta.</p></div><span class="media-tag">YOUTUBE</span></div>'}
 valid.forEach((v,i)=>{const a=document.createElement('a');a.className='video-card';a.href=v.parsed.url;a.target='_blank';a.rel='noopener noreferrer';const title=v.title||'Explorar em vídeo '+(i+1);a.setAttribute('aria-label',title+' — abrir no YouTube em nova aba');a.innerHTML=`<div class="video-cover"><img src="https://i.ytimg.com/vi/${v.parsed.id}/hqdefault.jpg" alt="" loading="lazy"><span class="play-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="m9 5 11 7-11 7z"/></svg></span></div><div class="video-copy"><small>YOUTUBE · ABRE EM NOVA ABA</small><h3>${mediaEscape(title)}</h3>${v.description?'<p>'+mediaEscape(v.description)+'</p>':''}</div>`;a.querySelector('img').onerror=e=>e.target.remove();videos.appendChild(a)});
 (media.images||[]).forEach(photo=>{const src=mediaUrl(photo.src,true);if(!src)return;const figure=document.createElement('figure');figure.className='photo-card';const btn=document.createElement('button');btn.className='photo-open';btn.setAttribute('aria-label','Ampliar imagem: '+(photo.caption||photo.alt||''));btn.innerHTML=`<img src="${mediaEscape(src)}" alt="${mediaEscape(photo.alt||photo.caption)}" loading="lazy"><span class="photo-zoom">Ampliar <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" width="15" height="15" aria-hidden="true"><path d="M11 3h6v6M17 3l-6 6M9 17H3v-6m0 6 6-6"/></svg></span>`;
 btn.querySelector('img').onerror=()=>{btn.innerHTML='<span class="image-error">Imagem indisponível</span>';btn.disabled=true};
 const source=mediaUrl(photo.source),license=mediaUrl(photo.licenseUrl);
 const credits=`${mediaEscape(photo.credit)}${photo.license?' · '+(license?`<a href="${mediaEscape(license)}" target="_blank" rel="noopener noreferrer">${mediaEscape(photo.license)}</a>`:mediaEscape(photo.license)):''}${source?` · <a href="${mediaEscape(source)}" target="_blank" rel="noopener noreferrer">Fonte</a>`:''}`;
 const caption=document.createElement('figcaption');caption.innerHTML=`<h3>${mediaEscape(photo.caption)}</h3><p>${credits}</p>`;
 btn.onclick=()=>{openPanel(photo.caption||'Um olhar em imagens',`<img class="photo-full" src="${mediaEscape(src)}" alt="${mediaEscape(photo.alt||photo.caption)}"><p class="photo-credit">${credits}</p>`,'GALERIA / '+religions[current].name);document.getElementById('panel').classList.add('photo-panel')};figure.append(btn,caption);gallery.appendChild(figure)});
 document.getElementById('gallery-section').hidden=!gallery.children.length;
}
