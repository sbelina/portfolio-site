import { seeded } from '../../construction/identity'
import template from './instrument.html?raw'
import styles from './instrument.css?inline'

// One projection per case. Keep the canvases, controls and listeners local even
// when both investigations appear together or a filter remounts a case.
export function mount(host, ai, collection) {
const scope=host.shadowRoot || host.attachShadow({mode:'open'})
scope.innerHTML='<style>'+styles+'</style>'+template
const $=x=>scope.getElementById(x), field=$('field'), c=field.getContext('2d'), TAU=Math.PI*2, {sin,cos,exp,sqrt,pow,PI}=Math
const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x)),mix=(x,y,k)=>x+(y-x)*k, ease=x=>(x=clamp(x),x*x*(3-2*x)), pad=x=>('0'+x).slice(-2)
const families=[
['Find','Find the right source','A search box and a directory look different. Both help someone locate a source, even if neither explains it.','Finder|Directory|Search|Index|Locator'],
['Check','Check a record','Each request asks whether a record meets a condition. Only some would also correct the record.','Validator|Audit|Flag|Matcher|Verifier'],
['Route','Reach the right person','A queue and a referral both move work to someone who can act. A reminder alone could leave ownership unchanged.','Intake|Transfer|Dispatch|Queue|Referral'],
['Explain','Make a rule understandable','Different formats help someone interpret a rule they already have. Finding the document is a separate task.','Glossary|Tutor|Guide|Example|Explainer'],
['Recall','Remember an obligation','Each prompt brings an existing commitment back into view. None has to choose the next owner.','Alert|Calendar|Reminder|Digest|Timer'],
['Draft','Start a document','Each tool helps produce a first version. Checking the finished document would answer a different need.','Outline|Template|Composer|Writer|Sketch'],
['Compare','Choose between options','The common task is evaluating alternatives against one another, even if a report could also explain each option.','Matrix|Contrast|Review|Shortlist'],
['Capture','Keep a usable record','These tools preserve something already said or seen. A transcript and a scan can serve the same purpose.','Scanner|Transcript|Notes|Archive']]
const records=families.flatMap(([,,,items],g)=>items.split('|').map((word,j)=>({g,j,word,count:items.split('|').length})))
const rand=seeded(3817), pts=records.map((e,i)=>({...e,id:(i*17+3)%38,phase:rand()*TAU,tilt:rand(),size:.76+rand()*.38})).sort((a,b)=>a.id-b.id)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
// Capture the scoped palette once, outside the animation loop.
const computed = getComputedStyle(host)
const material = Object.fromEntries([
  'ember','light','silver','violet','blue','core','shade','influence-depth','agreement-depth',
  'influence-edge','agreement-edge','agreement-ring','influence-ring','joint','question',
  ...Array.from({length:8},(_,i)=>'thread-'+i),
  ...Array.from({length:4},(_,i)=>'request-'+i),
].map(key=>[key,computed.getPropertyValue('--discovery-'+key).trim()]))
const inkOf = key => material[key]
const amber=inkOf('ember'),white=inkOf('light'),silver=inkOf('silver'),violet=inkOf('violet'),blue=inkOf('blue')
function stroke(col,a,b=.7){c.globalAlpha=clamp(a);c.lineWidth=b;c.strokeStyle=col;c.stroke()}
function line(x,y,X,Y,col=silver,a=.4,b=.7){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);stroke(col,a,b)}
function dot(x,y,r,col=white,a=1){c.globalAlpha=clamp(a);c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function glow(x,y,r,col,a){if(a<.002)return;let z=c.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,col);z.addColorStop(.32,col+'65');z.addColorStop(1,col+'00');c.globalAlpha=clamp(a);c.fillStyle=z;c.fillRect(x-r,y-r,r*2,r*2)}
function ring(x,y,r,col,a,b=1){c.beginPath();c.arc(x,y,r,0,TAU);stroke(col,a,b)}
function spark(x,y,k=1){glow(x,y,S*.1,amber,.52*k);glow(x,y,18,amber,.9*k);dot(x,y,4.6,amber,k);dot(x,y,2.6,inkOf('core'),k);ring(x,y,10,amber,.85*k,.9)}
function text(str,x,y,color=white,size=13,align='left',alpha=1,style='460',font='Spline Sans Variable'){
 c.save();c.globalCompositeOperation='source-over';c.font=style+' '+size+'px '+font+',sans-serif';c.globalAlpha=clamp(alpha);c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.shadowColor=inkOf('shade');c.shadowBlur=4;c.fillText(str,x,y);c.restore()
}

