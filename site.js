const $ = s => document.querySelector(s)
const $$ = s => Array.from(document.querySelectorAll(s))
const paths = {
 mail:'<rect width="20" height="15" x="2" y="4.5" rx="2.6"/><path d="m3 6 9 7 9-7"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 linkedin:'<path fill="currentColor" stroke="none" d="M3.5 2h17A1.5 1.5 0 0 1 22 3.5v17a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 20.5v-17A1.5 1.5 0 0 1 3.5 2ZM5 9.5V19h3V9.5ZM6.5 5a1.73 1.73 0 1 0 .01 3.46A1.73 1.73 0 0 0 6.5 5ZM10 9.5V19h3v-5c0-2.6 3.4-3 3.4 0v5h3v-5.7c0-4.85-5.05-4.8-6.5-2.5V9.5Z" fill-rule="evenodd"/>',
 github:'<path stroke="none" fill="currentColor" d="M12 .9a11.3 11.3 0 0 0-3.57 22c.56.1.77-.25.77-.54v-2.1c-3.15.68-3.81-1.34-3.81-1.34-.5-1.32-1.25-1.66-1.25-1.66-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.17 1.73 1.17 1 1.73 2.65 1.23 3.3.94.1-.74.39-1.23.72-1.51-2.5-.29-5.16-1.26-5.16-5.62 0-1.24.44-2.25 1.17-3.05-.12-.29-.51-1.44.11-3 0 0 .95-.31 3.12 1.17a10.8 10.8 0 0 1 5.7 0c2.16-1.48 3.1-1.17 3.1-1.17.63 1.56.24 2.71.13 3a4.4 4.4 0 0 1 1.16 3.05c0 4.37-2.65 5.33-5.18 5.61.4.35.77 1.04.77 2.1v3.12c0 .29.21.65.78.54A11.3 11.3 0 0 0 12 .9Z"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>',
 grid:[3,14].map(x=>[3,14].map(y=>'<rect x="'+x+'" y="'+y+'" width="7" height="7" rx="1.5"/>').join('')).join(''),
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
 sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
 moon:'<path d="M21 13A9.4 9.4 0 0 1 11 3 9.4 9.4 0 1 0 21 13Z"/>',
 code:'<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>',
 data:'<ellipse cx="12" cy="6" rx="9" ry="4"/><path d="M3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0"/>',
 chart:'<path d="M3 3v18h18M8 16v-4m5 4V5m5 11V8"/>',
 nodes:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m6 15 5-7m2 0 5 7M8 18h8"/>',
 shield:'<path d="m12 2 9 4v5q0 7-9 11-9-4-9-11V6Z M8 12l3 3 5-6"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>'
}
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+paths[name]+'</svg>'}
$$('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
function updateTheme(){
 const light=document.documentElement.dataset.theme==='light'
 $('#theme').innerHTML=icon(light?'moon':'sun')
 $('#theme').setAttribute('aria-label','Switch to '+(light?'dark':'light')+' mode')
}
updateTheme()
$('#theme').onclick=()=>{
 const theme=document.documentElement.dataset.theme==='light'?'dark':'light'
 document.documentElement.dataset.theme=theme
 try{localStorage.setItem('hc-theme',theme)}catch{}
 updateTheme()
 draw()
}
function menu(open){
 $('#menu').classList.toggle('open',open)
 $('#burger').setAttribute('aria-expanded',open)
 $('#burger').innerHTML=icon(open?'close':'menu')
}
document.addEventListener('click',e=>menu(Boolean(e.target.closest('#burger'))&&!$('#menu').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('open')){menu(false);$('#burger').focus()}})
function active(){
 let section=$$('main>section').filter(s=>s.getBoundingClientRect().top<innerHeight*.36).pop()
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)section=$('#contact')
 $$('nav a,.contact').forEach(a=>a.hash==='#'+section?.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
window.addEventListener('scroll',active,{passive:true})
active()

// Draw a field of luminous samples on a folded surface behind the portrait.
const canvas=$('#waves')
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
 canvas.width=w*d;canvas.height=h*d
 const ctx=canvas.getContext('2d')
 ctx.scale(d,d)
 const light=document.documentElement.dataset.theme==='light'
 const rows=37
 for(let j=0;j<rows;j++){
  const t=j/(rows-1)
  const point=x=>h*(.595+t*.195+.118*Math.sin(x*11.4+1.5+t*3.6)+.082*Math.sin(x*17.1+.4+t*1.1)-.64*Math.max(0,x-.62)+.2*Math.max(0,.3-x))
  ctx.beginPath()
  for(let x=0;x<=w;x+=3)ctx.lineTo(x,point(x/w))
  ctx.strokeStyle='rgba(48,130,255,'+(.08+.2*(1-t))+')'
  ctx.lineWidth=.65
  ctx.stroke()
  for(let x=0;x<=w;x+=7){
    const f=Math.cos(t*6+x*.012)*.25+.65
    ctx.beginPath()
    ctx.arc(x,point(x/w),.52+f*.57,0,Math.PI*2)
    ctx.fillStyle=light?'rgba(23,93,220,'+f*.68+')':'rgba(61,151,255,'+f+')'
    ctx.fill()
  }
 }
 let seed=48
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<165;i++){
  const x=random()*w,y=(random()*.8+.1)*h,r=random()**3
  ctx.beginPath()
  ctx.arc(x,y,.4+r*1.65,0,Math.PI*2)
  ctx.fillStyle='rgba(70,148,255,'+(.17+r*.68)+')'
  ctx.fill()
 }
}
new ResizeObserver(draw).observe(canvas)
draw()

