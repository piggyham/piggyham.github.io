'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
 moon:'M21 13a9.2 9.2 0 0 1-10-10A9.3 9.3 0 1 0 21 13Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
 github:'M12 .7a11.5 11.5 0 0 0-3.63 22.42c.58.1.79-.25.79-.55v-2.14c-3.21.7-3.89-1.36-3.89-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.11-.75.41-1.26.74-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.7.42.36.78 1.06.78 2.14v3.16c0 .3.21.66.8.55A11.5 11.5 0 0 0 12 .7Z',
 menu:'M3 6h18M3 12h18M3 18h18',cap:'M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v7',
 down:'M12 3v18m-7-7 7 7 7-7',up:'M12 21V3m-7 7 7-7 7 7',download:'M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5',
 mail:'M3 5h18v14H3zM3 6l9 7 9-7',zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 play:'M6 3v18l15-9z',pause:'M5 3h5v18H5zM14 3h5v18h-5z',
 left:'M19 12H5m6-6-6 6 6 6',right:'M5 12h14m-6-6 6 6-6 6',ne:'M5 19 19 5M6 5h13v13',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 robot:'M12 7V3H9M7 7h10q3 0 3 3v7q0 3-3 3H7q-3 0-3-3v-7q0-3 3-3zM1 12v4m22-4v4M9 12v3m6-3v3',
 plane:'M21 3c-1-1-3 0-4 1l-5 5-8-2-2 2 7 4-3 4-3-.2L2 18l4 1 1 4 1.5-1.5-.3-3 4-3 4 7 2-2-2-8L21 7q2-3 0-4Z',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 trophy:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2v2q0 5 5 5m11-7h4v2q0 5-5 5m-5 3v4m-5 2h10m-8 0v-2h6v2',
 close:'M5 5l14 14M19 5 5 19',tv:'M3 7h18v14H3zM7 2l5 5 5-5M8 12v3m8-3v3',
 more:'M5 9l7 7 7-7',less:'M5 15l7-7 7 7'
};
function icon(k){
 const solid=['github','play','pause'].includes(k);
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(solid?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(solid?0:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
}
$$('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
const storePref=(k,v)=>{try{localStorage.setItem('yx-'+k,v)}catch{}};
const pref=k=>{try{return localStorage.getItem('yx-'+k)}catch{return null}};
let en=pref('lang')==='en', dark=pref('theme')==='dark',filter=0, expanded=false,slide=0;
const t=(zh,english)=>en?english:zh, label=(sel,zh,english)=>$(sel).setAttribute('aria-label',t(zh,english));
const img=id=>'assets/img/'+id+(id==='sync'?'.jpg':'.webp');
const video=id=>'assets/video/'+id+'.mp4';
const external='target="_blank" rel="noopener"';
const gh='https://github.com/piggyham/';
const hero=$('#heroVideo'), dialog=$('#detail'), player=$('#player');
if(location.protocol==='file:'){
 $('#cv').removeAttribute('download');
 $('#cv span').textContent='查看简历';
 $('#cv i').innerHTML=icon('ne');
}
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
// Reveal the first entries when a disclosure is opened near the bottom of the screen.
document.addEventListener('toggle',e=>{
 const section=e.target;
 if(section.matches('details[open]')&&section.getBoundingClientRect().top>innerHeight*.6){
  section.scrollIntoView({block:'start'});
 }
},true);
let wantsPlay=!reduce.matches&&!navigator.connection?.saveData, inView=true;
function paintTheme(){
 document.documentElement.toggleAttribute('data-dark',dark);
 $('#theme').innerHTML=icon(dark?'sun':'moon');
 label('#theme',dark?'浅色模式':'深色模式',dark?'Light mode':'Dark mode');
}
const categoryIcons=['grid','robot','plane','chip'];
const byCategory=categories.map((_,i)=>projects.filter(p=>!i||p.cat===i||p.also===i));
function renderCards(){
 $('#filters').innerHTML=categories.map((c,i)=>`<button data-cat="${i}" aria-controls="cards" aria-pressed="${i===filter}">${icon(categoryIcons[i])}${t(...c)} <span class="count">${byCategory[i].length}</span></button>`).join('');
 const choices=byCategory[filter];
 $('#cards').innerHTML=choices.slice(0,filter||expanded?choices.length:3).map(p=>`
  <article class="card">
   <div class="cover"><img loading="lazy" src="${img(p.cover||p.vids[0])}" alt="" width="760" height="428"><span class="playcircle">${icon('play')}</span></div>
   <div class="cardbody"><h3><a href="#project-${p.id}">${t(...p.title)}<i>${icon('ne')}</i></a></h3>
   <p>${t(...p.summary)}</p>${tags(p)}</div></article>`).join('');
 $('.more').hidden=!!filter;
 $('#more').setAttribute('aria-expanded',expanded);
 $('#more').innerHTML=(expanded?t('收起项目','Show fewer'):t(`查看全部 ${projects.length} 个项目`,`View all ${projects.length} projects`))+icon(expanded?'less':'more');
}
function tags(p){return '<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'}
$('#filters').onclick=e=>{
 const btn=e.target.closest('button');if(!btn)return;
 filter=+btn.dataset.cat;expanded=filter===0;renderCards();$('#filters [aria-pressed=true]').focus({preventScroll:true});
};
$('#more').onclick=()=>{expanded=!expanded;renderCards();if(!expanded)$('#projects').scrollIntoView()};
function renderList(list){return list.map(([a,b,c,d])=>`<article class="entry"><h3>${t(a,b)}</h3><p>${t(c,d)}</p></article>`).join('')}
function renderPage(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=t('徐元祥 Yuanxiang Xu · 机器人与具身智能','Yuanxiang Xu · Robotics & Embodied AI');
 $$('[data-en]').forEach(el=>{el.dataset.zh??=el.textContent;el.textContent=t(el.dataset.zh,el.dataset.en)});
 $('h1').innerHTML=t('徐元祥 <span>Yuanxiang Xu</span>','Yuanxiang Xu <span>徐元祥</span>');
 $('#lang span').textContent=t('EN','中');
 label('#lang','Switch to English','切换到中文');
 for(const a of [['#nav','导航','Navigation'],['#menu','菜单','Menu'],['#close','关闭','Close'],['#prev','上一段','Previous clip'],['#next','下一段','Next clip'],['#seek','视频进度','Seek'],['#zoom','放大视频','Open demo'],['#filters','项目分类','Filter by field']])label(...a);
 paintTheme();renderCards();clipText();paintPlayback();
 $('#papers').innerHTML=renderList(papers);$('#skills').innerHTML=renderList(skills);
 $('#repos').innerHTML=repos.map(([name,tech,zh,eng])=>`<a class="repo" href="${gh+name}" ${external}><strong>${name}</strong><span>${tech}</span><i>${icon('ne')}</i><p>${t(zh,eng)}</p></a>`).join('');
 const rows=honors.map(([a,b,c,d])=>`<div class="award"><span>${t(a,b)}</span><span>${t(c,d)}</span></div>`);
 const wasOpen=$('#honors details')?.open;
 $('#honors').innerHTML=rows.slice(0,6).join('')+`<details ${wasOpen?'open':''}><summary>${t('更多荣誉与资质','More honors and qualifications')}<i>${icon('more')}</i></summary>`+rows.slice(6).join('')+'</details>';
}
$('#theme').onclick=()=>{dark=!dark;paintTheme();storePref('theme',dark?'dark':'light')};
$('#lang').onclick=()=>{en=!en;storePref('lang',en?'en':'zh');renderPage()};
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=icon(open?'close':'menu')}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{
 if($('#nav').classList.contains('open')&&!e.composedPath().includes($('#menu')))menu(false);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function highlight(){
 let id='home';
 for(const s of $$('main>section[id],footer'))if(s.getBoundingClientRect().top<=130)id=s.id;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)id=location.hash==='#about'?'about':'contact';
 $$('nav a').forEach(a=>{const current=a.hash==='#'+id;a.classList.toggle('current',current);if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',highlight,{passive:true});addEventListener('resize',highlight);
// Keep only one video playing, including while the native dialog is open.
function playHero(){
 if(!wantsPlay||!inView||dialog.open||document.hidden){hero.pause();return}
 if(!hero.getAttribute('src'))hero.src=video(demos[slide][0]);
 hero.play().catch(paintPlayback);
}
function paintPlayback(){
 $('#play').innerHTML=icon(hero.paused?'play':'pause');
 label('#play',hero.paused?'播放':'暂停',hero.paused?'Play':'Pause');
}
function clipText(){
 $('.index').textContent=String(slide+1).padStart(2,'0');
 $('#clipName').textContent=t(...demos[slide].slice(2));hero.setAttribute('aria-label',$('#clipName').textContent);
}
function progress(){
 const d=hero.duration||0;
 const x=d?hero.currentTime/d:0;
 $('#seek').value=Math.round(x*1000);$('#seek').style.setProperty('--v',x*100+'%');
 $('#duration').textContent='00:'+String(Math.floor(hero.currentTime)).padStart(2,'0');
}
hero.onplay=hero.onpause=paintPlayback;hero.ontimeupdate=progress;
$('#seek').oninput=e=>{if(!hero.src)hero.src=video(demos[slide][0]);const adjust=()=>{hero.currentTime=e.target.value*hero.duration/1000;progress()};if(hero.readyState)adjust();else hero.addEventListener('loadedmetadata',adjust,{once:true})};
$('#play').onclick=()=>{wantsPlay=hero.paused;playHero()};
function switchSlide(n){
 slide=(slide+n+demos.length)%demos.length;hero.pause();hero.poster=img(demos[slide][0]);
 hero.removeAttribute('src');hero.load();progress();clipText();playHero();
}
$('#next').onclick=()=>switchSlide(1);$('#prev').onclick=()=>switchSlide(-1);
if('IntersectionObserver' in window)new IntersectionObserver(e=>{inView=e[0].isIntersecting;playHero()},{threshold:.05}).observe(hero);
document.addEventListener('visibilitychange',playHero);
reduce.addEventListener('change',()=>{if(reduce.matches){wantsPlay=false;playHero()}});
let project, activeVideo, fromHero=false, previousFocus;
function selectVideo(id,start=0){
 activeVideo=id;player.poster=img(id);player.src=video(id);
 if(start)player.currentTime=start;
 player.setAttribute('aria-label',t(...media[id]));
 player.play().catch(()=>{});
 for(const b of $$('#thumbs button'))b.setAttribute('aria-pressed',b.dataset.id===id);
}
function showProject(p,clip,from=false){
 previousFocus=document.activeElement;fromHero=from;hero.pause();project=p;
 $('#title').textContent=t(...p.title);
 $('#thumbs').hidden=p.vids.length===1;
 $('#thumbs').innerHTML=p.vids.map(k=>`<button data-id="${k}"><img src="${img(k)}" alt="" loading="lazy">${t(...media[k])}</button>`).join('');
 const result=p.id==='arm'?`<div class="stats"><b>${t('纸杯接力 · 纯摩擦仿真评测','Paper-cup relay · Friction-only simulation')}</b>
 <div>${t('成功次数','Successful trials')}<strong>100 / 100</strong></div>
 <div>${t('平均最终平面误差','Mean final XY error')}<strong>2.83 cm</strong></div>
 <small>MuJoCo · P4.5 · ${t('随机种子 0–99，仅为仿真结果。','Seeds 0–99. Simulation only.')}</small></div>`:'';
 $('#info').innerHTML=(p.year?'<time>'+p.year+'</time>':'')+'<p>'+t(...p.summary)+'</p><ul>'+p.points.map(a=>'<li>'+t(...a)+'</li>').join('')+'</ul>'+result+tags(p)+(p.repos||[]).map(name=>`<a class="textlink" ${external} href="${gh+name}">${icon('github')}${name}${icon('ne')}</a>`).join('');
 dialog.showModal();dialog.scrollTop=0;
 selectVideo(clip,from?hero.currentTime:0);
 $('#thumbs [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
}
$('#thumbs').onclick=e=>{const b=e.target.closest('button');if(b){selectVideo(b.dataset.id);b.scrollIntoView({block:'nearest',inline:'nearest'})}};
function openDemo(){const [clip,id]=demos[slide];showProject(projects.find(p=>p.id===id),clip,true)}
$('#zoom').onclick=hero.onclick=$('#clipName').onclick=openDemo;
function finishDialog(){
 if(fromHero&&activeVideo===demos[slide][0]&&hero.readyState)hero.currentTime=player.currentTime;
 player.pause();player.removeAttribute('src');player.load();dialog.close();
 previousFocus?.focus({preventScroll:true});playHero();
}
function closeDialog(){
 if(!fromHero&&location.hash.startsWith('#project-')){
  if(history.state?.detail){history.back();return}
  history.replaceState(null,'','#projects');$('#projects').scrollIntoView();
 }
 finishDialog();
}
$('#close').onclick=closeDialog;
dialog.oncancel=e=>{e.preventDefault();closeDialog()};
dialog.onclick=e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()};
function route(){
 highlight();
 if(dialog.open)finishDialog();
 const p=projects.find(x=>'#project-'+x.id===location.hash);
 if(p)showProject(p,p.vids[0]);
}
$('#cards').onclick=e=>{
 const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();history.pushState({detail:true},'',a.hash);route();
};
addEventListener('hashchange',route);
renderPage();highlight();route();playHero();
