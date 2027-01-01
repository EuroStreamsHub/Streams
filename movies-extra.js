/* Movie catalogue: My List, Continue Watching and Recently Viewed */
(() => {
 const FAV='sh_movie_favs_v1',RECENT='sh_movie_recent_v1',PROGRESS='sh_movie_progress_v1';
 const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(_){return[]}};
 const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
 const section=document.querySelector('.section-head'),grid=document.getElementById('grid');if(!section||!grid)return;
 const shelves=document.createElement('div');shelves.className='movie-shelves';section.insertAdjacentElement('afterend',shelves);
 const href=x=>'moviesviewer.html?type='+encodeURIComponent(x.type)+'&id='+encodeURIComponent(x.id)+'&title='+encodeURIComponent(x.title||'Now Playing')+(x.type==='tv'?'&season='+encodeURIComponent(x.season||1)+'&episode='+encodeURIComponent(x.episode||1):'');
 function draw(){
  shelves.innerHTML='';
  [['Continue watching',read(PROGRESS).filter(x=>x.progress>2&&x.progress<95).sort((a,b)=>(b.updated||0)-(a.updated||0))],['My list',read(FAV)],['Recently viewed',read(RECENT)]].forEach(([name,items])=>{
   if(!items.length)return;const wrap=document.createElement('section');wrap.className='movie-shelf';const h=document.createElement('h3');h.textContent=name;wrap.appendChild(h);
   const track=document.createElement('div');track.className='movie-shelf-track';
   items.slice(0,16).forEach(x=>{const a=document.createElement('a');a.className='movie-shelf-card';a.href=href(x);const img=document.createElement('img');img.loading='lazy';img.alt=x.title||'';img.src=x.poster||'https://via.placeholder.com/264x396/12121a/9695a5?text=No+Poster';const t=document.createElement('strong');t.textContent=x.title||'Untitled';const m=document.createElement('small');m.textContent=x.type==='tv'?'Series · S'+(x.season||1)+' E'+(x.episode||1):'Movie';a.append(img,t,m);if(name==='Continue watching'){const bar=document.createElement('div');bar.className='movie-progress';const span=document.createElement('span');span.style.width=Math.max(2,Math.min(100,x.progress||0))+'%';bar.appendChild(span);a.appendChild(bar)}track.appendChild(a)});
   wrap.appendChild(track);shelves.appendChild(wrap);
  });
 }
 function decorate(){
  grid.querySelectorAll('.card').forEach(card=>{if(card.dataset.shDecorated)return;card.dataset.shDecorated='1';const id=card.dataset.id,type=card.dataset.type,title=card.dataset.title,poster=card.dataset.poster;if(!id)return;
   const key=type+':'+id,on=read(FAV).some(x=>x.key===key),btn=document.createElement('button');btn.type='button';btn.className='movie-fav';btn.textContent=on?'★':'☆';btn.setAttribute('aria-label',on?'Remove from My List':'Add to My List');btn.setAttribute('aria-pressed',String(on));
   btn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();let list=read(FAV);const exists=list.some(x=>x.key===key);list=exists?list.filter(x=>x.key!==key):[{key,id,type,title,poster,updated:Date.now()},...list];write(FAV,list);btn.textContent=exists?'☆':'★';btn.setAttribute('aria-pressed',String(!exists));btn.setAttribute('aria-label',exists?'Add to My List':'Remove from My List');draw()});
   const p=card.querySelector('.poster');if(p){p.appendChild(btn);p.style.position='relative'}
  });
 }
 const observer=new MutationObserver(()=>{decorate();draw()});observer.observe(grid,{childList:true,subtree:true});draw();decorate();window.addEventListener('storage',draw);
})();