const root=$('study'), heading=scope.querySelector('.discovery-title')
heading.setAttribute('aria-level',collection?'2':'1')
root.classList.toggle('ai',ai)
const D=()=>c.globalCompositeOperation='lighter'
const Z=ai ? {stage:0,f:0,chosen:-1,contrast:false} : {stage:0,a:1,b:0,last:'',prev:[1,0]}
let w,h,S,ratio,small,anim,view,drag=null
const wordNodes=[],verbs=[],cells=[],pal=Array.from({length:8},(_,i)=>inkOf('thread-'+i))
const roots=()=>pts.filter(e=>e.g===Z.f)
const point=(i,j)=>[mix(.234,.766,i),mix(.693,.307,j)]
function frame(){
 if(ai)return {link:Z.stage>0?1:0,open:Z.stage>=2?1:0,weave:Z.stage>=3?1:0,trace:Z.stage===4?1:0,foil:+Z.contrast}
 return {tilt:+(Z.stage>0),map:+(Z.stage===3),a:Z.a,b:Z.b}
}
function draw(V){
 view=V
 c.setTransform(ratio,0,0,ratio,0,0)
 c.clearRect(0,0,w,h);D()
 if(ai)enterprise(V)
 else trust(V)
 c.globalCompositeOperation='source-over';c.globalAlpha=1
}
function measure(){
 if(!ai)return
 const range=document.createRange()
 for(const btn of wordNodes)if(!btn.hidden){
    range.selectNodeContents(btn)
    btn.labelLength=range.getBoundingClientRect().width
 }
}
function resize(){
 measure()
 const bounds=$('scene').getBoundingClientRect()
 w=bounds.width;h=bounds.height;S=Math.min(w,h);small=w<545;ratio=Math.min(2,devicePixelRatio||1)
 field.width=Math.round(w*ratio);field.height=Math.round(h*ratio)
 settle()
}
function settle(){cancelAnimationFrame(anim);if(w&&c)draw(frame())}
function play(ms=780){
 if(!c||!w)return
 cancelAnimationFrame(anim)
 if(!ms||motion.matches||!view||document.hidden)return settle()
 let start=performance.now(),finish=frame(),init=view
 function tick(now){
   let t=clamp((now-start)/ms),k=ease(t)
   const v={}
   for(const name of Object.keys(finish))v[name]=mix(init[name],finish[name],k)
   draw(v)
   if(t<1)anim=requestAnimationFrame(tick)
 }
 anim=requestAnimationFrame(tick)
}
// Two ruled surfaces share an end-on projection. Only angle and the two responses move them.
function trust({tilt:p,map:q,a,b}){
 const [U,V]=point(a,b),x0=U*w,y0=V*h
 const phi=p*.98,sp=sin(phi),cp=cos(phi)
 const registration=[]
 for(let d=0;d<2;d++){
   const k=d?1:-1,ans=d?b:a,col=d?inkOf('influence-depth'):inkOf('agreement-depth'),ink=d?inkOf('influence-edge'):inkOf('agreement-edge')
   const focus=mix(.33,.67,ans)
   const get=(x,m)=>{
    const z=k*(.13+.036*cos(x*TAU+m*.65)+.078*(.5-ans))+.055*m
    const curve=.167*sin(x*TAU*1.13+.49+m*.37)+.056*sin(x*TAU*1.96+1.84+m*.48)
    const thickness=.139*m*cos(x*TAU+.12)+.028*sin(x*TAU*2+m*2.4)
    const Y=.505+cp*(curve+thickness)+sp*z
    const X=x+.048*sp*z+.035*sp*k*sin(x*PI)
    const t=x-(d?U:V)
    const bend=(.075*sin(t*9+.1)+.07*m+.014*cos(t*18+m))*sin(PI*t*2)
    return [w*mix(X,d?x:U+bend,q),h*mix(Y,d?V+bend:x,q)]
   }
   for(let i=0;i<=18;i++){const [x,y]=get(i/18,0);glow(x,y,S*.188,col,.11)}
   for(let i=0;i<114;i++){
    const m=i/56.5-1
    c.beginPath()
    for(let j=0;j<=153;j++){const [x,y]=get(j/153,m);c.lineTo(x,y)}
    let edge=i===0||i===113||i===56,hot=i%16===0
    stroke(edge?white:hot?ink:col,(edge?.78:hot?.41:.143+.072*cos(9*m))*(.74+.24*p)*(1-.26*q),edge?1:hot?.86:.57)
   }
   for(let i=1;i<39;i++){
     const start=get(i/39,-1),end=get(i/39,1)
     line(...start,...end,silver,.13+.06*sp,.56)
   }
   registration.push(get(mix(focus,d?U:V,q),0))
 }
 const [x,y]=registration[0],[xx,yy]=registration[1]
 if(p>0){
   line(x,y,xx,yy,amber,p*(1-q)*.78,1.18)
   line(x,y,x,h*.235,silver,p*(1-q)*.59,.85)
   line(xx,yy,xx,h*.77,silver,p*(1-q)*.59,.85)
   dot(x,y,3.5,white,p);ring(x,y,8,inkOf('agreement-ring'),p*(1-q),1.3)
   ring(xx,yy,7,inkOf('influence-ring'),p*(1-q),1.3);dot(xx,yy,3.5,white,p)
 }
 if(q>0){
   const L=w*.234,R=w*.766,T=h*.307,B=h*.693
   for(let i=0;i<=8;i++){
     let f=i/8
     line(mix(L,R,f),T,mix(L,R,f),B,silver,(i%8?.21:.76)*q,.7)
     line(L,mix(T,B,f),R,mix(T,B,f),silver,(i%8?.21:.76)*q,.7)
   }
   line(x0,T,x0,B,violet,q,1.63);line(L,y0,R,y0,blue,q,1.63)
   for(let i of [L,R])for(let j of [T,B]){dot(i,j,5,inkOf('joint'),q*.51);ring(i,j,7,white,.78*q)}
   spark(x0,y0,q)
 }
 // Keep optical material behind the two voices, including when magnified.
 c.globalCompositeOperation='destination-in';c.globalAlpha=1
 const f=c.createLinearGradient(0,0,0,h)
 for(const [x,a] of [[0,0],[.11,.09],[.26,1],[.75,1],[.9,.06],[1,0]])f.addColorStop(x,'rgba(0,0,0,'+a+')')
 c.fillStyle=f;c.fillRect(0,0,w,h)
 let edge=c.createLinearGradient(0,0,w,0)
 for(let x of [0,.06,.96,1])edge.addColorStop(x,x===0||x===1?'transparent':'black')
 c.fillStyle=edge;c.fillRect(0,0,w,h)
}
function answer(d,x){return d?(x?'It shapes my trust.':'It barely affects my trust.'):(x?'I agree.':'I disagree.')}
function setText(node,str){if(node.textContent!==str)node.textContent=str}
function displayTrust(){
 const {stage:n,a,b}=Z
 $('voices').hidden=false;$('streams').hidden=true
 $('agreement').disabled=n===0
 $('influence').hidden=n===0
 $('matrix').hidden=n!==3
 for(let d=0;d<2;d++){
   let btn=$(d?'influence':'agreement')
   let m=d?b:a
   setText(btn.firstElementChild,n===0?'One answer':d?'Reported influence on trust':'Agreement')
   setText(btn.lastElementChild,answer(d,m))
   btn.title=n?'Change '+(d?'reported influence':'agreement'):''
   if(n)btn.setAttribute('aria-description','Change this answer. Keep the other fixed.')
   else btn.removeAttribute('aria-description')
 }
 cells.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(+btn.dataset.a===a&&+btn.dataset.b===b)))
 let diff=!Z.last?'Hold one answer steady. Try changing the other.':Z.last==='a'?'My agreement changed. Its influence stayed the same.':'I held my view steady and changed how much it mattered.'
 setText($('prompt'),['How much does that belief influence your trust?', 'Try changing one answer. Can the other stay the same?',diff,'Across for agreement, up for greater influence. Try any pairing.'][n])
 setText($('next'),['Ask the second question','Change reported influence','Map both answers','Begin again'][n])
 $('alternate').hidden=n===0||n===3
 setText($('alternate'),n===2?'Change the other answer':'Change agreement instead')
 setText($('status'),(n?answer(0,a)+' '+answer(1,b)+' ':'')+$('prompt').textContent)
}
function changeAnswer(d){
 let key=d?'b':'a'
 Z[key]=1-Z[key];Z.last=key;Z.stage=Math.max(2,Z.stage)
 refresh(455)
}
function makeMap(){
 for(let y of [1,0])for(let x of [0,1]){
  const btn=document.createElement('button'),loc=point(x,y)
  btn.innerHTML='<span>'+(x?'Agree':'Disagree')+' · '+(y?'Strong':'Little')+'</span>'
  btn.dataset.a=x;btn.dataset.b=y
  btn.style.left=loc[0]*100+'%';btn.style.top=loc[1]*100+'%'
  btn.onclick=()=>{Z.a=x;Z.b=y;Z.last='';refresh(400)}
  cells.push(btn);$('matrix').append(btn)
 }
}
function puff(x,y,size,k,time,active){
 const angle=k.phase+time*.21,depth=.3+.51*k.tilt,tone=k.tone
 const a=active?1:.085
 glow(x,y,size*2.9,tone,.3*a)
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size)
 const L=5+Math.floor(k.tilt*4)
 for(let i=0;i<16;i++){
  const f=i/15
  c.beginPath()
  for(let j=0;j<=42;j++){
    const u=j/42*TAU,z=1+.16*sin(3*u+f*4+k.phase)+.052*sin(u*L+k.phase)
    let e=u+f*1.5
    c.lineTo(cos(e)*z*(.65+.42*f),sin(e)*z*(depth+.22*f)+.53*cos(2*u+f*4))
  }
  stroke(i%7?tone:white,(i%7?.31:.57)*a,.64/size)
 }
 c.restore()
 dot(x,y,1.55,white,a)
}

