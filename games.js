const main=document.querySelector('main'), sound=document.querySelector('#sound')
const use=(id,x,y,s=1,r=0,color='')=>`<use href="#${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" color="${color}"/>`
const shapes=[
'<circle r="44" fill="#ff796e"/>',
'<rect x="-41" y="-41" width="82" height="82" rx="14" fill="#45b4fa"/>',
'<path d="M-46 25L-10 -40Q0 -57 10 -40L46 25Q54 41 36 41H-36Q-54 41 -46 25" fill="#ffca37"/>'
]
const shape=(i,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${shapes[i]}${use('face',0,i===2?10:1,.85)}</g>`
const art=[
use('bubble',69,138,.62,0,'#ffb0ca')+use('bubble',239,64,.55,0,'#af9aff')+use('bubble',148,97,1.12,0,'#57d6ff')+use('face',148,97,1.18)+use('bubble',222,163,.29,0,'#65e6da')+use('bubble',57,45,.22,0,'#fff'),
`<g transform="translate(104 99) rotate(-14)"><rect x="-59" y="-72" width="118" height="150" rx="19" fill="#9875db"/><rect x="-59" y="-75" width="118" height="148" rx="19" fill="white"/><rect x="-52" y="-68" width="104" height="134" rx="14" fill="#ab87f5"/><text text-anchor="middle" y="33" fill="white" style="font:96px baloo-2">?</text></g>
<g transform="translate(192 109) rotate(12)"><rect x="-59" y="-70" width="118" height="150" rx="19" fill="#bda5e5"/><rect x="-59" y="-75" width="118" height="150" rx="19" fill="white"/><rect x="-52" y="-68" width="104" height="136" rx="14" fill="#ffe5c0"/>${use('fox',0,2)}</g>`,
shape(2,151,66,1.12,5)+shape(0,98,142,1.04,-10)+shape(1,201,142,1.07,10)
]
const games=[
['Bublinky','Motorika','#159de1','#087dc2','#c9f0ff'],
['Pexeso','Paměť','#9060e6','#7340c5','#ebdfff'],
['Co dál?','Logika','#ef8130','#d46020','#ffe8c5']
]
const theme=i=>`--c:${games[i][2]};--dark:${games[i][3]};--bg:${games[i][4]}`
let score=0, mute=false, audio, timer, game, progress
try{score=Number(localStorage.hravik)||0;mute=localStorage.quiet==='true'}catch{}
function update(){
 document.querySelector('#score span').textContent=score
 sound.ariaLabel=mute?'Zapnout zvuk':'Vypnout zvuk'
 sound.innerHTML=`<svg width="26" height="26" viewBox="0 0 26 26" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"><path fill="currentColor" stroke-linejoin="round" d="M3 10H7L13 5V21L7 16H3Z"/><path d="${mute?'M18 10L24 16M24 10L18 16':'M17 9Q21 13 17 17M21 5Q28 13 21 21'}"/></svg>`
 try{localStorage.hravik=score;localStorage.quiet=mute}catch{}
}
function tone(hz=560){
 if(mute||!window.AudioContext)return
 audio??=new AudioContext()
 audio.resume()
 const o=audio.createOscillator(),v=audio.createGain()
 o.frequency.value=hz
 v.gain.value=.12
 v.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.3)
 o.connect(v).connect(audio.destination)
 o.start();o.stop(audio.currentTime+.31)
}
sound.onclick=()=>{mute=!mute;update()
 if(mute)pronunciation.pause()
 else if(main.querySelector('.listen'))main.querySelector('.listen').click()
 else tone()}
const rays='<svg viewBox="0 0 40 40"><path d="M32 11L26 1M23 23L6 15M21 34L10 36" stroke="#ffbb27" stroke-width="6" stroke-linecap="round"/></svg>'
const play='<svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 3Q1 0 4 1L16 8Q19 10 16 12L4 19Q1 20 1 17" fill="white"/></svg>Hrát'
let school=true
function home(){
 if(location.hash==='#vaha' && location.protocol.startsWith('http')){
  window.history.replaceState(null,'',location.pathname+location.search)
 }
 closeArcade()
 pronunciation.pause()
 stopFlight()
 clearTimeout(timer)
 main.innerHTML=`<h1>${rays}Vyber si hru${rays.replace('<svg','<svg style="transform:scaleX(-1)"')}</h1><nav><button aria-pressed="${school}">Školáci 6+</button><button aria-pressed="${!school}">Pro menší</button></nav><div class="cards ${school?'school':''}">${games.map(([name,skill],i)=>(i>=3)!==school?"":`<button class="card" style="${theme(i)}"><svg class="art" viewBox="0 0 300 210" aria-hidden="true">${use('shine',34,81,.85)+use('shine',265,133)+use('shine',197,25,.6)+art[i]}</svg><h2>${name}</h2><small>${skill}</small><span class="play">${play}</span></button>`).join('')}</div>`
 if(school){showDaily();balanceCard();robotCard();arcadeCard();cityCard()}
 main.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>{school=i===0;home()})
 main.querySelectorAll('.card').forEach((b,i)=>b.onclick=()=>start(i+(school?3:0)))
 window.scrollTo(0,0)
}
document.querySelector('#brand').onclick=home

