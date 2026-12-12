const $=s=>document.querySelector(s),main=$('main'),levels=['Beginner','Intermediate','Advanced'],cats=['All topics','Arithmetic','Numbers','Speed & Work','Reasoning','Probability','Geometry','Finance'],groups=[1,1,1,2,1,1,1,3,3,6+1,7,3,3,3,5,5,5,4,4,4,4,2,2,2,2,2,2,7,7,6,6,6]
const paths={book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',chart:'M4 20V12M11 20V4M18 20V8',retry:'M3 11a9 9 0 1 1 2 7M3 4v7h7',check:'M21 12a9 9 0 1 1-9-9q3 0 5 1M8 11l4 4L22 4',target:'M21 12a9 9 0 1 1-9-9q2 0 4 1M17 12a5 5 0 1 1-5-5M12 12l9-9M18 3v3h3',clock:'M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 8v5l3 2M10 1h4',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',right:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6'}
function icon(k,w=19){return `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`}
let hist=JSON.parse(localStorage.aptHistory||'[]'),id=+(localStorage.aptId||0),cat=0,level=0,set=[],pos,start,chosen,mode,results=[],active=false
const topic=()=>bank[id],fmt=n=>+n.toFixed(2),btn=(name,fn,c='outline')=>`<button class="${c}" onclick="${fn}">${name}</button>`,time=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')
function page(html,i=0){
active=false
$('nav').innerHTML=btn('<svg width="34" height="34" viewBox="0 0 34 34"><path fill="#008363" d="M0 29L14 5h7L7 29zm11 0 11-19 11 19h-8l-4-7-4 7z"/></svg>Aptly','home()','logo')+['Practice','My progress','Mistakes'].map((x,j)=>btn(icon(['book','chart','retry'][j])+x,['home()','historyView()','historyView(true)'][j],j===i?'on':'')).join('')+'<span class="avatar">SE</span>'
main.innerHTML=html;window.scrollTo(0,0)}
function stats(h){
let n=h.length
return '<div class="card stats">'+['Questions answered','Accuracy','Avg. time'].map((x,j)=>`<div class="stat"><span class="ic ${['blue','','violet'][j]}">${icon(['check','target','clock'][j],24)}</span><div><small>${x}</small><b>${[n,n?Math.round(h.filter(a=>a.ok).length*100/n)+'%':'—',n?fmt(h.reduce((s,a)=>s+a.sec,0)/n)+'s':'—'][j]}</b></div></div>`).join('')+'</div>'}
function home(){cat=0;page(`<section class="hero"><div class="tag">CAMPUS PLACEMENT PREP</div><h1>Let’s practice, Sreethar!</h1><p>Pick a topic, learn the basics, and test your speed.</p><div class="row">${btn(topic().name+icon('down'),'library()','pick')}${btn('Start practice','lesson(Number(localStorage.aptId||0))','primary')}</div></section>${stats(hist)}<div class="flex" id="library"><div class="row"><h2>Topic library</h2><b class="count"></b></div><label class="search">${icon('search')}<input type="search" placeholder="Search topics..." aria-label="Search topics" oninput="cards()"></label></div><div class="row filters"></div><div class="grid" id="cards"></div>`);filter(0)}
function library(){$('input').focus();$('#library').scrollIntoView({behavior:'smooth'})}
function filter(j){cat=j;$('.filters').innerHTML=cats.map((n,i)=>btn(n,'filter('+i+')','chip '+(i===j?'on':''))).join('');cards()}
function cards(){
let q=$('input').value.trim().toLowerCase(),count=0
$('#cards').innerHTML=bank.map((t,i)=>{
if(cat&&groups[i]!==cat||!(t.name+' '+({9:'si',10:'ci',27:'stock share',28:'bankers discount'}[i]||'')).toLowerCase().includes(q))return ''
count++
let h=hist.filter(a=>a.id===i)
return btn(`<span class="ic ${['blue','violet','orange','','pink','blue'][i%6]}">${t.icon}</span><span><b>${t.name}</b><small>${h.length?h.length+' answered · '+Math.round(h.filter(a=>a.ok).length*100/h.length)+'% correct':'3 levels'}</small></span>${icon('right')}`,'lesson('+i+')','card topic')
}).join('')||'<p>No matching topics.</p>';$('.count').textContent=count}
function plan(i){
let h=hist.filter(a=>a.id===i),l=h.at(-1)?.l||0,r=h.filter(a=>a.l===l).slice(-5),c=r.filter(a=>a.ok).length
if(r.length===5&&c>=4&&r.reduce((s,a)=>s+a.sec,0)<=5*goal(l))return Math.min(2,l+1)
return r.length===5&&c<=1?Math.max(0,l-1):l}
function goal(l){return [45,60,90][l]}
function solution(t,n,l){
let [q,v,steps,short]=t.fn(n,l)
return `<h3>Step by step</h3><ol>${steps.split('|').map(x=>'<li>'+x+'</li>').join('')}<li>Answer <b>${fmt(v)}</b></li></ol><div class="box"><b>Shortcut</b><p>${short}</p></div><details><summary>Tanglish explanation</summary><p>${t.ta}</p></details>`}
function lesson(i,l=plan(i)){
localStorage.aptId=id=i;level=l;let t=topic()
page(`<div class="panel">${btn('All topics','home();library()')}<h1>${t.name}</h1><div class="row">${levels.map((x,j)=>btn(x,'lesson(Number(localStorage.aptId||0),'+j+')','chip '+(j===l?'on':''))).join('')}</div><div class="card stack"><div class="box"><b>${t.rule}</b></div><h3>Why it works</h3><p>${t.why}</p><h3>Worked example</h3><p>${t.fn(3,l)[0]}</p>${solution(t,3,l)}</div><div class="flex"><small>5 questions · Aim for ${goal(l)}s each</small>${btn('Start timed set','begin()','primary')}</div></div>`)}
function key(a){return [a.id,a.l,a.n].join(':')}
function wrong(h=hist){let m=new Map;for(let a of h)if(a.ok)m.delete(key(a));else m.set(key(a),a);return [...m.values()].reverse()}
function begin(items=null,personal=false){
mode=items?'Retry':personal?'Personalized practice':'Timed practice'
let used=hist.filter(a=>a.id===id&&a.l===level),pool=Array.from({length:14},(_,i)=>({id,l:level,n:i+4}))
if(personal){
let weak=wrong().filter(a=>a.id===id&&a.l===level).slice(0,2)
let slow=used.filter(a=>a.ok&&a.sec>goal(level)).reverse().find(a=>!weak.some(b=>b.n===a.n))
if(slow)weak.push(slow)
pool=[...weak,...pool.filter(a=>!weak.some(b=>b.n===a.n)).sort((a,b)=>used.findLastIndex(x=>x.n===a.n)-used.findLastIndex(x=>x.n===b.n))]
}else pool=pool.slice(used.length%14).concat(pool)
set=items||pool.slice(0,5);results=[];pos=0;question()}
function elapsed(){return Math.max(1,Math.round((Date.now()-start)/1000))}
setInterval(()=>{if(active)$('#timer').textContent=time(Math.floor((Date.now()-start)/1000))},250)
function question(){
let a=set[pos];id=a.id;level=a.l;let [q,v]=topic().fn(a.n,level);v=fmt(v);chosen=null
let step=Math.max(1,Math.round(Math.abs(v)*.1)),opts=new Set([v])
for(let i of [-1,1,2,-2,3,4])if(v+i*step>=0&&opts.size<4)opts.add(fmt(v+i*step))
let arr=[...opts];for(let j=3;j;j--){let k=Math.floor(Math.random()*(j+1));[arr[j],arr[k]]=[arr[k],arr[j]]}
page(`<div class="panel"><div class="flex">${btn('Exit set','home()')}<small>${mode} · ${levels[level]}</small></div><h1>${topic().name}</h1><div class="flex"><b>Question ${pos+1} of ${set.length}</b><span class="row">${icon('clock')}<b id="timer">00:00</b> / ${goal(level)}s</span></div><div class="line"><div style="width:${100*pos/set.length}%"></div></div><div class="card stack"><h2>${q}</h2><small>Round to two decimal places if needed.</small><div class="grid choices">${arr.map((x,i)=>btn('ABCD'[i]+'.　'+x,'selectAnswer(this,'+x+')','outline choice')).join('')}</div><div id="feedback"><button disabled class="primary" onclick="check()">Check answer</button></div></div></div>`);start=Date.now();active=true}
function selectAnswer(el,x){if(!active)return;chosen=x;$('.selected')?.classList.remove('selected');el.classList.add('selected');$('#feedback button').disabled=false}
function check(){if(!active||chosen===null)return;active=false
let a=set[pos],v=fmt(topic().fn(a.n,a.l)[1]),ok=chosen===v,r={id,l:level,n:a.n,ok,sec:elapsed(),answer:chosen,date:Date.now()}
$("#timer").textContent=time(r.sec);results.push(r);hist.push(r);localStorage.aptHistory=JSON.stringify(hist)
document.querySelectorAll('.choice').forEach(b=>b.disabled=true)
$('#feedback').className='stack';$('#feedback').innerHTML=`<div class="box ${ok?'good':'bad'}"><b>${ok?'Correct!':'Incorrect · Correct answer '+v}</b> · Your answer ${chosen} · ${r.sec}s</div>${solution(topic(),a.n,a.l)}${btn(pos+1===set.length?'View results':'Next question','if(++pos===set.length)finish();else question()','primary')}`;$('#feedback').scrollIntoView({block:'nearest'})}
function finish(){
let miss=wrong(results),next=plan(id)
page(`<div class="panel"><h1>Set complete</h1><p>${topic().name} · ${results.length-miss.length} of ${results.length} correct</p>${stats(results)}<div class="card stack"><h2>Next practice · ${levels[next]}</h2><p>Get at least 4 of your last 5 right in an average of ${goal(level)}s or less to advance. Your next set prioritizes missed and slow questions at the recommended level, then adds fresh or least recently seen problems.</p><div class="row">${btn('Generate next set','level='+next+';begin(null,true)','primary')}${miss.length?btn('Retry mistakes','begin(wrong(results))'):''}${btn('Change topic','home()')}</div></div>${records(results)}</div>`)}
function records(h){return h.map(a=>{let t=bank[a.id];return `<details class="card stack"><summary><span class="${a.ok?'good':''}">${t.name} · ${levels[a.l]} · ${a.ok?'Correct':'Incorrect'} · ${a.sec}s</span><br><small>${new Date(a.date).toLocaleString()} · Your answer ${a.answer}</small></summary><b>${t.fn(a.n,a.l)[0]}</b>${solution(t,a.n,a.l)}${btn('Retry question','begin([hist['+hist.indexOf(a)+']])')}</details>`}).join('')}
function historyView(m=false,i=-1){
let h=(m?wrong():hist.slice().reverse()).filter(a=>i<0||a.id===i)
page(`<div class="panel"><div class="flex"><h1>${m?'Mistakes':'My progress'}</h1><select aria-label="Filter topic" onchange="historyView(${m},+this.value)"><option value="-1">All topics</option>${bank.map((t,j)=>`<option value="${j}" ${i===j?'selected':''}>${t.name}</option>`).join('')}</select></div>${m?'<p>Correct a missed question to clear it from this list.</p>':stats(h)+'<small>All attempts, including retries, saved in this browser.</small>'}${h.length?(m&&i>=0?btn('Retry this topic','begin(wrong().filter(a=>a.id==='+i+'))','primary'):'')+records(h):'<div class="card stack"><p>'+(m?'No outstanding mistakes.':'No attempts yet.')+'</p>'+btn('Choose topic','home()','primary')+'</div>'}</div>`,m?2:1)}
home()