// Each entry elaborates one illustrative tool name. These are not project records.
const requests=[
 ['Locate the current policy.','Look up the person responsible for a decision.','Retrieve a document from a phrase.','Jump straight to the right section.','Find my nearest service desk.'],
 ['Check that all fields are complete.','Check a set of expenses against a rule.','Flag a missing document before I send a file.','Confirm that two records refer to the same account.','Make sure the signature is valid.'],
 ['Send a new request to the right department.','Move this case to a specialist.','Assign a technician to a service call.','Put incoming work in front of the next available team.','Connect a customer to the right adviser.'],
 ['Explain an unfamiliar policy term.','Walk me through an eligibility rule.','Explain the exceptions in plain language.','Show me how the rule applies to a specific case.','Explain why a requirement applies.'],
 ['Tell me before a deadline passes.','Keep track of a scheduled review.','Bring an unfinished follow-up back to my attention.','Collect my outstanding commitments each morning.','Signal when it is time to check again.'],
 ['Give me a starting structure for my report.','Lay out the first version of a letter.','Start a response to this inquiry.','Turn my notes into a first draft.','Rough out a project brief.'],
 ['Weigh several options against one set of criteria.','Find the differences between two offers.','Evaluate the alternatives side by side.','Narrow these candidates down to a few options.'],
 ['Save a readable copy of a form.','Preserve the words of a meeting.','Record the decisions from a call.','Keep a copy of the final correspondence.']
]
const contrasts=[
 ['Glossary','An index and a glossary can both list terms. One points to a source. The other explains a meaning.'],
 ['Search','Searching can find the file. Checking it asks whether something is missing.'],
 ['Reminder','A reminder brings a task back to mind. A referral changes who can act on it.'],
 ['Index','An index can locate a rule without telling anyone what it means.'],
 ['Queue','A queue can assign ownership. A reminder can leave the task with its current owner.'],
 ['Transcript','A transcript preserves what was said. A draft proposes what to say next.'],
 ['Audit','An audit can check a single record. Comparison needs at least two alternatives.'],
 ['Writer','A transcript preserves the conversation. A writing tool may create something new from it.']
]
const purpose=['locate a source','check a record','route the work','explain a rule','remember a task','begin a draft','compare options','keep a record']
const phrase=e=>requests[e.g][e.j]
const band=k=>.11+.1114*k
const offset=(e,list)=>.49+(list.findIndex(j=>j.id===e.id)-(list.length-1)/2)*.163
function origin(e){
 const col=e.id%4,row=Math.floor(e.id/4)
 return [.048+col*.242+(row===9?.228:0)+.011*sin(row*1.42),.079+row*.092+.018*sin(col*1.7+row*.7)]
}
function slot(btn,x,y,width){
 btn.style.left=(100*x)+'%';btn.style.top=(100*y)+'%'
 if(width)btn.style.width=width
}
const member=e=>e.g===Z.f
function strand(x,y,X,Y,k,tone,tilt,power,thread){
 const slices=9
 for(let j=0;j<slices;j++){
  const d=j/(slices-1)-.5
  c.beginPath()
  for(let i=0;i<=68;i++){
   const t=i/68,envelope=sin(PI*t),sig=ease((t-.065)/.87)
   const curve=sin(5.9*t+k.phase)*(.055+.064*k.tilt)*tilt
   const twist=.027*d*sin(t*8+k.tilt*4)
   const offset=S*envelope*(curve+twist)
   c.lineTo(mix(x,X,t),mix(y,Y,sig)+offset)
  }
  stroke(j===4?white:tone,(j===4?.56:.28)*power*(thread?1:.67),j===4?1:.67)
 }
}
function enterprise(v){
 const {link:L,open:O,weave:W,trace:F,foil:K}=v,f=Z.f
 const list=roots(),other=pts.find(e=>e.word===contrasts[f][0])
 const bundle=O*(1-W)+F
 // The field only rearranges the grouping chosen for inspection.
 const sorted=pts.slice().sort((a,b)=>Number(member(a))-Number(member(b)))
 for(const e of sorted){
  const selected=member(e),focused=Z.chosen===e.id
  let [x0,y0]=origin(e),[x,y]=[x0,y0]
  const y1=selected?offset(e,list):y
  const pick=selected?1:0
  const fade=1-L*(1-pick)
  const hue=pal[e.g],originTone=inkOf('request-'+(e.id%4))
  let left=mix(x,.082+.035*sin(e.id),L*pick),top=mix(y,y1,L*pick)
  left=mix(left,.48+e.tilt*.46,O*(1-pick))
  left=mix(left,.082,W);top=mix(top,.079+.84*e.id/37,W)
  if(selected){left=mix(left,.066,F);top=mix(top,y1,F)}
  if(e===other){left=mix(left,.066,K);top=mix(top,.92,K)}
  const sourceX=mix(left,.066,bundle*pick)
  const isolated=(1-pick)*K*Number(e.id===other.id)
  const weaveAlpha=W*(1-F*(1-pick)*.93)
  const intensity=clamp(mix(.13+.87*fade,weaveAlpha,W)+isolated)
  const tone=selected&&L>.2||W>.5?hue:originTone
  const r=Math.max(1.45,S*mix(.026,.005,W)*e.size)
  const scale=mix(r,.022*S,bundle*pick)
  const sx=sourceX*w,sy=top*h
  if(scale>4){
   puff(sx,sy,scale,{...e,tone:isolated?amber:tone},0,intensity>.26)
  }else{
   glow(sx,sy,scale*4,tone,.27*intensity);dot(sx,sy,scale,tone,intensity)
  }
  const node=wordNodes[e.id]
  if(!node.hidden){
   const xText=sourceX+mix(.035,.042,bundle)
   slot(node,xText,top)
  }
  if(W>0||selected&&L>0){
    const weight=selected&&Z.chosen>=0&&O>.97&&!focused?.37:1
    const outY=mix(.485,band(e.g),W),outX=mix(.709,.667,W)
    const yEnd=outY+(.0095*(e.j-(e.count-1)/2))*W
    const from=mix(sx,.409*w,bundle*pick)
    let start=mix(from,.428*w,L*(1-O)*pick)
    const amount=selected?L:weaveAlpha
    if(selected && L>.97 && (!node.hidden) && (W<.06||F>.97)){
      const u=sourceX*w+node.labelLength+.056*w
      if(u<start-3)line(u,sy,start,sy,silver,.57*weight,.8)
    }
    strand(start,sy,outX*w,yEnd*h,e,tone,mix(.37,1,W),weight*amount,W>.5)
    dot(start,sy,2.12,tone,weight*amount)
    dot(outX*w,yEnd*h,1.7,white,weight*amount)
    if(focused&&selected){ring(sx,sy,scale+4,amber,.97);glow(start,sy,S*.079,amber,.32)}
  }
 }
 if(L>0&&W<1){
   const a=L*(1-W)
   const cx=w*.709,cy=h*.485
   glow(cx,cy,S*.21,pal[f],.24*a)
   for(let j=0;j<29;j++){
    c.beginPath();c.ellipse(cx,cy,S*(.12+.0009*j),S*(.038+.0013*j),-1.07+j*.039,0,TAU)
    stroke(pal[f],.27*a,.71)
   }
   spark(cx,cy,a)
   if(K>0){
    c.beginPath();c.moveTo(.41*w,.92*h);c.quadraticCurveTo(.57*w,.92*h,.638*w,.793*h);c.setLineDash([4,5]);stroke(amber,K,.98);c.setLineDash([])
    ring(.638*w,.793*h,4,amber,K)
    text(families[other.g][0]+'?',w*.68,h*.80,inkOf('question'),small?16:27,'left',K,'italic 470','Montserrat Variable')
   }
 }
 for(let i=0;i<8;i++)if(W>.05){
  const strength=(Z.stage===4&&i!==f?.09:1)*W
  glow(w*.656,h*band(i),S*.082,pal[i],strength*.24)
  if(Z.stage===4&&i===f)spark(w*.667,h*band(i),W)
 }
}
function chooseProposal(e){
 if(Z.stage===0||Z.stage===1){
   Z.f=e.g;Z.chosen=e.id;Z.stage=1
 }else if(Z.stage===2&&e.g!==Z.f){
   Z.contrast=!Z.contrast;Z.chosen=-1;$('alternate').focus({preventScroll:true})
 }else {
   Z.chosen=Z.chosen===e.id?-1:e.id
   Z.contrast=false
 }
 refresh(660)
}
function trace(i){
 Z.f=i;Z.chosen=-1;Z.stage=4;Z.contrast=false
 refresh(760)
}
function makeStreams(){
 for(const e of pts){
  const btn=document.createElement('button')
  btn.onclick=()=>chooseProposal(e)
  btn.id='p'+pad(e.id+1)
  wordNodes.push(btn);$('words').append(btn)
 }
 for(let i=0;i<8;i++){
  const btn=document.createElement('button')
  btn.textContent=families[i][0];btn.id='v'+i;btn.onclick=()=>trace(i)
  verbs.push(btn);$('verbs').append(btn)
 }
}
function displayEnterprise(){
 $('streams').hidden=false;$('voices').hidden=true
 const {stage:n,f,contrast,chosen}=Z,focus=pts[chosen],family=families[f],list=roots()
 const foil=contrasts[f]
 for(const e of pts){
  const btn=wordNodes[e.id]
  const visible=n===0||([1,2,4].includes(n)&&member(e))||(n===2&&contrast&&e.word===foil[0])
  btn.hidden=!visible
  if(!visible)continue
  const key=(n>=2?'<span>'+pad(e.id+1)+'</span> ':'')+e.word
  if(btn.innerHTML!==key)btn.innerHTML=key
  btn.title=phrase(e)
  btn.setAttribute('aria-description',phrase(e))
  if(n>0)btn.setAttribute('aria-pressed',String(e.id===chosen))
  else btn.removeAttribute('aria-pressed')
 }
 verbs.forEach((btn,i)=>{
   btn.hidden=n===0||(n<=2&&i!==f)
   btn.disabled=n<3
   if(n===1)btn.textContent='?'
   else btn.textContent=families[i][0]
   if(n>=3){slot(btn,.703,band(i));btn.setAttribute('aria-description','Follow requests to '+purpose[i]+'.')}
   else{slot(btn,.743,.485);btn.removeAttribute('aria-description')}
   if(n>=3)btn.setAttribute('aria-pressed',String(n===4&&f===i));else btn.removeAttribute('aria-pressed')
 })
 const prompt=[
  'Choose a request. Which others might serve the same purpose?',
  (focus?'“'+phrase(focus)+'” ':'')+'What do these requests share?',
  contrast?foil[1]:focus?'“'+phrase(focus)+'” '+family[1]+'.':family[2],
  'Follow a challenge back to the requests behind it.',
  focus?'“'+phrase(focus)+'” '+family[1]+'.':family[2]
 ][n]
 setText($('prompt'),prompt)
 setText($('next'),['Start with Directory','Consider the common task','See the synthesis','Trace “'+family[0]+'”','See all eight'][n])
 $('alternate').hidden=n!==2&&n!==4
 setText($('alternate'),n===4?'Compare another request':contrast?'Set the example aside':'Would “'+foil[0]+'” fit here?')
 setText($('status'),(n===3?'Eight illustrative challenges. ':n===0?'38 illustrative requests. ':(n>1?family[0]+'. ':'')+list.map(e=>e.word).join(', ')+'. ')+prompt)
}

