'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icon=n=>'<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>';
const entries={
 guide:{title:'Implementation Handbook',size:'6.4 MB',detail:'58 pages',copy:'Learn the Core, Profiles and Tiers, then follow the implementation process.'},
 workbook:{title:'Master Implementation Workbook',short:'Implementation Workbook',size:'553 KB',detail:'12 sheets',copy:'Record evidence, compare Profiles and build a roadmap for your team.'},
 map:{title:'Master Framework Mapping',short:'Framework Mapping',size:'211 KB',detail:'8 sheets',copy:'See how NIST PF 1.1 maps to global standards and privacy laws, including the EU GDPR and India’s DPDP Act.'},
 cubbon:{title:'Cubbon Case Study',size:'603 KB',detail:'12 sheets',copy:'Cubbon, a fictional payroll provider, used NIST PF 1.1 to test a fix for after-hours location tracking.'},
 posters:{title:'Off the Grid',bonus:true,size:'47.3 MB',detail:'17 posters',copy:'A motorsport poster collection inspired by NIST PF 1.1.'},
 kit:{title:'Practitioner kit',size:'6.2 MB',detail:'Handbook + 3 Excel files'}
};
const resourceKeys=Object.keys(entries).filter(k=>k!=='kit');
const allKeys=['kit',...resourceKeys];
// Save the same UTF-8 checksum list without another round trip to the host.
const checkFile=$('#library a[download]');
const checks=Object.values(bundle).map(item=>item.digest+'  '+item.file+'\r\n').join('');
checkFile.download='SHA256SUMS.txt';
checkFile.href=URL.createObjectURL(new Blob([checks],{type:'text/plain;charset=utf-8'}));
const format=k=>k==='kit'?'ZIP':bundle[k].titles?'PDF':'XLSX';
const downloadTitle=k=>(entries[k].bonus?'<span class="bonus-label">Bonus</span> ':'')+entries[k].title;
function download(el,k){
 const file=bundle[k].file;
 const localPdf=location.protocol==='file:'&&format(k)==='PDF';
 el.href='../kit/'+encodeURIComponent(file);
 if(localPdf){
  el.removeAttribute('download');el.target='_blank';el.rel='noopener noreferrer';el.title='Open local PDF in a new tab';
 }else{
  el.removeAttribute('target');el.removeAttribute('rel');el.download=file;el.title='Download '+format(k);
 }
 if(el.id==='view-download')el.querySelector('span').textContent=localPdf?'Open PDF':'Download';
 el.setAttribute('aria-label',(localPdf?'Open local ':'Download ')+(entries[k].bonus?'bonus ':'')+entries[k].title+', '+format(k)+', '+entries[k].size);
}
function previewSource(k,i,thumb=false){return 'previews/'+k+'/'+(i+1)+(thumb?'-sm':'')+'.webp'}
// Keep a small version in view while the selected page loads. Stop timers as
// soon as the reader advances, even if the previous request is still pending.
let slowImage, warmNext;
function stopWaiting(){
 clearTimeout(slowImage);
 clearTimeout(warmNext);
 world.removeAttribute('aria-busy');
}
function loadPage(k,n,kind){
 const image=new Image();
 image.alt=entries[k].title+' — '+titles[n];
 image.fetchPriority='high';
 const url=previewSource(k,n);
 const loading=document.createElement('div');
 loading.className='preview-progress';
 const label=document.createElement('span');
 label.setAttribute('role','status');
 const again=document.createElement('button');
 again.type='button';again.textContent='Retry';
 loading.append(label,again);
 function start(retry=false){
  if(!world.contains(image))return;
  stopWaiting();
  world.setAttribute('aria-busy','true');
  image.style.backgroundImage='url("'+previewSource(k,n,true)+'")';
  label.textContent='Loading '+kind+' '+(n+1)+'…';
  again.hidden=true;
  image.src=retry?url+'?retry='+Date.now():url;
  slowImage=setTimeout(()=>{again.hidden=false},6000);
 }
 again.onclick=()=>start(true);
 image.onload=()=>{
  if(!world.contains(image))return;
  stopWaiting();loading.remove();image.style.removeProperty('background-image');
  // Only warm one adjacent page when the reader pauses, and honor data saver.
  if(n+1<titles.length&&!navigator.connection?.saveData){
   warmNext=setTimeout(()=>{
    if(!world.contains(image)||!viewer.open||document.hidden)return;
    const next=new Image();next.fetchPriority='low';next.src=previewSource(k,n+1);
   },500);
  }
 };
 image.onerror=()=>{
  if(!world.contains(image))return;
  stopWaiting();
  retryPreview('This '+kind+' could not load. The original PDF is available above.',()=>select(n));
 };
 world.replaceChildren(image,loading);
 start();
}
$('#cards').innerHTML=resourceKeys.map(k=>{
 const e=entries[k],ext=format(k);
 return '<article data-format="'+ext.toLowerCase()+'" class="card '+(k==='posters'?'postpack':k)+'">'+
 '<div class="art"><span class="art-label '+ext.toLowerCase()+'">'+icon(ext==='PDF'?'file':'excel')+ext+'</span></div>'+
 '<div class="copy"><h3><button data-open="'+k+'" aria-label="Preview '+e.title+'">'+ (e.short||e.title)+'</button></h3>'+
 '<p>'+e.copy+'</p><small>'+e.detail+' &nbsp;·&nbsp; '+e.size+'</small>'+
 '<div class="card-meta"><button class="text-action" data-open="'+k+'" aria-label="Preview '+e.title+'">'+icon('eye')+'Preview</button>'+
 '<a class="icon" data-file="'+k+'" title="Download '+ext+'">'+icon('tray')+'</a></div></div></article>'
}).join('');
$('#list').innerHTML=allKeys.map(k=>'<a data-file="'+k+'" class="entry">'+icon(k==='kit'?'zip':format(k)==='XLSX'?'excel':'file')+
 '<div><strong>'+downloadTitle(k)+'</strong><small>'+entries[k].detail+' &nbsp;·&nbsp; '+format(k)+' &nbsp;·&nbsp; '+entries[k].size+'</small></div>'+icon('tray')+'</a>').join('');