const goals=[10,4,5,6,5,3,5,6]
const shuffle=items=>{
 for(let i=items.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[items[i],items[j]]=[items[j],items[i]]
 }
 return items
}
function start(i){
 clearTimeout(timer)
 tone()
 game=i
 progress=0
 main.innerHTML=`<section class="panel" style="${theme(i)}"><div class="row"><button>← Hry</button><span aria-live="polite">0 / ${goals[i]}</span></div><h1>${games[i][0]}</h1><p aria-live="polite"></p><div id="area"></div></section>`
 main.querySelector('button').onclick=home
 ;[bubbles,memory,pattern,numbers,numbers,writing,words,english][i](main.querySelector('#area'))
 window.scrollTo(0,0)
}
function advance(){
 progress++
 tone(460+progress*48)
 main.querySelector('.row span').textContent=progress+' / '+goals[game]
 if(progress<goals[game])return true
 score++;update()
 if(game>=3)completeDaily(game)
 main.querySelector('#area').inert=true
 timer=setTimeout(()=>{
  tone(980)
  main.querySelector("#area").inert=false
  main.querySelector('h1').textContent='Výborně!'
  main.querySelector('p').textContent='Máš další hvězdičku!'
  main.querySelector('#area').innerHTML=`<svg width="145" height="145" viewBox="-35 -35 70 70">${use('star',0,0)+use('face',0,5,.46)}</svg><button class="play">Hrát znovu</button>`
  main.querySelector('.play').onclick=()=>start(game)
  if(game>=3)rewardLink()
 },480)
 return false
}
function bubbles(area){
 main.querySelector('p').textContent='Ťukni na bublinku a nech ji prasknout.'
 area.className='field'
 const b=document.createElement('button')
 b.className='pop'
 b.ariaLabel='Prasknout bublinku'
 area.append(b)
 function move(){
  b.style.left=(progress%2?54:0)+Math.random()*15+'%'
  b.style.top=Math.random()*52+'%'
  b.innerHTML=`<svg viewBox="-62 -62 124 124">${use('bubble',0,0,1,0,['#56ccff','#fb9bc4','#ad9bff'][progress%3])+use('face',0,0)}</svg>`
 }
 move()
 b.onclick=()=>{if(advance())move();else b.remove()}
}
function memory(area){
 main.querySelector('p').textContent='Otoč dvě kartičky a najdi stejné obrázky.'
 area.className='board'
 area.style.gridTemplateColumns='repeat(4,1fr)'
 let first,locked=false
 const pictures=['🐶','🐸','🦊','🐼']
 shuffle([...pictures,...pictures]).forEach((pic,i)=>{
  const b=document.createElement('button')
  function hide(){b.textContent='?';b.ariaLabel='Karta '+(i+1)}
  hide()
  area.append(b)
  b.onclick=()=>{
   if(locked||first===b)return
   b.textContent=pic;b.ariaLabel=pic
   if(!first){first=b;tone(400);return}
   if(first.textContent===pic){
    for(const card of [first,b]){card.disabled=true;card.className='tile matched'}
    first=null;advance()
   }else{
    locked=true;tone(290)
    timer=setTimeout(()=>{hide();first.textContent='?';first.ariaLabel='Karta '+(Array.from(area.children).indexOf(first)+1);first=null;locked=false},950)
   }
  }
  b.className='tile'
 })
}
function pattern(area){
 const message=main.querySelector('p')
 message.textContent='Který tvar patří místo otazníku?'
 const order=shuffle([0,1,2])
 const series=['010101','010101','012012','001001','011011'][progress].split('').map(n=>order[n])
 const icon=i=>`<svg viewBox="-55 -55 110 110">${shape(i,0,0)}</svg>`
 const answer=series.pop()
 area.innerHTML=`<div class="sequence">${series.map(icon).join('')}<span>?</span></div><div class="choices">${['Kruh','Čtverec','Trojúhelník'].map((name,i)=>`<button aria-label="${name}">${icon(i)}</button>`).join('')}</div>`
 area.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  if(i!==answer){message.textContent='Zkus jiný tvar.';tone(290);return}
  b.classList.add('matched')
  area.querySelector('span').outerHTML=icon(i)
  area.querySelector('.choices').inert=true
  message.textContent='Správně!'
  if(advance())timer=setTimeout(()=>pattern(area),680)
 })
}
games.push(
 ['Počítání','Plus a minus do 20','#168fcf','#087dc2','#c9f0ff'],
 ['Číselné řady','Doplň číslo','#108e7b','#087669','#c0f4e3'],
 ['Písmenka','Psaní prstem','#9560df','#7340c5','#ebdfff'],
 ['Slovíčka','Poskládej slovo','#e76a40','#c75132','#ffe1c9']
)
function block(symbol,x,y,angle,color,size=1){
 return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})">
 <rect x="-45" y="-45" width="90" height="96" rx="19" fill="#334477" opacity=".19"/>
 <rect x="-45" y="-45" width="90" height="90" rx="19" fill="${color}" stroke="white" stroke-width="5"/>
 <text y="12" text-anchor="middle" fill="white" style="font:66px baloo-2">${symbol}</text>${use('face',0,25,.5)}</g>`
}
const pink='#ff7486',blue='#429ff3',gold='#ffb226',teal='#28bd9b'
art.push(
 block('+',88,89,-14,blue,1.22)+block('−',209,115,13,pink,1.16)+use('star',167,46,.74,12),
 block('2',65,138,-9,teal,.86)+block('4',149,103,0,blue,.86)+block('?',235,68,9,gold,.86),
 `<g transform="rotate(-8 132 105)"><rect x="61" y="23" width="141" height="166" fill="white" rx="19"/><path d="M72 54H191M72 154H191" stroke="#bae0ff" stroke-width="4"/><path d="M93 151L131 58L169 151M107 119H155" stroke="#a27af3" stroke-width="15" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>
 <g transform="translate(239 40) rotate(29)"><rect x="-17" y="-16" width="34" height="44" rx="10" fill="${pink}"/><path d="M-17 113L0 149 17 113" fill="#ffc899"/><path d="M-7 134L0 149 7 134" fill="#363557"/><rect x="-17" y="10" width="34" height="105" fill="${gold}"/>${use('face',0,59,.43)}</g>`,
 use('fox',150,69,1.2)+block('L',68,143,-8,pink,.82)+block('E',150,146,0,gold,.82)+block('S',232,139,8,teal,.82)
)
const randomInt=(min,max)=>min+Math.floor(Math.random()*(max-min+1))
function praise(area,next){
 area.inert=true
 main.querySelector('p').textContent='Správně!'
 if(advance())timer=setTimeout(()=>{area.inert=false;next(area)},850)
}
function numbers(area){
 const message=main.querySelector('p')
 let answer,task,step=1
 if(game===3){
  const limit=progress<3?10:20
  const sum=randomInt(limit===10?5:12,limit)
  const part=randomInt(2,sum-2)
  const minus=progress%2===1
  answer=minus?sum-part:sum
  task=minus?sum+' − '+part:part+' + '+(sum-part)
  task+=' = <b>?</b>'
  message.textContent='Vyber správný výsledek.'
 }else{
  step=[1,2,-1,3,-2][progress]
  const first=randomInt(0,20-4*Math.abs(step))+(step<0?-4*step:0)
  const hole=progress<2?4:randomInt(1,3)
  answer=first+hole*step
  task=Array.from({length:5},(_,i)=>i===hole?'<b>?</b>':'<span>'+(first+i*step)+'</span>').join('')
  message.textContent='Které číslo chybí v řadě?'
 }
 const options=new Set([answer])
 while(options.size<4)options.add(randomInt(Math.max(0,answer-4),Math.min(20,answer+4)))
 area.innerHTML=`<div class="task ${game===4?'series':''}">${task}</div><div class="keys">${shuffle([...options]).map(n=>`<button>${n}</button>`).join('')}</div>`
 area.querySelectorAll('button').forEach(b=>b.onclick=()=>{
  if(Number(b.textContent)!==answer){
   tone(280);b.disabled=true
   message.textContent=game===4?`Zkus ${step>0?'přičítat':'odečítat'} ${Math.abs(step)}.`:'Zkus to ještě jednou.'
   return
  }
  b.className='matched'
  area.querySelector('b').textContent=answer
  praise(area,numbers)
 })
}
const vocabulary=[
 ['🐕 PES','🦁 LEV','🐂 BÝK','👃 NOS','🏠 DŮM','🧀 SÝR'],
 ['🐟 RYBA','🦉 SOVA','🐐 KOZA','🐸 ŽÁBA','🐌 ŠNEK','🌹 RŮŽE'],
 ['🐱 KOČKA','🍋 CITRON','🍎 JABLKO','🦊 LIŠKA','🐼 PANDA','🚀 RAKETA']
]
function words(area){
 if(!progress)area.deck=vocabulary.flatMap((list,i)=>shuffle([...list]).slice(0,i===2?1:2))
 const [picture,word]=area.deck[progress].split(' ')
 const message=main.querySelector('p')
 message.textContent='Ťukej na písmena ve správném pořadí.'
 const letters=shuffle([...word])
 if(letters.join('')===word)letters.push(letters.shift())
 area.innerHTML=`<div class="picture">${picture}</div><div class="slots">${[...word].map(()=>'<span>_</span>').join('')}</div>
 <div class="keys">${letters.map(l=>`<button>${l}</button>`).join('')}</div><button class="hint">Nápověda</button>`
 const slots=area.querySelectorAll('.slots span')
 let index=0
 function hint(){
  message.textContent='Najdi písmeno '+word[index]+'.'
  slots[index].textContent=word[index]
  slots[index].style.color='#9d9fb7'
 }
 area.querySelector('.hint').onclick=hint
 area.querySelectorAll('.keys button').forEach(b=>b.onclick=()=>{
  if(b.textContent!==word[index]){tone(280);hint();return}
  slots[index].style.color=''
  slots[index].textContent=word[index++]
  b.disabled=true
  if(index===word.length)praise(area,words)
  else{tone();message.textContent='Které písmeno je další?'}
 })
}
// Each path is one pen stroke on a 240 × 240 writing pad.
const strokes={
 A:['M48 193L120 55L192 193','M81 130H159'],
 B:['M68 55V193','M68 55H124C201 55 201 121 124 121H68','M68 121H133C210 121 210 193 133 193H68'],
 C:['M178 78C140 27 52 54 52 124S140 221 178 170'],
 D:['M65 55V193','M65 55H105C211 55 211 193 105 193H65'],
 E:['M72 55V193H175','M72 55H175','M72 122H155'],
 F:['M72 55V193','M72 55H175','M72 122H155'],
 G:['M178 78C140 27 52 54 52 124S140 216 181 174V128H128'],
 H:['M62 55V193','M178 55V193','M62 123H178'],
 I:['M120 55V193'],
 J:['M170 55V144C170 210 64 210 64 144'],
 K:['M65 55V193','M175 55L65 134','M112 100L183 193'],
 L:['M72 55V193H175'],
 M:['M45 193V55L120 165L195 55V193'],
 N:['M60 193V55L180 193V55'],
 O:['M120 55C31 55 31 193 120 193S209 55 120 55'],
 P:['M70 55V193','M70 55H132C203 55 203 134 132 134H70'],
 Q:['M120 55C31 55 31 193 120 193S209 55 120 55','M137 149L191 203'],
 R:['M70 55V193','M70 55H132C203 55 203 131 132 131H70','M125 131L183 193'],
 S:['M176 76C153 41 63 48 63 89S177 111 177 157S85 205 58 170'],
 T:['M50 55H190','M120 55V193'],
 U:['M62 55V136C62 213 178 213 178 136V55'],
 V:['M50 55L120 193L190 55'],
 W:['M30 55L78 193L120 80L162 193L210 55'],
 X:['M60 55L180 193','M180 55L60 193'],
 Y:['M55 55L120 126L185 55','M120 126V193'],
 Z:['M60 55H180L60 193H180']
}
for(const letter of 'ÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ'){
 const base=letter.normalize('NFD')[0]
 const mark=letter==='Ů'?'M120 14a12 12 0 1 0 .1 0':
  'ÁÉÍÓÚÝ'.includes(letter)?'M139 13L106 35':'M95 14L120 35L145 14'
 strokes[letter]=[...strokes[base],mark]
}
function writing(area){
 if(!progress)area.letters=Object.keys(strokes).sort((a,b)=>a.localeCompare(b,'cs'))
 const message=main.querySelector('p')
 const letter=area.letters[progress]
 const options=area.letters.slice(progress).map(l=>`<option>${l}</option>`).join('')
 area.innerHTML=`<div class="tools"><label>Písmeno <select>${options}</select></label><button>Od začátku</button></div>
 <svg class="pad" viewBox="0 0 240 240" aria-label="Obtáhni ${letter}">
 <path d="M10 55H230M10 124H230M10 193H230" stroke="#ded7f4" stroke-dasharray="4 4"/>
 ${strokes[letter].map(d=>`<path class="guide" d="${d}"/>`).join('')}
 <path class="ink"/><circle r="10" fill="#16af83" stroke="white" stroke-width="2"/></svg>`
 const select=area.querySelector('select')
 select.onchange=()=>{
  const idx=area.letters.indexOf(select.value)
  area.letters.splice(idx,1)
  area.letters.splice(progress,0,select.value)
  writing(area)
 }
 area.querySelector('button').onclick=()=>writing(area)
 const pad=area.querySelector('.pad'),dot=pad.querySelector('circle'),ink=pad.querySelector('.ink')
 const paths=pad.querySelectorAll('.guide')
 let stroke=0,offset,length,active=null
 function mark(){
  const point=paths[stroke].getPointAtLength(offset)
  dot.setAttribute('cx',point.x)
  dot.setAttribute('cy',point.y)
  ink.style.strokeDasharray=offset+' 1000'
 }
 function begin(){
  offset=0
  length=paths[stroke].getTotalLength()
  paths[stroke].classList.add('current')
  ink.setAttribute('d',paths[stroke].getAttribute('d'))
  message.textContent='Táhni od zeleného bodu po fialové čáře.'
  mark()
 }
 begin()
 function point(e){
  return new DOMPoint(e.clientX,e.clientY).matrixTransform(pad.getScreenCTM().inverse())
 }
 pad.onpointerdown=e=>{
  if(active!==null||stroke>=paths.length)return
  const p=point(e),start=paths[stroke].getPointAtLength(offset)
  if(Math.hypot(p.x-start.x,p.y-start.y)>19)return
  active=e.pointerId
  pad.setPointerCapture(active)
 }
 pad.onlostpointercapture=e=>{if(active===e.pointerId)active=null}
 pad.onpointermove=e=>{
  if(active!==e.pointerId)return
  const p=point(e),path=paths[stroke]
  // Search only the next section so a finger cannot skip a loop or corner.
  let distance=17,best=offset
  for(let n=offset;n<=Math.min(length,offset+32);n+=1){
   const q=path.getPointAtLength(n)
   const d=Math.hypot(p.x-q.x,p.y-q.y)
   if(d<distance){distance=d;best=n}
  }
  offset=best
  mark()
  if(length-offset>6)return
  active=null
  path.classList.add('done')
  if(++stroke<paths.length){tone();begin();return}
  dot.remove()
  praise(area,writing)
 }
}

const englishWords=[
 ['cat','kočka','🐱'],['dog','pes','🐶'],['lion','lev','🦁'],
 ['fish','ryba','🐟'],['rabbit','králík','🐰'],['horse','kůň','🐴'],
 ['bird','pták','🐦'],['frog','žába','🐸'],['bee','včela','🐝'],
 ['duck','kachna','🦆'],['apple','jablko','🍎'],['orange','pomeranč','🍊'],
 ['strawberry','jahoda','🍓'],['lemon','citron','🍋'],['carrot','mrkev','🥕'],
 ['bread','chléb','🍞'],['milk','mléko','🥛'],['cheese','sýr','🧀'],
 ['cake','dort','🎂'],['egg','vejce','🥚'],['sun','slunce','☀️'],
 ['moon','měsíc','🌙'],['star','hvězda','⭐'],['tree','strom','🌳'],
 ['flower','květina','🌷'],['house','dům','🏠'],['car','auto','🚗'],
 ['train','vlak','🚂'],['ball','míč','⚽'],['book','kniha','📖']
]
games.push(['Angličtina','Poslech slovíček','#d54e85','#b02b66','#ffe0ee'])
art.push(`<g transform="rotate(-7 150 100)">
 <path d="M75 26H225Q257 26 257 58V112Q257 144 225 144H138L87 176L94 144H75Q43 144 43 112V58Q43 26 75 26" fill="white"/>
 <text x="150" y="106" text-anchor="middle" fill="#d54e85" style="font:67px baloo-2">Hello!</text></g>
 ${use('fox',202,157,1.08,9)}`)
const pronunciation=new Audio()
function english(area){
 if(!progress)area.lesson=shuffle([...englishWords]).slice(0,goals[game])
 const target=area.lesson[progress]
 const [word,translation]=target
 const choices=shuffle([target,...shuffle(englishWords.filter(item=>item!==target)).slice(0,2)])
 const message=main.querySelector('p')
 message.textContent='Poslechni si slovíčko a vyber obrázek.'
 area.innerHTML=`<button class="listen" aria-label="Přehrát výslovnost"><span aria-hidden="true">🔊</span><span lang="en">${word}</span></button>
 <div class="answers">${choices.map(([,cz,pic])=>`<button aria-label="${cz}">${pic}</button>`).join('')}</div>
 <div class="meaning" aria-live="polite"></div><button class="play next" hidden>${progress+1===goals[game]?'Dokončit':'Další slovíčko →'}</button>`
 const listen=area.querySelector('.listen')
 const next=area.querySelector('.next')
 pronunciation.src='speech/'+word+'.mp3'
 function speak(){
  if(mute){mute=false;update()}
  pronunciation.currentTime=0
  pronunciation.play().catch(error=>{
   if(error.name!=='AbortError'&&listen.isConnected)message.textContent='Zvuk se nepodařilo přehrát. Zkus reproduktor.'
  })
 }
 listen.onclick=speak
 if(!mute)speak()
 else message.textContent='Ťukni na reproduktor pro poslech.'
 const buttons=area.querySelectorAll('.answers button')
 buttons.forEach((b,i)=>b.onclick=()=>{
  if(choices[i]!==target){
   b.disabled=true
   message.textContent='Zkus jiný obrázek.'
   if(!mute)speak()
   return
  }
  buttons.forEach(option=>option.disabled=true)
  b.className='matched'
  message.textContent='Správně! Zopakuj slovíčko nahlas.'
  area.querySelector('.meaning').textContent=translation
  next.hidden=false
  if(!mute)speak()
 })
 next.onclick=()=>{
  pronunciation.pause()
  if(advance())english(area)
 }
}

const exercises=[3,4,5,6,7]
const sessionDays=new Map()
const today=()=>new Date().toDateString()
function completeDaily(id){
 const date=today()
 sessionDays.set(id,date)
 try{localStorage.setItem('hravik.daily.'+id,date)}catch{}
}
function completed(id){
 let date=sessionDays.get(id)
 try{date=localStorage.getItem('hravik.daily.'+id)??date}catch{}
 return date===today()
}
const unlocked=()=>exercises.every(completed)
const bee=`<g>
 <path d="M-12 -6Q-25 -25 -11 -24Q-4 -24 0 -7Q0 -24 10 -21Q18 -16 6 -6" fill="#fff" stroke="#80c7de" stroke-width="1.5"/>
 <ellipse rx="18" ry="13" fill="#ffca34" stroke="#e59623" stroke-width="1.5"/>
 <path d="M-11 -9Q-14 0 -11 9M-3 -12Q-7 0 -3 12" fill="none" stroke="#52384e" stroke-width="5"/>
 <circle cx="10" cy="-3" r="2.5" fill="#302b48"/><ellipse cx="6" cy="3" rx="3" ry="2" fill="#ff8376"/>
 <path d="M11 5q3 3 6 -1" stroke="#302b48" fill="none" stroke-width="1.6"/>
