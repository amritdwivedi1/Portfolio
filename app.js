const $=s=>document.querySelector(s), hero=$('.hero'), title=$('h1'), photo=$('.photo'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function fit(){
 title.style.fontSize='10vw'
 title.style.fontSize=90*innerWidth*.1/title.offsetWidth+'vw'
 move()
}
let mouse=0
function move(){
 if(reduced)return
 const t=Math.min(1,Math.max(0,scrollY/hero.offsetHeight/.85))
 title.style.transform='translate('+(-mouse*12)+'px,'+(-140*t)+'%) scale('+(1+t*.22)+')'
 photo.style.transform='translate('+mouse*9+'px,'+t*30+'%) scale('+(1+t*.45)+')'
 hero.style.transform='perspective(1500px) rotateX('+t*12+'deg) scale('+(1-.14*t)+')'
 hero.style.borderRadius=t*65+'px'
 hero.style.opacity=1-t*.75
}
document.fonts.ready.then(fit);onresize=fit;onscroll=move
onpointermove=e=>{if(e.pointerType==='mouse'){mouse=e.clientX/innerWidth-.5;move()}}
function link(url,label){return url?'<a href="'+url+'">'+label+' ↗</a>':'<div>'+label+' · Coming soon</div>'}
projects.forEach((p,i)=>{
 const card=document.createElement('article')
 card.innerHTML='<canvas aria-hidden="true" width="800" height="410"></canvas><small>0'+(i+1)+' / '+p.category+'</small><h3>'+p.name+'</h3><p>'+p.description+'</p><button class="view" aria-haspopup="dialog" aria-label="View '+p.name+'">View project ↗</button>'
 card.onclick=()=>showProject(i)
 $('#grid').append(card)
 const c=card.querySelector('canvas'),g=c.getContext('2d')
 let visible=false
 function draw(time){
 const a=time*.00035+i, {sin,cos,PI}=Math
 g.fillStyle=['#ff6136','#b6caff','#c3e8ac','#e3b4f5'][i];g.fillRect(0,0,800,410)
 g.strokeStyle='#181816';g.lineWidth=2
 for(let n=0;n<76;n++){
 const u=n*PI/38;g.beginPath()
 for(let j=0;j<=90;j++){
 const v=j*PI/45, r=118+48*cos(v+u*2),x=r*cos(u),y=r*sin(u),z=48*sin(v+u*2)+[68*sin(2*u+a),15,64*cos(3*u+a),44*sin(u*4+a)][i]
 const X=x*cos(a)-y*sin(a),Y=x*sin(a)+y*cos(a),Z=Y*.65+z*.76,k=650/(650-Z)
 g.lineTo(400+X*k*1.35,205+(Y*.76-z*.65)*k)
 }
 g.stroke()
 }
 if(visible&&!reduced)requestAnimationFrame(draw)
 }
 draw(0)
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!visible&&!reduced)requestAnimationFrame(draw);visible=e.isIntersecting}).observe(c)
})