$('#hashes').innerHTML=allKeys.map(k=>'<div><strong>'+downloadTitle(k)+'</strong><code>'+bundle[k].digest+'</code></div>').join('');
$$('[data-file]').forEach(a=>download(a,a.dataset.file));
$$('[data-filter]').forEach(el=>el.onclick=()=>{
 $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
 const filter=el.dataset.filter;
 $$('.card').forEach(c=>c.hidden=filter!=='all'&&c.dataset.format!==filter);
});
const nav=$('#sections'), menu=$('#menu');
function toggleNav(show){
 nav.classList.toggle('open',show);
 menu.setAttribute('aria-expanded',String(show));
 menu.setAttribute('aria-label',show?'Close navigation':'Open navigation');
 menu.innerHTML=icon(show?'close':'menu');
}
menu.onclick=()=>toggleNav(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(menu)&&nav.classList.contains('open')) toggleNav(false)});
const sections=$$('main>section'),links=$$('#sections a');
function current(){
 let n=0;
 sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=innerHeight*.32)n=i});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-5)n=3;
 links.forEach((a,i)=>{if(i===n)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',current,{passive:true});current();
const library=$('#library'), viewer=$('#viewer'), stage=$('#stage'), world=$('#world'),rail=$('#rail'),jump=$('#jump'),tabs=$('#tabs'),find=$('#search');
const cellRules=document.head.appendChild(document.createElement('style'));
window.books={};
let id='',page=0,zoom=1,fitWidth=false,isSheet=false,titles=[],seq=0,ready=false,results=[],cursor=-1,pointer,base=1;
const downloads={};
function readBook(k){
 if(books[k])return Promise.resolve(books[k]);
 if(downloads[k])return downloads[k];
 return downloads[k]=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='previews/'+k+'.js';
  const failed=()=>{script.remove();delete downloads[k];reject(Error('Missing preview'))};
  script.onload=()=>{if(books[k])resolve(books[k]);else failed()};
  script.onerror=failed;
  document.head.appendChild(script);
 });
}
function show(d){
 toggleNav(false);
 document.documentElement.classList.add('modal-open');
 if(!d.open)d.showModal();
 d.querySelector('.close').focus({preventScroll:true});
}
for(const dialog of [library,viewer]){
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom)dialog.close();
 }});
 dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  if(dialog===viewer){stopWaiting();seq++;ready=false;pointer=null;clearSearch();find.value='';world.replaceChildren();rail.replaceChildren();tabs.replaceChildren();viewer.classList.remove('expanded');cellRules.textContent='';stage.classList.remove('moving','movable');}
  if(!library.open&&!viewer.open)document.documentElement.classList.remove('modal-open')
 });
}
$$('[data-library]').forEach(btn=>btn.onclick=()=>show(library));
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-open]');
 if(b)openPreview(b.dataset.open,Number(b.dataset.start)||0);
});
function status(message){
 const p=document.createElement('p');p.textContent=message;p.className='message';p.setAttribute('role','status');
 world.className='';world.removeAttribute('style');world.replaceChildren(p);
 stage.scrollTop=stage.scrollLeft=0;
}
function setReady(active){
 ready=active;
 for(const el of [jump,find,$('#prev'),$('#next'),$('#minus'),$('#fit'),$('#plus')])el.disabled=!active;
 if(!active){find.value='';clearSearch();$('#count').textContent='';$('#fit').textContent='Fit';jump.title=''}
}
function retryPreview(message,action){
 status(message);
 const btn=document.createElement('button');btn.className='button outline';btn.textContent='Retry preview';
 btn.onclick=action;world.firstChild.append(btn);btn.focus({preventScroll:true})
}
async function openPreview(k,index=0){
 if(!resourceKeys.includes(k))return;
 const token=++seq;
 id=k;isSheet=format(id)==='XLSX';setReady(false);titles=[];pointer=null;
 $('#viewer-title').textContent=entries[id].title;
 $('#subtitle').textContent=(isSheet?'Read-only preview. Download to work in Excel.':entries[id].detail+' · PDF')+' · '+entries[id].size;
 download($('#view-download'),id);
 viewer.classList.toggle('sheet',isSheet);viewer.classList.toggle('gallery',k==='posters');
 viewer.classList.toggle('handbook',k==='guide');
 find.placeholder=k==='guide'?'Find in handbook':'Find in sheet';
 find.setAttribute('aria-label',find.placeholder);
 jump.replaceChildren();rail.replaceChildren();tabs.replaceChildren();world.removeAttribute('style');
 status('Loading preview…');show(viewer);updateFull();
 if(isSheet||k==='guide'){
  try{await readBook(k)}catch{
   if(token===seq&&viewer.open)retryPreview('The preview could not load. You can still open the original file above.',()=>openPreview(k,index));
   return
  }
  if(token!==seq||!viewer.open)return;
 }
 if(isSheet){
  titles=books[k].tabs.map(t=>t.name);
  cellRules.textContent=books[k].styles;
 }else titles=bundle[k].titles;
 titles.forEach((title,i)=>{
  jump.add(new Option((isSheet?'':(i+1)+'  ·  ')+title,i));
  const btn=document.createElement('button');btn.dataset.index=i;btn.title=title;
  if(isSheet){btn.textContent=title;tabs.appendChild(btn)}
  else{
   const img=new Image();img.loading='lazy';img.alt='';img.src=previewSource(id,i,true);
   btn.append(img,document.createTextNode((i+1).toString().padStart(2,'0')));rail.appendChild(btn);
  }
  btn.setAttribute('aria-label',(isSheet?'Worksheet ':k==='guide'?'Page ':'Poster ')+(i+1)+', '+title);
  btn.onclick=()=>select(i);
 });
 setReady(true);select(index)
}
function select(n,targetRow=0,fromSearch=false){
 if(!ready||!Number.isInteger(n)||n<0||n>=titles.length)return;
 stopWaiting();
 const retainZoom=!isSheet && ready && world.querySelector('img');
 page=n;if(!retainZoom)zoom=1;fitWidth=false;
 if(!fromSearch){find.value='';clearSearch()}
 const kind=isSheet?'sheet':id==='guide'?'page':'poster';
 jump.value=String(n);jump.title=titles[n];$('#count').textContent=(n+1)+' / '+titles.length;
 for(const [key,label,off] of [['prev','Previous ',n===0],['next','Next ',n===titles.length-1]]){
  const btn=$('#'+key);btn.disabled=off;btn.title=label+kind;btn.setAttribute('aria-label',btn.title)
 }
 const strip=isSheet?tabs:rail;
 for(const [idx,b] of [...strip.children].entries()){
  if(idx===n)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');
 }
 const active=strip.children[n];
 if(isSheet)tabs.scrollLeft=active.offsetLeft-(tabs.clientWidth-active.offsetWidth)/2;
 else if(active.offsetTop<rail.scrollTop||active.offsetTop+active.offsetHeight>rail.scrollTop+rail.clientHeight)rail.scrollTop=active.offsetTop-(rail.clientHeight-active.offsetHeight)/2;
 world.removeAttribute('style');stage.scrollTop=0;stage.scrollLeft=0;
 if(isSheet){
  const content=books[id].tabs[n];
  world.className='cells';world.innerHTML=content.html;
  world.style.width=content.width+'px';
  resizeMedia();stage.scrollTop=0;stage.scrollLeft=0;
  if(targetRow>3){
   const row=world.querySelector('tr[data-r="'+targetRow+'"]');
   if(row){stage.scrollTop=Math.max(0,row.getBoundingClientRect().top-stage.getBoundingClientRect().top-74);row.classList.add('landed')}
  }
 }else{
  world.className='page';
  loadPage(id,n,kind);
  if(id==='guide'){
   const readable=document.createElement('span');readable.className='sr';
   readable.textContent=books.guide.text[n];world.appendChild(readable);
   for(const [x,y,width,height,target] of books.guide.links[n]){
    const local=typeof target==='number';
    const hotspot=document.createElement(local?'button':'a');
    hotspot.className='hotspot';
    Object.assign(hotspot.style,{left:x+'%',top:y+'%',width:width+'%',height:height+'%'});
    if(local){
     hotspot.title='Page '+(target+1)+' · '+titles[target];
     hotspot.onclick=()=>select(target);
    }else{
     const source=new URL(target);
     if(source.protocol!=='https:'||!['doi.org','nvlpubs.nist.gov','www.nist.gov','csrc.nist.gov'].includes(source.host))continue;
     hotspot.href=source.href;hotspot.target='_blank';hotspot.rel='noopener noreferrer';hotspot.title=target;
    }
    hotspot.setAttribute('aria-label',hotspot.title);
    world.appendChild(hotspot);
   }
  }
  resizeMedia();stage.scrollTop=0;stage.scrollLeft=0;
 }
}
function resizeMedia(){
 if(!ready||!viewer.open)return;
 const width=stage.clientWidth,height=stage.clientHeight;
 const gutter=innerWidth<=650?12:36;
 if(isSheet){
  const sheet=books[id].tabs[page];
  base=Math.min(1.2,Math.max(.84,(width-gutter)/sheet.width));
  if(fitWidth)zoom=Math.min(1,(width-gutter)/sheet.width/base);
  world.style.zoom=(base*zoom).toFixed(4);
 }else{
  const size=Math.max(80,Math.min(width-gutter,(height-gutter)*.70712))*zoom;
  world.style.width=size+'px';
 }
 $('#minus').disabled=zoom<=(isSheet ? .2 : .5)||fitWidth;$('#plus').disabled=zoom>=4;
 $('#fit').textContent=isSheet?(fitWidth?'Reset':'Fit'):(zoom===1?'Fit':Math.round(zoom*100)+'%');
 $('#fit').title=isSheet&&!fitWidth?'Fit whole sheet width':'Reset zoom';$('#fit').setAttribute('aria-label',$('#fit').title);
 stage.classList.toggle('movable',stage.scrollWidth>stage.clientWidth+1||stage.scrollHeight>stage.clientHeight+1)
}
function setZoom(val){
 if(!ready)return;
 const old=zoom;fitWidth=false;zoom=Math.max(isSheet ? .2 : .5,Math.min(4,val));
 const x=stage.scrollLeft+stage.clientWidth/2,y=stage.scrollTop+stage.clientHeight/2;
 resizeMedia();
 stage.scrollLeft=zoom===1?0:x*zoom/old-stage.clientWidth/2;
 stage.scrollTop=zoom===1?0:y*zoom/old-stage.clientHeight/2;
}
function changeZoom(dir){
 let range=[.2,.33,.5,.66,.8,1,1.25,1.5,1.75,2,2.5,3,3.5,4];
 if(dir<0)range.reverse();setZoom(range.find(v=>(v-zoom)*dir>.01)??zoom)
}
function updateFull(){
 const on=!!document.fullscreenElement||viewer.classList.contains('expanded');
 const b=$('#full');b.innerHTML=icon(on?'reduce':'expand');b.title=on?'Exit full screen':'Full screen';b.setAttribute('aria-label',b.title);
 requestAnimationFrame(resizeMedia)
}
$('#full').onclick=()=>{
 viewer.classList.toggle('expanded');updateFull()
};
$('#prev').onclick=()=>select(page-1);$('#next').onclick=()=>select(page+1);
$('#plus').onclick=()=>changeZoom(1);$('#minus').onclick=()=>changeZoom(-1);$('#fit').onclick=()=>{
 if(isSheet&&!fitWidth){fitWidth=true;resizeMedia();stage.scrollLeft=0;stage.scrollTop=0}else setZoom(1)
};
jump.onchange=()=>select(Number(jump.value));
stage.addEventListener('dblclick',e=>{if(!isSheet&&e.target.tagName==='IMG')setZoom(zoom>1?1:1.75)});
world.addEventListener('click',e=>{
 const btn=e.target.closest('[data-go]');
 if(btn&&titles.includes(btn.dataset.go))select(titles.indexOf(btn.dataset.go),Number(btn.dataset.row))
});
stage.onpointerdown=e=>{
 if(e.button||e.target.closest('button,a')||!ready)return;
 if(isSheet)return;
 if(!e.isPrimary){pointer=null;return}
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY,l:stage.scrollLeft,t:stage.scrollTop};
 if(e.pointerType==='mouse'&&stage.classList.contains('movable')&&!isSheet){stage.setPointerCapture(e.pointerId);stage.classList.add('moving')}
};
stage.onpointermove=e=>{
 if(pointer&&pointer.id===e.pointerId&&stage.classList.contains('moving')){
  stage.scrollLeft=pointer.l+pointer.x-e.clientX;stage.scrollTop=pointer.t+pointer.y-e.clientY;
 }
};
stage.onpointercancel=()=>{pointer=null;stage.classList.remove('moving')};
stage.onpointerup=e=>{
 if(pointer&&pointer.id===e.pointerId&&!isSheet&&zoom===1&&e.pointerType!=='mouse'){
  const dx=e.clientX-pointer.x;
  if(Math.abs(dx)>50&&Math.abs(dx)>1.6*Math.abs(e.clientY-pointer.y))select(page+(dx>0?-1:1))
 }
 stage.onpointercancel()
};
function clearSearch(){
 results.forEach(el=>el.classList?.remove('found','chosen'));results=[];cursor=-1;$('#matches').textContent='';$('#find').disabled=true;
}
function findMatch(increment=1){
 if(!results.length)return;
 if(id==='guide'){
  cursor=(cursor+increment+results.length)%results.length;
  select(results[cursor],0,true);
  $('#matches').textContent=(cursor+1)+'/'+results.length;
  return
 }
 results[cursor]?.classList.remove('chosen');cursor=(cursor+increment+results.length)%results.length;
 const hit=results[cursor];hit.classList.add('chosen');
 const r=hit.getBoundingClientRect(),p=stage.getBoundingClientRect();
 stage.scrollLeft+=r.left-p.left-Math.max(14,(p.width-r.width)*.5);
 stage.scrollTop+=r.top-p.top-Math.max(58,(p.height-r.height)*.5);
 $('#matches').textContent=(cursor+1)+'/'+results.length;
}
find.oninput=()=>{
 clearSearch();const q=find.value.toLowerCase().trim();if(!q)return;
 if(!ready)return;
 if(id==='guide')results=books.guide.text.flatMap((text,i)=>text.toLowerCase().includes(q)?[i]:[]);
 else results=[...world.querySelectorAll('td')].filter(t=>t.textContent.toLowerCase().includes(q));
 if(!results.length){$('#matches').textContent='0 results';return}
 $('#find').disabled=false;
 if(id!=='guide')results.forEach(t=>t.classList.add('found'));
 findMatch()
};
$('#find').onclick=()=>{if(!find.value)find.focus();else findMatch()};
find.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();findMatch(e.shiftKey?-1:1)}};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){toggleNav(false);menu.focus()}
 if(!viewer.open||!ready)return;
 if(e.key==='Escape'&&viewer.classList.contains('expanded')){e.preventDefault();viewer.classList.remove('expanded');updateFull();return}
 if((e.metaKey||e.ctrlKey)&&e.key==='f'&&id!=='posters'){e.preventDefault();find.focus();find.select();return}
 if(/INPUT|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='-'||e.key==='+'||e.key==='='){changeZoom(e.key==='-'?-1:1);e.preventDefault()}
 if((!isSheet&&zoom<=1)||stage.scrollWidth<=stage.clientWidth+2){
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(page+(e.key==='ArrowLeft'?-1:1))}
 }
});
new ResizeObserver(resizeMedia).observe(stage);
addEventListener('resize',()=>{if(innerWidth>790&&nav.classList.contains('open'))toggleNav(false);current()});
