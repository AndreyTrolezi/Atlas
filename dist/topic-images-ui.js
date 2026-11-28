/* Fotografias temáticas: o mapeamento editorial fica em topic-images.js. */
function topicPhoto(id,index){return topicImages[id]?.[index]||null}
function topicThumbnail(id,index){const p=topicPhoto(id,index);return p?`<img class="topic-thumb" src="${mediaEscape(p.src)}" alt="" loading="lazy">`:''}
function topicIllustration(id,index){
 const p=topicPhoto(id,index);if(!p)return '';
 return `<figure class="topic-illustration"><img src="${mediaEscape(p.src)}" alt="${mediaEscape(p.caption)}"><figcaption><span>${mediaEscape(p.caption)}</span><small>${mediaEscape(p.credit)} · <a href="${mediaEscape(p.source)}" target="_blank" rel="noopener noreferrer">${mediaEscape(p.license)} / Fonte</a></small></figcaption></figure>`;
}