</g>`
function showDaily(){
 const cards=main.querySelector('.school')
 const done=exercises.filter(completed)
 const ready=done.length===exercises.length
 cards.querySelectorAll('.card').forEach((card,i)=>{
  if(done.includes(exercises[i]))card.insertAdjacentHTML('beforeend','<span class="tick" aria-label="Dnes splněno">✓</span>')
 })
 cards.insertAdjacentHTML('beforebegin',`<section class="daily">
 <svg viewBox="-35 -32 70 55" aria-hidden="true">${use('flower',-23,13,.44)+bee}</svg>
 <div><h2>Včelí let</h2><span>${ready?'Dnes máš splněno!':'Dokonči všech pět her a odemkni let.'}</span></div>
 <button ${ready?'':'disabled'}>${ready?'▶ Letět':'🔒 '+done.length+' / '+exercises.length}</button></section>`)
 main.querySelector('.daily button').onclick=flight
}
function rewardLink(){
 const area=main.querySelector('#area')
 const next=exercises.find(i=>!completed(i))
 area.insertAdjacentHTML('beforeend','<button class="hint reward"></button>')
 const link=area.querySelector('.reward')
 link.textContent=next?'Další hra · '+games[next][0]:'🐝 Včelí let je otevřený!'
 link.onclick=()=>next?start(next):flight()
}
let day=today(),frame
function stopFlight(){
 cancelAnimationFrame(frame)
 document.body.classList.remove('flying')
}
function refreshDay(){
 const changed=day!==today()
 day=today()
 if(main.querySelector('.daily')||(main.querySelector('.flight')&&!unlocked()))home()
 else if(changed&&main.querySelector('.reward')){main.querySelector('.reward').remove();rewardLink()}
}
window.addEventListener('storage',e=>{if(e.key?.startsWith('hravik.daily.'))refreshDay()})
setInterval(()=>{if(day!==today())refreshDay()},1000)
document.addEventListener('visibilitychange',()=>{if(day!==today())refreshDay()})

function flight(){
 stopFlight()
 if(!unlocked())return home()
 clearTimeout(timer)
 document.body.classList.add('flying')
 main.innerHTML=`<section class="panel flight">
 <div class="row"><button>← Hry</button><h1>Včelí let</h1><strong>🌼 <span>0</span></strong></div>
 <button class="sky" aria-label="Mávni křídly">
 <svg viewBox="0 0 360 460" aria-hidden="true">
 <circle cx="292" cy="65" r="38" fill="#fff2a6"/>
 ${use('cloud',32,108,.8)+use('cloud',233,262,.7)+use('cloud',122,171,.38)}
 <ellipse cx="65" cy="500" rx="280" ry="105" fill="#b0eab6"/>
 <ellipse cx="335" cy="500" rx="225" ry="130" fill="#80d7ad"/>
 <g class="garden"></g><g class="flyer" transform="translate(82 230)">${bee}</g>
 </svg><span>Ťukni a leť!</span></button>
 <p>Každým ťuknutím vzlétneš. Proleť mezi květy.</p></section>`
 window.scrollTo(0,0)
 const sky=main.querySelector('.sky'),flyer=sky.querySelector('.flyer'),garden=sky.querySelector('.garden')
 const prompt=sky.querySelector('span'),count=main.querySelector('strong span')
 main.querySelector('.row button').onclick=home
 let y=230,v=0,points=0,last=0,running=false,center=230
 const gates=[]
 function gate(x){
  const gap=Math.max(73,98-points*2)
  const el=document.createElementNS('http://www.w3.org/2000/svg','g')
  const top=center-gap,bottom=center+gap
  el.innerHTML=`<path d="M0 0V${top}M0 460V${bottom}" stroke="#39ae79" stroke-width="22"/>
  <path d="M-5 0V${top}M-5 460V${bottom}" stroke="#75d989" stroke-width="5"/>
  ${use('flower',0,top,1.3)+use('flower',0,bottom,1.3)}`
  garden.append(el)
  gates.push({el,x,top,bottom})
  center=Math.max(145,Math.min(315,center+randomInt(-74,74)))
 }
 function finish(){
  running=false
  tone(300)
  prompt.hidden=false
  prompt.textContent='Zkusit znovu ↻'
  main.querySelector('p').textContent='Počet průletů: '+points
  sky.ariaLabel='Zkusit znovu'
  sky.onclick=()=>flight()
 }
 function animate(now){
  if(!sky.isConnected)return
  const dt=Math.min(.04,(now-last)/1000)
  last=now
  v+=635*dt
  y+=v*dt
  flyer.setAttribute('transform',`translate(82 ${y}) rotate(${Math.min(40,v*.12)})`)
  if(y<12||y>448)return finish()
  if(gates[0]?.x < -32)gates.shift().el.remove()
  if(!gates.length||gates.at(-1).x<160)gate(390)
  for(const g of gates){
   g.x-=Math.min(144,94+points*3)*dt
   g.el.setAttribute('transform',`translate(${g.x} 0)`)
   const dx=Math.abs(g.x-82)
   const dy=Math.min(y-g.top,g.bottom-y)
   if((dx<23&&dy<0)||Math.hypot(dx,dy)<37)return finish()
   if(!g.passed&&g.x<44){
    g.passed=true
    count.textContent=++points
    tone(820)
   }
  }
  frame=requestAnimationFrame(animate)
 }
 sky.onclick=()=>{
  if(!unlocked())return home()
  v=-226
  if(running)return
  running=true
  prompt.hidden=true
  last=performance.now()
  frame=requestAnimationFrame(animate)
 }
}

// Separate from daily exercises, stars and the bee flight.
const gear=[
 {name:'Jiskra',color:'#69edff',price:0,info:'Přesné pulzy',power:2,delay:.27},
 {name:'Trojhvězda',color:'#ffd85a',price:40,info:'Tři paprsky',power:2,delay:.32},
 {name:'Mrazík',color:'#b99aff',price:90,info:'Zpomalí celou skupinu',power:4,delay:.43}
]
const wallet={coins:0,levels:[1,0,0],selected:0,wave:1,best:0}
try{Object.assign(wallet,JSON.parse(localStorage.getItem('hravik.arcade')))}catch{}
function saveArcade(){
 try{localStorage.setItem('hravik.arcade',JSON.stringify(wallet))}catch{}
}
let arcadeFrame
function closeArcade(){
 cancelAnimationFrame(arcadeFrame)
 document.body.classList.remove('arcading')
}
const cityPage=document.querySelector('#cityPage')
function cityCard(){
 main.insertAdjacentHTML('beforeend',`<a class="extraCard cityCard" href="${cityPage?'#strazci':'strazci.html'}">
 <svg viewBox="0 0 120 98" aria-hidden="true">
 <circle cx="59" cy="49" r="44" fill="#67e5fa"/>
 ${use('shine',12,33,.6)+use('shine',110,69,.65)}
 <g transform="rotate(-7 60 49)" stroke="#17253c" stroke-width="4" stroke-linejoin="round">
 <path d="M37 68 7 63 17 75 6 84 44 82" fill="#fc4752"/>
 <rect x="34" y="61" width="52" height="28" rx="12" fill="#fc4752"/>
 <rect x="28" y="27" width="64" height="48" rx="18" fill="#ffca86"/>
 <path d="M24 42V35Q24 9 59 9Q94 9 94 35V42Z" fill="#ffcc30"/>
 <rect x="22" y="34" width="78" height="12" rx="6" fill="#ffa12b"/>
 <circle cx="61" cy="34" r="15" fill="#294675"/>
 ${use('star',61,34,.39)}
 <path d="M45 51v5M77 51v5M56 63q6 5 12-1" fill="none" stroke-linecap="round"/>
 </g></svg>
 <span><small>AKČNÍ RPG · 7+</small><b>Strážci města</b>Volná hra bez cvičení</span><strong aria-hidden="true"></strong></a>`)
}
function arcadeCard(){
 main.insertAdjacentHTML('beforeend',`<button class="extraCard arcadeCard">
 <svg viewBox="0 0 120 98" aria-hidden="true">
 <circle cx="78" cy="40" r="36" fill="#ffe49e"/>
 ${use('shine',15,30,.6)+use('shine',105,72,.5)}
 <g transform="translate(52 57) rotate(-10)">
 <rect x="-32" y="-35" width="64" height="66" rx="17" fill="#97ec84" stroke="#1b2141" stroke-width="4"/>
 <path d="M-31 -14V-29L-20 -41L-9 -37L4 -44L28 -35L32 -19L12 -24L6 -16L-13 -23Z" fill="#30505d"/>
 <circle cx="-13" cy="-4" r="10" fill="white"/><circle cx="14" cy="-4" r="9" fill="#ffda59"/>
 <path d="M-10 -4h1M17 -4h1M-10 15h22" stroke="#222341" stroke-width="7" stroke-linecap="round"/>
 <path d="M-3 13v7" stroke="white" stroke-width="6"/></g></svg>
 <span><small>ARKÁDA · PRO STARŠÍ</small><b>Noc zombíků</b>Volná hra bez cvičení</span><strong>▶</strong></button>`)
 main.querySelector('.arcadeCard').onclick=()=>shop()
}
function arcadeShell(content){
 closeArcade()
 document.body.classList.add('arcading')
 main.innerHTML=`<section class="panel arcade">
 <div class="row"><button class="exit">← Hry</button><span class="cash">🪙 ${wallet.coins}</span></div>
 ${content}</section>`
 main.querySelector('.exit').onclick=home
 window.scrollTo(0,0)
}
function shop(title='Noc zombíků'){
 arcadeShell(`<h1>${title}</h1>
 <p>Drž prst na zombíkovi a táhni mezi cíli. Chraň město před celou vlnou!</p>
 <button class="launch">▶ Spustit vlnu ${wallet.wave}</button>
 <div class="shopTitle">Obchod <small>Nejlepší vlna · ${wallet.best}</small></div>
 <div class="items"></div><small>Každá vlna začíná se třemi životy.</small>`)
 main.querySelector('.launch').onclick=battle
 gear.forEach(({name,info,color,price},i)=>{
  const level=wallet.levels[i],selected=wallet.selected===i
  const cost=level?level*15+i*5:price
  const item=document.createElement('div')
  item.className='item'+(selected?' equipped':'')
  item.style.setProperty('--beam',color)
  item.innerHTML=`<div><b>${name} ${level?'· '+level:''}</b><small>${info}</small></div>
  ${level?`<button class="equip" ${selected?'disabled':''}>${selected?'✓ Aktivní':'Vybrat'}</button>`:''}
  <button class="buy" ${cost>wallet.coins||level>=10?'disabled':''}>${level===10?'Max.':(level?'↑ ':'Koupit ')+cost+' 🪙'}</button>`
  if(level)item.querySelector('.equip').onclick=()=>{
   wallet.selected=i;saveArcade();shop()
  }
  item.querySelector('.buy').onclick=()=>{
   if(wallet.coins<cost||level>=10)return
   wallet.coins-=cost
   wallet.levels[i]++
   wallet.selected=i
   saveArcade();tone(860);shop()
  }
  main.querySelector('.items').append(item)
 })
}
function battle(){
 const {wave,selected}=wallet,weapon=gear[selected],level=wallet.levels[selected]
 const total=5+wave*2
 arcadeShell(`<div class="arenaHead"><span>Vlna ${wave}</span><span class="hp">♥♥♥</span><span class="kills">0 / ${total}</span><button aria-label="Pauza">Ⅱ</button></div>
 <div class="arena"><canvas width="800" height="1000" aria-label="Drž a táhni pro střelbu"></canvas>
 <button class="resume" hidden>▶ Pokračovat</button></div>
 <small>${weapon.name} · Drž a táhni pro střelbu</small>`)
 const canvas=main.querySelector('canvas'),ctx=canvas.getContext('2d')
 ctx.scale(2,2)
 const pause=main.querySelector('.arenaHead button'),resume=main.querySelector('.resume')
 const enemies=[],shots=[],effects=[]
 let lives=3,kills=0,spawned=0,elapsed=0,delay=0,cooldown=0,previous=performance.now()
 let paused=false,held=null,angle=-Math.PI/2,flash=0
 function toggle(){
  paused=!paused
  held=null
  resume.hidden=!paused
  pause.textContent=paused?'▶':'Ⅱ'
  pause.ariaLabel=paused?'Pokračovat':'Pauza'
  if(!paused){previous=performance.now();arcadeFrame=requestAnimationFrame(loop)}
  else cancelAnimationFrame(arcadeFrame)
 }
 pause.onclick=resume.onclick=toggle
 function aim(e){
  const box=canvas.getBoundingClientRect()
  angle=Math.atan2(Math.min(-1,(e.clientY-box.top)*500/box.height-469),(e.clientX-box.left)*400/box.width-200)
 }
 canvas.onpointerdown=e=>{
  if(paused||held!==null)return
  held=e.pointerId
  canvas.setPointerCapture(held)
  aim(e)
  if(cooldown<=0)fire()
 }
 canvas.onpointermove=e=>{if(held===e.pointerId)aim(e)}
 canvas.onlostpointercapture=e=>{if(held===e.pointerId)held=null}
 function fire(){
  for(const a of selected===1?[angle-.16,angle,angle+.16]:[angle]){
   shots.push({x:200,y:469,vx:Math.cos(a)*640,vy:Math.sin(a)*640})
  }
  cooldown=weapon.delay/(1+.065*(level-1))
 }
 function spawn(){
  spawned++
  const boss=wave%3===0&&spawned===total
  const runner=!boss&&wave>=2&&spawned%4===0
  const hp=Math.ceil((2+wave*.85)*(boss?4:runner?.68:1))
  const lane=randomInt(0,5)
  enemies.push({x:40+lane*64,y:0,r:boss?33:runner?17:21,hp,max:hp,
   speed:(30+wave*3.4)*(boss?.67:runner?1.52:1),boss,runner,ice:0,hit:0})
  delay=Math.max(.35,1.35-wave*.07)
 }
 function damage(z,power){
  if(z.hp<=0)return
  z.hp-=power
  z.hit=.09
  if(selected===2)z.ice=1.6
  if(z.hp>0)return
  const reward=z.boss?20:z.runner?5:3
  wallet.coins+=reward
  saveArcade()
  main.querySelector('.cash').textContent='🪙 '+wallet.coins
  main.querySelector('.kills').textContent=++kills+' / '+total
  effects.push({x:z.x,y:z.y,t:.65,label:'+'+reward+' 🪙'})
  tone(720)
 }
 function step(dt){
  elapsed+=dt;delay-=dt;cooldown-=dt;flash-=dt
  if(spawned<total&&delay<=0)spawn()
  if(held!==null&&cooldown<=0)fire()
  for(const z of enemies){
   z.y+=z.speed*dt*(z.ice>0?.4:1)
   z.hit-=dt;z.ice-=dt
  }
  for(let i=shots.length-1;i>=0;i--){
   const s=shots[i]
   s.x+=s.vx*dt;s.y+=s.vy*dt
   const target=enemies.find(z=>z.hp>0&&Math.hypot(s.x-z.x,s.y-z.y)<z.r+7)
   if(target){
    const power=weapon.power+level-1
    damage(target,power)
    if(selected===2){
     effects.push({x:target.x,y:target.y,t:.32})
     for(const z of enemies)if(z!==target&&Math.hypot(z.x-target.x,z.y-target.y)<85)damage(z,Math.ceil(power*.65))
    }
   }
   if(target||s.y<0||s.x<0||s.x>400)shots.splice(i,1)
  }
  for(let i=enemies.length-1;i>=0;i--){
   const z=enemies[i]
   if(z.hp<=0)enemies.splice(i,1)
   else if(z.y+z.r>=446){
    enemies.splice(i,1)
    lives=Math.max(0,lives-(z.boss?3:1));flash=.18;tone(160)
    main.querySelector('.hp').textContent='♥'.repeat(lives)
   }
  }
  for(let i=effects.length-1;i>=0;i--)if((effects[i].t-=dt)<=0)effects.splice(i,1)
 }
 function rect(x,y,w,h,color,r=0){
  ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
 }
 function dot(x,y,r,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
 }
 function zombie(z){
  const skin=z.hit>0?'white':z.ice>0?'#84edff':z.boss?'#db93ff':z.runner?'#ff9b60':'#a3ee70'
  const stride=Math.sin(elapsed*z.speed*.22+z.x)
  ctx.save()
  ctx.translate(z.x,z.y);ctx.scale(z.r/21,z.r/21)
  rect(-18,20,36,7,'#12162e88',3)
  for(const s of [-1,1]){
   rect(s*8-5,11+stride*4*s,10,14,'#182240',3)
   rect(s*17-4,5-stride*3*s,8,13,skin,4)
  }
  rect(-13,0,26,18,z.runner?'#b34256':'#6157b2',5)
  ctx.rotate(stride*.1)
  rect(-21,-24,42,33,'#18213b',10)
  rect(-19,-22,38,29,skin,8)
  rect(-16,-23,25,5,'#385566',2)
  rect(-10,-19,5,4,'#385566')
  for(const s of [-1,1]){
   dot(9*s,-9,6.6,'#253656');dot(9*s,-9,5.2,z.boss?'#ff555b':'white')
   dot(9*s,-7,2.4,'#253656')
  }
  rect(-7,0,14,5,'#263354',2);rect(-4,0,4,3,'white')
  if(z.boss){
   rect(-15,-28,30,7,'#ffc946')
   for(const x of [-12,0,12])dot(x,-29,4,'#ffe068')
  }
  rect(-19,-39,38,4,'#1d2244')
  rect(-19,-39,38*z.hp/z.max,4,skin)
  ctx.restore()
 }
 const night=ctx.createLinearGradient(0,0,0,500)
 night.addColorStop(0,'#262058');night.addColorStop(.28,'#985292');night.addColorStop(1,'#213859')
 function draw(){
  rect(0,0,400,500,night)
  for(let i=0;i<36;i++)dot(i*67%400,i*41%99,1,'#fff7d9')
  dot(314,62,38,'#ffecac')
  for(let i=0;i<16;i++){
   const y=65+i*43%61
   rect(i*26,y,25,150-y,'#272458')
   for(let j=0;j<3;j++)rect(i*26+6,y+9+j*14,5,6,'#ed94b2')
  }
  rect(0,145,400,355,'#343564')
  for(let x=8;x<400;x+=64)rect(x,145,2,300,'#46497b')
  for(let y=150;y<445;y+=52)rect(0,y,400,2,'#46497b')
  rect(0,446,400,54,'#181f3b')
  rect(0,446,400,4,flash>0?'#ff6587':'#6dcaff')
  for(const z of enemies)zombie(z)
  for(const s of shots){
   dot(s.x,s.y,10,weapon.color+'55');dot(s.x,s.y,6,weapon.color);dot(s.x,s.y,3,'white')
  }
  for(const f of effects){
   if(f.label){
    ctx.font='bold 22px sans-serif';ctx.fillStyle='#ffdc59'
    ctx.fillText(f.label,f.x-25,Math.max(28,f.y-60*(.65-f.t)))
   }else dot(f.x,f.y,85*(1-f.t/.32),'#8fdbff55')
  }
  ctx.save();ctx.translate(200,469);ctx.rotate(angle)
  rect(0,-10,38,20,'#655da0',6);rect(30,-12,8,24,weapon.color,3)
  dot(0,0,26,'#59538e');dot(0,0,20,'#222c56');dot(0,0,13,weapon.color)
  ctx.restore()
 }
 function loop(now){
  if(!canvas.isConnected||paused)return
  const dt=Math.max(0,Math.min(.04,(now-previous)/1000))
  previous=now
  step(dt);draw()
  if(!lives)return shop('Zkus to znovu!')
  if(spawned===total&&!enemies.length){
   wallet.best=wave;wallet.wave++;saveArcade();tone(940)
   return shop('Vlna '+wave+' zdolána!')
  }
  arcadeFrame=requestAnimationFrame(loop)
 }
 arcadeFrame=requestAnimationFrame(loop)
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)main.querySelector('.arenaHead button[aria-label="Pauza"]')?.click()
})

// Robot Bít – each dot is a walkable tile, * is a crystal.
const missions=[
 ['První krůčky','#####/#####/#>.G#/#####/#####','Přidej dvakrát Krok a stiskni Start.'],
 ['Za roh','#####/#>..#/###.#/###G#/#####','Po dvou krocích otoč Bíta doprava.'],
 ['Na vyhlídku','#####/#G###/#.###/#..<#/#####','Bít míří doleva. Po dvou krocích ho otoč vpravo.'],
 ['Schody','####G/####./##.../##.##/>..##','Střídej otočení vlevo a vpravo.'],
 ['První krystal','#####/#####/>.*.G/#####/#####','Na žlutém krystalu použij Seber. Pak dojdi k vlajce.'],
 ['Dvojí poklad','####G/####./#*..*/#.###/#^###','Seber oba krystaly. Otočení neznamená krok.'],
 ['Dlouhý most','#####/#####/>...G/#####/#####','Zkus 2×, Krok, Konec. Kolik kroků ještě chybí?',5],
 ['Dvě zatáčky','#####/#####/>.*##/##.##/G.*##','Do 2× vlož dva kroky, Seber a Vpravo. Pak zavři smyčku.',8],
 ['Cik cak','####G/####./##..*/##.##/>.*##','Najdi dvě stejné části cesty. Na každém rohu s krystalem ho seber.',10],
 ['Okruh','G...*/####./####./####./>...*','Dvakrát zopakuj cestu ke krystalu, sběr a otočení vlevo. Pak dojdi do cíle.',12]
]
const botArt=`<svg viewBox="-50 -50 100 100" aria-hidden="true">
 <path d="M0 -20V-37" stroke="#26436a" stroke-width="6"/><circle cy="-38" r="8" fill="#ffb331"/>
 <rect x="-26" y="12" width="52" height="30" rx="10" fill="#176c9c"/>
 <rect x="-45" y="-10" width="90" height="24" rx="9" fill="#ffad2e"/>
 <rect x="-37" y="-26" width="74" height="55" rx="17" fill="#43cae5" stroke="#19597d" stroke-width="4"/>
 <rect x="-30" y="-18" width="60" height="38" rx="13" fill="#1e345c"/>
 <path d="M-15 -6v8M15 -6v8M-5 8Q0 13 5 8" stroke="#a2fff1" stroke-width="6" stroke-linecap="round" fill="none"/></svg>`
const commands={F:['↑','Krok'],L:['↶','Vlevo'],R:['↷','Vpravo'],P:['◆','Seber'],B:['2×','Opakuj'],E:[']','Konec']}
let solved=[]
try{solved=JSON.parse(localStorage.getItem('hravik.robot'))||[]}catch{}
function robotCard(){
 main.insertAdjacentHTML('beforeend',`<button class="extraCard robotCard">${botArt}
 <span><small>PROGRAMOVÁNÍ · 6–8 LET</small><b>Robot Bít</b>Hotovo ${solved.length} z ${missions.length}</span><strong>▶</strong></button>`)
 main.querySelector('.robotCard').onclick=()=>robot(Math.max(0,missions.findIndex((_,i)=>!solved.includes(i))))
}
function robot(index){
 clearTimeout(timer)
 const [title,map,hint,limit=20]=missions[index]
 const cells=map.replaceAll('/','')
 const startCell=cells.search(/[>v<^]/)
 const symbols='>v<^'
 const keys=Object.keys(commands).filter(k=>!('BE'.includes(k)&&index<6)&&!(k==='P'&&!cells.includes('*')))
 main.innerHTML=`<section class="panel lab">
 <div class="row"><button class="leave">← Hry</button><select aria-label="Úroveň">${missions.map(([name],i)=>`<option value="${i}" ${index===i?'selected':''}>${i+1}. ${name} ${solved.includes(i)?'✓':''}</option>`).join('')}</select></div>
 <div class="robotLayout"><div><h1>Robot Bít</h1>
 <div class="maze">${[...cells].map(c=>`<div class="${c==='#'?'grass':'path'}">${c==='G'?'🏁':c==='*'?'<i>◆</i>':''}</div>`).join('')}
 <div class="bit">${botArt}<span>➤</span></div></div></div>
 <div class="desk"><div class="report" role="status"></div>
 <div class="palette">${keys.map(k=>`<button data-key="${k}"><b>${commands[k][0]}</b>${commands[k][1]}</button>`).join('')}</div>
 <div class="programTitle"><span>Program <output></output></span><button class="help">💡 Rada</button></div>
 <div class="code"></div>
 <div class="controls"><button class="undo" aria-label="Smazat poslední příkaz">⌫</button><button class="clear">Smazat</button><button class="step">Po kroku</button><button class="go">▶ Start</button></div>
 </div></div></section>`
 window.scrollTo(0,0)
 const find=s=>main.querySelector(s)
 find('.leave').onclick=home
 find('select').onchange=e=>robot(Number(e.target.value))
 const bot=find('.bit'),report=find('.report'),code=find('.code'),go=find('.go')
 let program=[],plan=[],pc=0,pos,dir,stones,running=false,won=false
 function draw(){
  bot.style.left=(pos%5)*20+'%'
  bot.style.top=Math.floor(pos/5)*20+'%'
  bot.querySelector('span').style.transform='rotate('+dir*90+'deg)'
  main.querySelectorAll('.maze>div:not(.bit)').forEach((tile,i)=>{
   const crystal=tile.querySelector('i')
   if(crystal)crystal.hidden=!stones.has(i)
   tile.classList.toggle('standing',stones.has(i)&&pos===i)
  })
 }
 function reset(){
  clearTimeout(timer)
  plan=[];pc=0;running=false
  pos=startCell;dir=symbols.indexOf(cells[pos])
  stones=new Set([...cells].flatMap((c,i)=>c==='*'?[i]:[]))
  draw()
  report.textContent=index===0?hint:(stones.size?'Seber všechny ◆ a dojdi k 🏁.':'Dojdi k 🏁. Krok vede ve směru šipky.')
  render()
 }
 function openLoop(){return program.lastIndexOf('B')>program.lastIndexOf('E')}
 function render(){
  code.innerHTML=program.map((k,i)=>`<button data-key="${k}" aria-label="Odebrat ${commands[k][1]}" ${running||won?'disabled':''}>${commands[k][0]}</button>`).join('')||'<small>Ťukni na příkaz nahoře.</small>'
  code.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   if('BE'.includes(program[i])){
    const other=program[i]==='E'?program.lastIndexOf('B',i):program.indexOf('E',i)
    if(other>=0)program.splice(other,1)
    if(other>=0&&other<i)i--
   }
   program.splice(i,1)
   if(program[i-1]==='B'&&program[i]==='E')program.splice(i-1,2)
   reset()
  })
  find('output').textContent=program.length+' / '+limit
  main.querySelectorAll('.palette button').forEach(b=>{
   const k=b.dataset.key
   b.disabled=running||won||program.length>=limit||(k==='B'&&(openLoop()||limit-program.length<3))||
    (k==='E'&&(!openLoop()||program.at(-1)==='B'))||(openLoop()&&program.length===limit-1&&k!=='E')
  })
  find('.clear').disabled=find('.undo').disabled=running||won||!program.length
  find('.step').disabled=running||won||!program.length
  go.disabled=!won&&!program.length
  go.textContent=won?(index===missions.length-1?'Hotovo':'Další →'):running?'■ Stop':pc?'▶ Dál':'▶ Start'
 }
 function compile(){
  let begin=0
  for(const [i,key] of program.entries()){
   if(key==='B')begin=plan.length
   else if(key==='E')plan.push(...plan.slice(begin))
   else plan.push({key,i})
  }
 }
 function stop(message){
  running=false;plan=[];pc=0;render()
  report.textContent=message
 }
 function finish(){
  if(cells[pos]!=='G')return stop('Ještě nejsi u vlajky. Uprav program.')
  if(stones.size)return stop('Ještě zbývá krystal. Použij Seber přímo na něm.')
  won=true;tone(920)
  if(!solved.includes(index)){
   solved.push(index);score++;update()
   try{localStorage.setItem('hravik.robot',JSON.stringify(solved))}catch{}
  }
  stop(solved.length===missions.length?'Výborně! Všech 10 úkolů je hotových.':'Výborně! Bít je v cíli. ⭐')
 }
 function execute(auto){
  if(openLoop()){report.textContent='Uzavři opakování příkazem Konec.';return}
  if(!plan.length){reset();compile()}
  running=auto
  render()
  const {key,i}=plan[pc++]
  const active=code.children[i]
  active.classList.add('currentCode')
  code.scrollTop=active.offsetTop-code.offsetTop
  report.textContent=pc+'. '+commands[key][1]
  if(key==='F'){
   const next=pos+[1,5,-1,-5][dir]
   if(!cells[next]||cells[next]==='#'||Math.abs(next%5-pos%5)>1){
    stop('Tady cesta nevede. Oprav zvýrazněný krok.')
    code.children[i].classList.add('wrongCode');tone(230);return
   }
   pos=next
  }else if(key==='P'){
   if(!stones.delete(pos)){
    stop('Tady krystal není. Seber ho na žlutém políčku.')
    code.children[i].classList.add('wrongCode');return
   }
   tone(740)
  }else dir=(dir+(key==='R'?1:3))%4
  draw()
  if(pc===plan.length){
   if(auto)timer=setTimeout(finish,420)
   else finish()
  }else if(auto)timer=setTimeout(()=>execute(true),540)
  else go.textContent='▶ Dál'
 }
 main.querySelectorAll('.palette button').forEach(b=>b.onclick=()=>{
  program.push(b.dataset.key);reset();code.scrollTop=code.scrollHeight
  if(program.length===limit)report.textContent='Program je plný. Spusť ho nebo odeber příkaz.'
 })
 find('.help').onclick=()=>{report.textContent=hint}
 find('.undo').onclick=()=>{program.pop();reset()}
 find('.clear').onclick=()=>{program=[];reset()}
 find('.step').onclick=()=>execute(false)
 go.onclick=()=>{
  if(won)return index===missions.length-1?home():robot(index+1)
  if(running)return reset()
  execute(true)
 }
 reset()
}
// Veselá váha. Fixed cubes are part of the task. Movable cubes have
// individual IDs so two cubes with the same value can be moved independently.
const balanceLevels=[
 {left:[3],right:[],pool:[1,3,5],both:false},
 {left:[4],right:[],pool:[3,1,2],both:false},
 {left:[6],right:[2],pool:[4,5,3],both:false},
 {left:[3,4],right:[],pool:[2,3,5,6],both:false},
 {left:[10],right:[1],pool:[6,4,3,2,7],both:false},
 {left:[9,6],right:[],pool:[2,7,5,4,6],both:false},
 {left:[2],right:[1],pool:[2,3],both:true},
 {left:[],right:[],pool:[4,2,1,3],both:true},
 {left:[1],right:[3],pool:[5,2,4,1],both:true},
 {left:[],right:[],pool:[7,4,3,2,6,2],both:true},
 {left:[],right:[],pool:[8,3,9,6,2],both:true},
 {left:[],right:[],pool:[10,4,5,9,8,2],both:true}
]
const balanceDone=new Set()
try{
 const saved=JSON.parse(localStorage.getItem('hravik.balance'))
 if(Array.isArray(saved))for(const i of saved)if(Number.isInteger(i)&&balanceLevels[i])balanceDone.add(i)
}catch{}
const scaleSum=values=>values.reduce((sum,n)=>sum+n,0)
const scaleColors=['','#e74e64','#1684d4','#8a55d5','#069474','#ec7e25','#c4428d','#5558ce','#067f97','#9c572d','#ab3c45']
function balanceCard(){
 main.insertAdjacentHTML('beforeend',`<button class="extraCard balanceCard">
 <svg viewBox="0 0 120 100" aria-hidden="true">
  <path d="M60 14V89M35 89H85" stroke="#fff1cd" stroke-width="11" stroke-linecap="round"/>
  <path d="M4 62L25 20 46 62 M74 62L95 20 116 62" fill="none" stroke="#fdd57b" stroke-width="3"/>
  <path d="M3 62H47Q45 80 25 80T3 62M73 62H117Q115 80 95 80T73 62" fill="#ffbd39"/>
  <path d="M23 20H97" stroke="#ffda74" stroke-width="8" stroke-linecap="round"/>
  <circle cx="60" cy="20" r="13" fill="#fff1cd"/>${use('face',60,19,.32)}
  <rect x="11" y="34" width="28" height="28" rx="6" fill="#ff6979"/>
  <rect x="81" y="34" width="28" height="28" rx="6" fill="#437ee8"/>
  <text x="25" y="56" text-anchor="middle" fill="white" style="font:23px baloo-2">3</text>
  <text x="95" y="56" text-anchor="middle" fill="white" style="font:23px baloo-2">3</text>
 </svg>
 <span><small>MATEMATIKA · 6–8 LET</small><b>Veselá váha</b>Hotovo ${balanceDone.size} z ${balanceLevels.length}</span><strong>▶</strong></button>`)
 main.querySelector('.balanceCard').onclick=()=>balance()
}

function scalePan(side){
 return `<div class="hanger ${side}">
  <svg aria-hidden="true" viewBox="0 0 240 310">
   <path d="M15 197L120 68 225 197" fill="none" stroke="#6871b3" stroke-width="5" stroke-linejoin="round"/>
   <circle cx="120" cy="68" r="11" fill="#403b80"/><circle cx="120" cy="68" r="6" fill="#ffce55"/>
   <path d="M5 198H235Q228 243 181 243H59Q12 243 5 198" fill="#db7532"/>
   <path d="M5 198H235Q225 235 181 235H59Q15 235 5 198" fill="#ffb237"/>
   <rect y="192" width="240" height="14" rx="7" fill="#ffce56"/>
   <path d="M10 196H230" stroke="#ffe59a" stroke-width="4" stroke-linecap="round"/>
  </svg>
  <div class="load"></div>
  <output class="weight"></output>
 </div>
 <button class="pan" data-side="${side}"></button>`
}
function scaleScene(){
 return `<div class="scaleScene">
 <svg class="scaleStand" viewBox="0 0 600 310" aria-hidden="true">
  <ellipse cx="46" cy="344" rx="398" ry="94" fill="#c6efc8"/>
  <ellipse cx="566" cy="365" rx="380" ry="128" fill="#9adbb9"/>
  <ellipse cx="300" cy="352" rx="251" ry="84" fill="#76caa7"/>
  ${use('cloud',20,74,.68)+use('cloud',521,62,.63)+use('flower',39,280,.6)+use('flower',559,277,.74)+use('flower',533,294,.4)}
  <ellipse cx="300" cy="288" rx="105" ry="10" fill="#238b823d"/>
  <path d="M284 64H316L336 275H264Z" fill="#524795"/>
  <path d="M288 65H309L319 266H271Z" fill="#8371d1"/>
  <rect x="223" y="263" width="154" height="25" rx="12" fill="#514794"/>
  <rect x="229" y="258" width="142" height="18" rx="9" fill="#9b87ed"/>
  <g class="beam">
   <rect x="120" y="55" width="360" height="26" rx="13" fill="#514794"/>
   <rect x="120" y="55" width="360" height="18" rx="9" fill="#9985ed"/>
   <path d="M135 59H465" stroke="#bfaeff" stroke-width="4" stroke-linecap="round"/>
  </g>
  <circle cx="300" cy="68" r="46" fill="#50428c"/>
  <circle cx="300" cy="65" r="40" fill="#ffba38"/>
  <circle cx="300" cy="61" r="36" fill="#ffdf72"/>
  ${use('face',300,62,.93)}
  <g class="celebrate">${use('star',223,35,.6,-15)+use('star',377,35,.6,15)+use('shine',198,96)+use('shine',402,96)}</g>
 </svg>
 ${scalePan('left')}${scalePan('right')}
 <div class="comparison" aria-hidden="true"></div>
 </div>`
}
function balance(index=Math.max(0,balanceLevels.findIndex((_,i)=>!balanceDone.has(i)))){
 const level=balanceLevels[index]
 const {pool,both}=level
 const sides=['left','right']
 const sideNames={left:'Levá',right:'Pravá'}
 const goal=both?'Rozděl všechny kostky na obě misky.':'Doplň pravou misku, ať jsou obě stejně těžké.'
 const options=balanceLevels.map((_,i)=>`<option value="${i}" ${index===i?'selected':''}>Úkol ${i+1} z ${balanceLevels.length}${balanceDone.has(i)?' ✓':''}</option>`).join('')
 main.innerHTML=`<section class="panel balance">
  <div class="row"><button class="back">← Hry</button><select aria-label="Vyber úkol">${options}</select></div>
  <h1>Veselá váha</h1>
  <p class="scaleGoal">${goal}</p>
  ${scaleScene()}
  <div class="scaleFeedback" role="status"></div>
  <div class="reserve" role="group" aria-label="Volné kostky">${pool.map(()=>'<div class="socket"></div>').join('')}</div>
  <div class="scaleTools">
   <button class="balanceUndo">↶ Zpět</button>
   <button class="balanceReset">Znovu</button>
   <button class="balanceHint">💡 Rada</button>
   <button class="balanceNext" hidden>${index===balanceLevels.length-1?'Hotovo ✓':'Další úkol →'}</button>
  </div>
 </section>`
 window.scrollTo(0,0)
 const root=main.querySelector('.balance')
 const el=s=>root.querySelector(s)
 const pans=[...root.querySelectorAll('.pan')]
 const feedback=el('.scaleFeedback')
 const undo=el('.balanceUndo'),reset=el('.balanceReset'),hint=el('.balanceHint'),next=el('.balanceNext')
 const empty=pool.map(()=>null)
 const moves=[empty]
 let positions=empty,selected=null,won=false
 const values=side=>level[side].concat(pool.filter((_,i)=>positions[i]===side))
 function cube(value,id){
  const block=document.createElement(id===undefined?'span':'button')
  block.className='numberCube'
  block.style.setProperty('--cube',scaleColors[value])
  block.textContent=value
  if(id===undefined){
   block.classList.add('fixed')
   block.ariaLabel='Pevná kostka '+value
  }else{
   block.dataset.id=id
   block.onclick=()=>choose(id)
  }
  return block
 }
 for(const side of sides){
  const load=el('.'+side+' .load')
  for(const n of level[side])load.append(cube(n))
 }
 const blocks=pool.map(cube)
 const sockets=[...root.querySelectorAll('.socket')]
 function render(){
  const left=scaleSum(values('left')),right=scaleSum(values('right'))
  const difference=right-left
  const allPlaced=!positions.includes(null)
  won=difference===0&&left>0&&(!both||allPlaced)
  const lift=Math.sign(difference)*Math.min(34,Math.abs(difference)*4+11)
  const scene=el('.scaleScene')
  scene.style.setProperty('--slope',Math.atan(lift/168)+'rad')
  scene.classList.toggle('balanced',won)
  for(const [i,side] of sides.entries()){
   const hanger=el('.'+side)
   hanger.style.transform='translateY('+((i?lift:-lift)*100/310)+'%)'
   const sum=i?right:left
   hanger.querySelector('.weight').textContent=sum
   pans[i].disabled=won||(!both&&!i)
   pans[i].ariaLabel=sideNames[side]+' miska, součet '+sum
   pans[i].classList.toggle('awaiting',selected!==null&&values(side).length<3)
  }
  el('.comparison').textContent=left===right?'=':left>right?'>':'<'
  blocks.forEach((b,id)=>{
   const side=positions[id]
   const dest=side?el('.'+side+' .load'):sockets[id]
   if(b.parentNode!==dest)dest.append(b)
   b.disabled=won
   b.ariaLabel=side?sideNames[side]+' miska, vrátit kostku '+pool[id]:'Přidat kostku '+pool[id]
   b.setAttribute('aria-pressed',selected===id)
  })
  undo.disabled=reset.disabled=moves.length===1
  undo.hidden=hint.hidden=won
  next.hidden=!won
  if(won){
   const expr=side=>Array.from(el('.'+side+' .load').children,b=>b.textContent).join(' + ')
   feedback.textContent='Výborně! '+expr('left')+' = '+expr('right')
   if(!balanceDone.has(index)){
    balanceDone.add(index)
    score++;update()
    el('select').selectedOptions[0].textContent+=' ✓'
    try{localStorage.setItem('hravik.balance',JSON.stringify([...balanceDone]))}catch{}
   }
   tone(880)
  }else if(selected!==null){
   feedback.textContent='Kam dáš '+pool[selected]+'? Ťukni na misku.'
  }else if(moves.length===1){
   feedback.textContent=both?'Vyber kostku a pak misku.':'Ťukni na kostku nebo ji přetáhni doprava.'
  }else if(difference===0){
   feedback.textContent='Zatím je to stejně. Použij i zbývající kostky.'
  }else{
   feedback.textContent=(difference>0?'Vpravo':'Vlevo')+' je o '+Math.abs(difference)+' víc.'
  }
 }
 function place(id,side){
  if(won)return
  selected=null
  if(side==='left'&&!both){
   render()
   feedback.textContent='V tomto úkolu doplňuj jen pravou misku.'
   return
  }
  if(positions[id]===side){render();return}
  if(side&&values(side).length>=3){
   render()
   feedback.textContent='Miska je plná. Ťuknutím vrať kostku dolů.'
   return
  }
  positions=positions.slice()
  positions[id]=side
  moves.push(positions)
  render()
  if(!won)tone(side?390+pool[id]*32:330)
 }
 function choose(id){
  if(positions[id]){
   if(selected!==null)place(selected,positions[id])
   else place(id,null)
  }else if(!both)place(id,'right')
  else{
   selected=selected===id?null:id
   render()
  }
 }
 for(const pan of pans)pan.onclick=()=>{
  if(selected!==null)place(selected,pan.dataset.side)
  else feedback.textContent=both?'Nejdřív vyber barevnou kostku dole.':'Ťukni na kostku dole. Dalším ťuknutím ji vrátíš.'
 }
 // At most six cubes. Look for a solution that keeps as many of the child's moves as possible.
 function suggest(){
  let best=null,changes=Infinity
  for(let mask=0;mask<2**pool.length;mask++){
   const attempt=pool.map((_,i)=>mask&(1<<i)?'right':both?'left':null)
   const [a,b]=sides.map(side=>level[side].concat(pool.filter((_,i)=>attempt[i]===side)))
   if(a.length>3||b.length>3||scaleSum(a)!==scaleSum(b))continue
   const cost=attempt.filter((side,i)=>positions[i]!==side).length
   if(cost<changes){best=attempt;changes=cost}
  }
  if(!best)return
  const remove=positions.findIndex((side,i)=>side&&best[i]!==side)
  if(remove>=0){
   const from=positions[remove]==='left'?'levé':'pravé'
   feedback.textContent='Zkus vrátit kostku '+pool[remove]+' z '+from+' misky.'
  }else{
   const add=best.findIndex((side,i)=>side&&!positions[i])
   feedback.textContent='Zkus dát kostku '+pool[add]+(best[add]==='left'?' vlevo.':' vpravo.')
  }
 }
 hint.onclick=()=>{selected=null;render();suggest()}
 undo.onclick=()=>{
  selected=null
  if(moves.length>1)moves.pop()
  positions=moves.at(-1)
  render()
 }
 reset.onclick=()=>{moves.length=1;positions=empty;selected=null;render()}
 next.onclick=()=>index===balanceLevels.length-1?home():balance(index+1)
 el('select').onchange=e=>balance(Number(e.target.value))
 el('.back').onclick=home
 // Keep the original in its slot until release so pointer capture stays intact.
 let drag=null
 function dropZone(e){
  const box=el('.scaleScene').getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)return null
  return e.clientX<box.left+box.width/2?'left':'right'
 }
 for(const b of blocks){
  // Stop a quick drag turning into a fling that swallows the next tap.
  b.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false})
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||won)return
   b.setPointerCapture(e.pointerId)
   drag={pointer:e.pointerId,x:e.clientX,y:e.clientY}
  }
  b.onpointermove=e=>{
   if(!drag||e.pointerId!==drag.pointer)return
   if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return
    drag.ghost=b.cloneNode(true)
    drag.ghost.removeAttribute('data-id')
    drag.ghost.classList.add('carried')
    drag.ghost.setAttribute('aria-hidden','true')
    drag.ghost.tabIndex=-1
    root.append(drag.ghost)
    b.classList.add('lifting')
   }
   drag.ghost.style.left=e.clientX+'px'
   drag.ghost.style.top=e.clientY+'px'
   for(const pan of pans)pan.classList.toggle('over',dropZone(e)===pan.dataset.side&&!pan.disabled)
  }
  function release(e){
   if(!drag||e.pointerId!==drag.pointer)return
   const moved=!!drag.ghost
   drag.ghost?.remove()
   b.classList.remove('lifting')
   for(const pan of pans)pan.classList.remove('over')
   drag=null
   if(!moved||e.type!=='pointerup')return
   // Some browsers send a click after pointerup, even when the cube changed parents.
   b.addEventListener('click',ignoreDragClick,true)
   const side=dropZone(e)
   if(side||e.clientY>el('.scaleScene').getBoundingClientRect().bottom)place(Number(b.dataset.id),side)
  }
  function ignoreDragClick(e){
   if(e.detail>0)e.stopImmediatePropagation()
   b.removeEventListener('click',ignoreDragClick,true)
  }
  b.addEventListener('pointerdown',()=>b.removeEventListener('click',ignoreDragClick,true))
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=release
 }
 render()
}

function openLinkedGame(){
 const city=cityPage && location.hash==='#strazci'
 if(!city && location.hash!=='#vaha')return home()
 closeArcade();stopFlight();pronunciation.pause();clearTimeout(timer)
 if(city){
  main.replaceChildren(cityPage.content.cloneNode(true))
  main.querySelector('iframe').focus()
 }else balance()
}
window.addEventListener('hashchange',openLinkedGame)
update()
openLinkedGame()