function refresh(ms=780){
 const n=Z.stage
 root.dataset.state=n
 const title=ai?(n>=3?'Eight <em>shared challenges.</em>':'38 proposals.<em>What connects them?</em>'):'Agreement<em><b>≠</b>Trust.</em>'
 if(heading.innerHTML!==title)heading.innerHTML=title
 if(!ai)heading.setAttribute('aria-label','Agreement is not trust.')
 else heading.removeAttribute('aria-label')
 $('back').style.visibility=n?'visible':'hidden'
 $('back').disabled=!n
 if(ai){displayEnterprise();measure()}
 else displayTrust()
 play(ms)
}
function previous(){
 const n=Z.stage
 if(!n)return
 if(ai){
  if(Z.contrast){Z.contrast=false;Z.chosen=-1}
  else{Z.stage--;Z.chosen=-1}
 }else{
  if(n===2){Z.a=Z.prev[0];Z.b=Z.prev[1]}
  Z.stage--
 }
 refresh()
 if(Z.stage===0)$('next').focus({preventScroll:true})
}
function forward(){
 const n=Z.stage
 if(ai){
  Z.contrast=false;Z.chosen=-1
  if(n===0){chooseProposal(pts.find(e=>e.word==='Directory'));return}
  Z.stage=n===4?3:n+1
 }else{
   if(n===1){changeAnswer(1);return}
   if(n===3)Object.assign(Z,{stage:0,a:1,b:0,last:'',prev:[1,0]})
   else {if(!n)Z.prev=[Z.a,Z.b];Z.stage++}
 }
 refresh()
}
function alt(){
 if(ai){
  if(Z.stage===2){Z.chosen=-1;Z.contrast=!Z.contrast}
  else{let list=roots();Z.chosen=list[(list.findIndex(e=>e.id===Z.chosen)+1)%list.length].id}
  refresh(480)
 }else changeAnswer(Z.stage===1?0:Number(Z.last==='a'))
}
function describe(){
 $('story').setAttribute('aria-label', (ai?'Enterprise AI':'Customer Trust')+' · Professional contribution')
 $('topic').textContent=ai?'Enterprise AI · Opportunity synthesis':'Customer trust · Survey design'
 $('intro').textContent=ai?'I read every proposal against the others and checked the AI-assisted groupings myself.':'In the survey I proposed and co-designed, I made sure agreement and trust influence were asked separately.'
 $('note').textContent=ai?'Illustrative requests and groupings':'Illustration · “This company keeps its promises.”'
 $('part').textContent=ai?'I led the synthesis, tested the groupings with the sprint facilitator and walked them through with innovation leadership. Teams chose among eight shared challenge areas.':'I set the interview sequence and co-built a perception-mapping framework with two marketing and analytics leads. A year later, the survey readout was still cited in strategy briefs.'
 $('basis').textContent=ai?'I checked the AI-assisted groupings against the original proposals. The innovation team owned the program and its design. I led two ideas with one combined team.':'The research partner conducted and synthesized the interviews and fielded the survey, which received 800+ responses. Marketing and analytics leads owned the decisions that followed.'
 $('boundary').textContent=ai?'The 38 proposals and eight challenge areas are documented in my project records. The names, connections and requests here are invented. The counts do not measure implementation or business impact.':'The answers here are imagined. The study measured self-reports. It establishes no causal effect or change in trust. The full framework was not implemented. Detractors were not sampled.'
 $('reading').innerHTML=ai?'<strong>From requests to shared tasks</strong><div><p>Each request proposes a tool. The grouping depends on what a person needs to accomplish. These names, groups and requests are invented.</p><ol>'+families.map(([verb,job,reason],i)=>'<li><strong>'+job+'.</strong> '+reason+' '+contrasts[i][1]+'<ul>'+pts.filter(e=>e.g===i).map(e=>'<li>'+pad(e.id+1)+' · '+e.word+' — '+phrase(e)+'</li>').join('')+'</ul></li>').join('')+'</ol></div>':'<strong>Two questions about one belief</strong><div><p>Imagine the statement “This company keeps its promises.” Do you agree? How much does that belief influence your trust? Knowing the first answer leaves the second open.</p><ul>'+[1,0].flatMap(a=>[0,1].map(b=>'<li>'+answer(0,a)+' '+answer(1,b)+'</li>')).join('')+'</ul><p>These invented pairings are possibilities. Going across the map changes agreement alone. Going upward changes reported influence alone. None of the positions represents a count.</p></div>'
 for(let b of [$('proof'),$('read')]){
   b.setAttribute('aria-expanded','false');$(b.getAttribute('aria-controls')).hidden=true
 }
}
function local(btn,run){
 const y=btn.getBoundingClientRect().top,here=scrollY
 run()
 if(!btn.getClientRects().length)return
 let diff=btn.getBoundingClientRect().top-y
 if(here>0&&y>=0&&Math.abs(diff)>1)scrollBy(0,diff)
}
makeMap();makeStreams()
for(let [id,fn] of Object.entries({next:forward,back:previous,alternate:alt,agreement:()=>changeAnswer(0),influence:()=>changeAnswer(1)})){
 const btn=$(id)
 btn.onclick=()=>local(btn,fn)
}
for(const id of ['proof','read'])$(id).onclick=()=>{
 const btn=$(id),el=$(btn.getAttribute('aria-controls'))
 el.hidden=!el.hidden;btn.setAttribute('aria-expanded',String(!el.hidden))
}
field.onpointerdown=e=>{
 if(ai||Z.stage>1||motion.matches)return
 drag={x:e.clientX,y:e.clientY,stage:Z.stage}
 field.setPointerCapture(e.pointerId)
}
field.onpointermove=e=>{
 if(!drag)return
 cancelAnimationFrame(anim)
 const d=clamp((e.clientX-drag.x)/w*2.6,-1,1)
 draw({...frame(),tilt:clamp(drag.stage+d)})
}
field.onpointerup=e=>{
 if(!drag)return
 const dx=e.clientX-drag.x
 drag=null
 if(Math.abs(dx)<10){if(!Z.stage)forward();else play(200);return}
 if(dx>25&&!Z.stage)forward()
 else if(dx<-25&&Z.stage)previous()
 else play(250)
}
field.onpointercancel=()=>{drag=null;settle()}
scope.querySelector('.skip').onclick=e=>{e.preventDefault();$('next').focus()}
describe()
refresh(0)
if(!c) {
 $('scene').hidden=$('action').hidden=$('read').hidden=scope.querySelector('.skip').hidden=true
 $('reading').hidden=false
 root.style.display='block'
 return ()=>scope.replaceChildren()
}
motion.addEventListener('change',settle)
resize()
const observer=new ResizeObserver(resize)
observer.observe($('scene'))
document.fonts.ready.then(()=>{if(root.isConnected)resize()})
return ()=>{
 observer.disconnect()
 motion.removeEventListener('change',settle)
 cancelAnimationFrame(anim)
 scope.replaceChildren()
}
}