const detail=$('#detail'),chat=$('#chat'),ask=$('#ask'),input=$('#question input'),log=$('#messages')
function showProject(i){
 const p=projects[i], c=cases[i]
 const list=items=>items.map(item=>'<li>'+item+'</li>').join('')
 $('#story').innerHTML=`
  <small>0${i+1} / ${p.category}</small>
  <h2 id="projectTitle">${p.name}</h2><p>${c.overview}</p>
  <div class="links">${link(p.github,'GitHub')}${p.demo?link(p.demo,'Live demo'):''}${i===3?link('https://doi.org/10.5281/ZENODO.21234236','Research paper'):''}</div>
  <h3>How to use it</h3><ol>${list(c.steps)}</ol>
  <section class="sample"><small>Example scenario</small><h4>${c.example[0]}</h4><p>${c.example[1]}</p></section>
  <h3>Key features</h3><ul>${list(c.features)}</ul>
  <h3>How it works</h3>${c.concepts.map(item=>'<p>'+item+'</p>').join('')}
  <h3>APIs & integrations</h3><p>${c.api}</p>
  <small>Tech stack</small><p class="stack">${c.stack}</p>`
 detail.showModal()
 detail.scrollTop=0
}
detail.onclick=e=>{if(e.target===detail&& !detail.matches(':hover'))detail.close()}
function toggleChat(){
 chat.hidden=!chat.hidden
 ask.setAttribute('aria-expanded',String(!chat.hidden))
 if(chat.hidden)ask.focus({preventScroll:true})
 else input.focus({preventScroll:true})
}
ask.onclick=$('#chat header button').onclick=toggleChat
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!chat.hidden&&!detail.open)toggleChat()})
const email='amritdwivedi001@gmail.com'
let last=-1
function reply(q){
 const hi=/[ऀ-ॿ]|\b(kya|kaise|hai|batao|kaha|kaun|karta|ke|ki|ka)\b/i.test(q)
 const hit=[/agent|debat|डिबेट|एजेंट/,/hire\s*sync|matchcv|résumé match|job match|हायर/,/anony|feedback|grievance|फीडबैक/,/sentinel|women|safety|सेफ्टी/].findIndex(r=>r.test(q))
 if(hit>=0)last=hit
 if(last>=0){
  const c=cases[last]
  if(/api|integration|एपीआई/.test(q))return [c.api,last]
  if(/features|फीचर/.test(q))return [c.features.join(' '),last]
  if(/example|उदाहरण/.test(q))return [c.example.join(' '),last]
  if(/concept|algorithm|how .*work|कैसे काम/.test(q))return [c.concepts.join(' '),last]
 }
 if(hit<0&&/phone|mobile number|address|नंबर|private|salary|age\b|birthday|उम्र/.test(q))return ['That detail isn’t public. You can reach Amrit at '+email]
 if(/cgpa|grades|marks|percentage|school|12th|10th|अंक/.test(q))return [profile.education]
 if(/certif|training|tutedude|corizo|ट्रेनिंग/.test(q))return [profile.training]
 if(/why.*hire|recruit|suitable|strength|क्यों चुन/.test(q))return ['Amrit has built a Flask recruitment platform, a privacy-focused feedback portal and a mobile safety app. These projects show his experience with backend development, identity protection and mobile interfaces.',1,2,3]
 if(/where.*stud|college|university|padh|padhta|पढ़|पढ़/.test(q))return [hi?'अमृत SGT University में साइबर सिक्योरिटी में MCA कर रहे हैं। BCA में उनका CGPA 8.4 था।':profile.education]
 if(/research|paper|doi|publication/.test(q))return [profile.research,3]
 if(hit<0&&/privacy|anonymous|student feedback/.test(q))return [projects[2].description,2]
 if(hit<0&&/flask|recruitment|postgres|job portal|resume match/.test(q))return [projects[1].description,1]
 if(last>=0&&/stack|built with|technolog|language|tools|framework|tech |टेक|इस्तेमाल/.test(q))return [projects[last].name+' — '+stories[last][3],last]
 if(last>=0&&/how|features|kaise|कैसे|detail|more|aur bata|isme|usme|इसमें|उसमें/.test(q))return [stories[last].slice(1,3).join(' '),last]
 if(hit<0&&/contact|email|e-mail|connect|sampark|संपर्क/.test(q))return [profile.email]
 if(hit<0&&/banaya|banaye|kaam|portfolio|बनाए/.test(q))return ['Amrit’s four featured projects',0,1,2,3]
 if(hit<0&&/project|work samples|काम दिख|प्रोजेक्ट/.test(q)){
 last=-1
 return [hi?'किस प्रोजेक्ट के बारे में जानना चाहेंगे?':'Which project would you like to explore?',...projects.map((_,i)=>i)]
 }
 if(last>=0&&(hit>=0||/its |this |iska|उस|इस|demo|repo|stack|github|features|link/.test(q))){
 const p=projects[last]
 const desc=hi?['AI एजेंट एक विषय पर अलग-अलग तर्क और जवाब पेश करते हैं।','यह रेज़्यूमे से प्रोफ़ाइल बनाकर बताता है कि कौन सी जॉब क्यों मैच करती है।','छात्र पहचान बताए बिना शिकायत कर सकते हैं और दूसरे छात्र वोट दे सकते हैं।','इस मोबाइल ऐप में SOS, वॉइस कमांड और लाइव लोकेशन शेयरिंग है।'][last]:p.description
 return [p.name+' — '+desc+' '+stories[last][3]+(/demo|github|repo|link/.test(q)?' • GitHub: '+(p.github?'available':'pending')+' · Demo: '+(p.demo?'available':'pending'):''),last]
 }
 last=-1
 if(/linkedin|instagram|insta|github|social/.test(q))return [Array.from(document.querySelectorAll('.social a'),a=>a.href).join('\n')]
 if(/contact|mail|reach|hire|connect|available|internship|resume|cv\b|संपर्क|ईमेल/.test(q))return [(hi?'अमृत से सीधे संपर्क करें — ':'For opportunities or a current résumé, email Amrit at ')+email]
 if(/skill|stack|python|language|tech|tools|framework|स्किल/.test(q))return [(hi?'अमृत की स्किल्स — ':'Amrit works with ')+Array.from(document.querySelectorAll('#skills p'),p=>p.textContent).join(' • ')]
 if(/study|college|educat|degree|cgpa|university|mca|bca|पढ़|कॉलेज|पढ़/.test(q))return [hi?'अमृत SGT University में साइबर सिक्योरिटी में MCA कर रहे हैं। GGSIPU से BCA में उनका CGPA 8.4 था।':'Amrit is pursuing an MCA in Cyber Security at SGT University after a BCA at GGSIPU with an 8.4 CGPA.']
 if(/paper|research|publish|रिसर्च/.test(q))return ['Amrit co-authored a paper on HerSentinel, a mobile safety companion. Open the project to read it.',3]
 if(/where|based|location|delhi|कहाँ|कहां|kaha/.test(q))return ['New Delhi, India.']
 if(/about|who|amrit|introduc|kaun|अमृत|कौन|^hi\b|hello|hey/.test(q))return [hi?'अमृत द्विवेदी नई दिल्ली के AI और फुल स्टैक डेवलपर हैं। वे साइबर सिक्योरिटी में MCA कर रहे हैं।':'Amrit Dwivedi is an AI and full stack developer in New Delhi studying cyber security. He builds web apps and AI tools with a focus on privacy.']
 return [(hi?'यह जानकारी पोर्टफोलियो में नहीं है। अमृत से पूछें — ':'I couldn’t match that to a portfolio topic. Try “Where does Amrit study?” or email ')+email]
}
const turns=[]
let busy=false
async function send(q){
 q=q.trim()
 if(!q||busy)return
 busy=true
 const mine=document.createElement('p'),answer=document.createElement('p')
 mine.className='mine';mine.textContent=q;answer.textContent='Thinking…'
 log.append(mine,answer);input.value='';log.scrollTop=log.scrollHeight
 const buttons=document.querySelectorAll('#quick button,#question button')
 buttons.forEach(b=>b.disabled=true)
 const [local,...ids]=reply(q.toLowerCase())
 const question={role:'user',content:q}
 let text=local,ai=false
 try{
  if(location.protocol.startsWith('http')){
   const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:[...turns.slice(-8),question]}),signal:AbortSignal.timeout(19000)})
   if(response.ok){
    const data=await response.json()
    if(typeof data.answer==='string'&&data.answer.trim()){text=data.answer;ai=true}
   }
  }
 }catch{}finally{
  $('#mode').textContent=ai?'AI · Based on Amrit’s public portfolio':'Local Q&A · Based on Amrit’s public portfolio'
  answer.textContent=text
  turns.push(question,{role:'assistant',content:text.slice(0,1000)})
  if(turns.length>8)turns.splice(0,2)
  const related=ai?projects.flatMap((p,i)=>text.toLowerCase().includes(p.name.toLowerCase())?[i]:[]):ids
  related.forEach(i=>{
   const b=document.createElement('button')
   b.textContent=projects[i].name+' ↗';b.onclick=()=>{last=i;showProject(i)}
   answer.append(b)
  })
  log.scrollTop=log.scrollHeight
  buttons.forEach(b=>b.disabled=false);busy=false
 }
}
$('#question').onsubmit=e=>{e.preventDefault();send(input.value)}
$('#quick').onclick=e=>{if(e.target.matches('button'))send(e.target.textContent)}
