/* Shared navigation and accessibility */
(() => {
 const path=location.pathname.split('/').pop()||'index.html';
 const active=path.startsWith('streams')?'sports':path.startsWith('movies')?'movies':'home';
 const host=document.querySelector('header, body > nav');
 if(host&&!host.querySelector('.site-nav-links')&&!host.querySelector('.nav')){
  const nav=document.createElement('nav');nav.className='site-nav-links';nav.setAttribute('aria-label','Site navigation');
  [['home','Home','index.html'],['sports','Live Sports','streams.html'],['movies','Movies & Series','movies.html']].forEach(([key,label,href])=>{
   const a=document.createElement('a');a.href=href;a.textContent=label;if(key===active)a.setAttribute('aria-current','page');nav.appendChild(a);
  });host.appendChild(nav);
 }else{document.querySelectorAll('.nav a').forEach(a=>{const h=a.getAttribute('href')||'';if((active==='sports'&&h.startsWith('streams'))||(active==='movies'&&h.startsWith('movies')))a.setAttribute('aria-current','page')})}
 document.querySelectorAll('iframe').forEach(f=>{if(!f.title)f.title='Stream Hub video player'});
 const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
