import { sheets, byId, topics, shuffled, EXAMPLES, chartMarkup } from './library.js'
import { icon } from './icons.js'

const container=document.querySelector('#practice')
let saved=[], deck=[], active=false, picked=null, position=0, missed=[], choices=[]
let scope='All topics', style='identify', size=10
const scopes=['All topics',...Object.keys(topics),'Saved sheets']
const attr=s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function pool(name) {
  if(name==='Saved sheets') return saved.map(id=>byId.get(id))
  if(name==='All topics') return sheets
  return sheets.filter(s=>s.topic===name)
}
function setup() {
  active=false
  if(scope==='Saved sheets'&&!saved.length) scope='All topics'
  const count=Math.min(size,pool(scope).length)
  container.innerHTML=`<div class="intro"><h1>Practice<span>.</span></h1><p>Test your chart reading and review each answer as you go.</p></div>
    <div class="setup">
      <div class="form">
        <h2>Build a session</h2>
        <label>Topic<select id="quiz-topic">${scopes.map(s=>`<option value="${s}" ${scope===s?'selected':''} ${!pool(s).length?'disabled':''}>${s} (${pool(s).length})</option>`).join('')}</select></label>
        <h3>Question type</h3>
        <div class="pick">${[['identify','Name the concept'],['define','Match the definition']].map(([key,label])=>`<button data-style="${key}" aria-pressed="${key===style}">${label}</button>`).join('')}</div>
        <h3>Session length</h3>
        <div class="pick">${[5,10,20].map(n=>`<button data-size="${n}" aria-pressed="${n===size}">${n} questions</button>`).join('')}</div>
        <button class="btn primary" data-quiz="begin">Start ${count} question${count!==1?'s':''} ${icon('flat')}</button>
      </div>
      <div class="preview">
        <div class="chart">${chartMarkup(pool(scope)[0].study(0).svg)}</div>
        <h3>${style==='identify'?'Name the concept':'Match the definition'}</h3>
        <p>${style==='identify'?'Read a description and an example chart, then choose the matching concept.':'Use a chart and its title to pick the most accurate description.'} Each session draws from ${pool(scope).length} sheet${pool(scope).length===1?'':'s'}. Shorter decks stop once every sheet has appeared.</p>
      </div>
    </div>`
}
function start(list) {
  active=true
  deck=list.map(s=>({s, i:Math.floor(Math.random()*EXAMPLES)}))
  position=0
  missed=[]
  next()
}
function next() {
  if (position>=deck.length) return complete()
  const {s}=deck[position]
  const others=shuffled(sheets.filter(x=>x.topic===s.topic&&x!==s))
  choices=shuffled([s,...others.slice(0,3)])
  picked=null
  showQuestion()
}
function showQuestion() {
  const {s,i}=deck[position]
  const answered=picked!==null
  const correct=picked===s
  const title=style==='identify'?'Which concept fits this example?':s.title
  const text=style==='identify'?s.summary:'Which description best fits this concept?'
  container.innerHTML=`<div class="quiz-top"><button data-quiz="quit">${icon('prev',15)} End session</button><span>Question ${position+1} of ${deck.length}</span><span class="accent">${position+(answered?1:0)-missed.length} correct</span></div>
    <div class="meter"><div style="width:${(position+(answered?1:0))/deck.length*100}%"></div></div>
    <div class="round">
      <div>
        <p class="eyebrow">${s.topic} · Simulated example</p>
        <div class="chart" aria-hidden="true">${chartMarkup(s.study(i).svg)}</div>
        <h2>${attr(title)}</h2><p>${attr(text)}</p>
      </div>
      <div class="answers">
        ${choices.map((choice,j)=>{
          const mark=answered?(choice===s?'correct':choice===picked?'incorrect':''):''
          return `<button class="choice ${mark}" data-answer="${j}" ${answered?'disabled':''}><b>${mark?icon(mark==='correct'?'check':'x',15):'ABCD'[j]}</b>${attr(style==='identify'?choice.title:choice.summary)}</button>`
        }).join('')}
        ${answered?`<div class="feedback" role="status">
          <h3>${correct?'Correct':'The answer is '+attr(s.title)}</h3><p>${attr(s.read)}</p>
          <div><button class="link" data-sheet="${s.id}" data-case="${i}">Review sheet ${icon('up',15)}</button>
          <button class="btn primary" data-quiz="next">${position<deck.length-1?'Next question':'See results'} ${icon('flat',16)}</button></div></div>`:''}
      </div>
    </div>`
  if(answered) container.querySelector('[data-quiz=next]').focus({preventScroll:true})
}
function complete() {
  container.innerHTML=`<div class="finish">
    <div class="eyebrow">Session complete</div><h1>${deck.length-missed.length} / ${deck.length}<span>.</span></h1>
    <p>${missed.length?'Review the concepts you missed or try them again.':'You identified every concept correctly.'}</p>
    ${missed.map(s=>`<button class="review-row" data-sheet="${s.id}">${icon(topics[s.topic])}${attr(s.title)}${icon('up',16)}</button>`).join('')}
    <div class="row">${missed.length?'<button class="btn" data-quiz="retry">Retry missed</button>':''}<button class="btn primary" data-quiz="quit">New session ${icon('flat',16)}</button></div>
  </div>`
}
container.addEventListener('change',e=>{
  if(e.target.id==='quiz-topic') {scope=e.target.value; setup()}
})
container.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  if(!btn||btn.disabled) return
  const {quiz,answer,style:mode,size:length}=btn.dataset
  if(mode) {style=mode; setup()}
  if(length) {size=Number(length); setup()}
  if(answer!==undefined&&picked===null) {
    picked=choices[Number(answer)]
    if(picked!==deck[position].s) missed.push(deck[position].s)
    showQuestion()
    container.querySelector('.feedback').scrollIntoView({block:'nearest'})
  }
  if(quiz==='begin') start(shuffled(pool(scope)).slice(0,size))
  if(quiz==='retry') start(shuffled(missed))
  if(quiz==='quit') setup()
  if(quiz==='next') { position++;next() }
  if(quiz) window.scrollTo(0,0)
})
export const practice={startPage(ids) { saved=ids; if(!active) setup() }}