const tags=p=>'<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'
function cover(p){
 if(p.image)return '<div class="cover"><img class="single" alt="" src="'+p.image+'"></div>'
 const tile=p.tile??2,x=tile%2,y=[16,49,83][Math.floor(tile/2)]
 return '<div class="cover"><img alt="" src="projects.png" style="--x:'+(-x*100-1)+'%;--y:-'+y+'%;--ox:'+(25+x*50)+'%;--oy:'+y+'%"></div>'
}
const filters=['All',...new Set(projects.map(p=>p.category))]
$('.filters').innerHTML=filters.map(f=>'<button>'+f+'</button>').join('')
function render(filter){
 const list=projects.filter(p=>filter==='All'||p.category===filter)
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter))
 $('.gallery').innerHTML=list.map(p=>'<a class="card" href="#work/'+p.id+'">'+cover(p)+'<div class="copy"><h3>'+p.title+'</h3><p>'+p.summary+'</p>'+tags(p)+'<span class="read">View project</span></div></a>').join('')
 $('#results').textContent=list.length+' projects shown'
}
$$('.filters button').forEach(b=>b.onclick=()=>render(b.textContent))
render('All')

const dialog=$('#project'), original=document.title
let opener=null
function route(){
 const p=projects.find(p=>location.hash==='#work/'+p.id)
 if(!p){if(dialog.open)dialog.close();document.title=original;return}
 document.title=p.title+' | Hriday Chauhan'
 const numbers=p.metrics?'<div class="metrics">'+p.metrics.map(([v,k])=>'<div><strong>'+v+'</strong>'+k+'</div>').join('')+'</div>':''
 let extra=''
 for(const [key,label] of [['repo','View code'],['report','Project report'],['demo','Live demo']]){
  if(p[key])extra+='<a class="btn" target="_blank" rel="noopener" href="'+p[key]+'">'+label+'</a>'
 }
 $('#case').innerHTML=cover(p)+'<div class="story"><h2 id="project-title">'+p.title+'</h2>'+tags(p)+numbers+p.sections.map(([k,v])=>'<h3>'+k+'</h3><p>'+v+'</p>').join('')+'<div class="case-actions">'+extra+'<button class="btn primary" id="share">Copy project link</button><button class="btn" id="print">Print / Save PDF</button></div><p role="status" id="link-info"></p></div>'
 $('#share').onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);$('#link-info').textContent='Link copied.'}
  catch{$('#link-info').textContent=location.href}
 }
 $('#print').onclick=()=>window.print()
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
$('.gallery').onclick=e=>{
 const a=e.target.closest('a')
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault();opener=a
 history.pushState({project:true},'',a.hash);route()
}
function dismiss(){
 if(history.state?.project){history.back()}else{history.replaceState(null,'','#projects');route();$('#projects').scrollIntoView()}
}
$('.close').onclick=dismiss
dialog.addEventListener('click',e=>{if(e.target===dialog)dismiss()})
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
dialog.addEventListener('close',()=>{opener?.focus({preventScroll:true});opener=null})
window.addEventListener('hashchange',route)
route()
$('form').onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(e.target)
 location.href='mailto:hriday.s.chauhan@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+data.get('visitor'))+'&body='+encodeURIComponent(data.get('note')+'\n\n'+data.get('visitor'))
}
