import { icon } from './icons.js'
import { EXAMPLES, byId, chartMarkup, sheets, topics } from './library.js'
import { courses, totalLessons, findPage, lessonPath, restore, status, score } from './curriculum.js'
import { anatomy, approvals, bookTable, checks, patternTable, receipt, shareSizes, sheetLink, singleShapes, tradePlan } from './plates.js'

const host=document.querySelector('#learning')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const track=(n,total)=>`<span class="course-track" aria-hidden="true"><i style="width:${100*n/total}%"></i></span>`
const path=lessonPath
const key=c=>'ts-lessons-1-'+c.id
const progress={}
let local=true, view, picked=null

for(const c of courses) {
  let raw
  try { raw=JSON.parse(localStorage.getItem(key(c))) } catch { local=false }
  progress[c.id]=restore(c,raw)
}
function save(c) {
  try { localStorage.setItem(key(c),JSON.stringify(progress[c.id])) }
  catch {
    local=false
    const message=host.querySelector('.course-storage')
    if(message) message.textContent=storageText()
  }
}
const storageText=()=>local?'Progress saves in this browser.':'Browser storage is unavailable. Progress lasts until you reload.'
const homeLink=`<a href="#courses">${icon('left',16)}All courses</a>`
const titleLink=c=>`<a href="${path(c)}">${esc(c.title)}</a>`
const crumb=(c,label)=>`<div class="learn-crumb">${homeLink}${icon('next',13)}${label?titleLink(c)+icon('next',13)+`<span>${label}</span>`:`<span>${c.title}</span>`}</div>`
const quizTitle=(c,p)=>p.answers.length===c.exam.length?'Quiz results':p.answers.length?'Resume final quiz':'Final quiz'
function launch(c) {
  const state=status(c,progress[c.id])
  return `<a class="btn course-launch" href="${state.href}">${state.title}</a>`
}
const lessonRef=(c,n)=>`<a class="lesson-ref" href="${path(c,n)}">Lesson ${n}</a>`
// Each course gets a plate drawn from its own lessons, so no two share a layout.
function dayPlate(c) {
  const trade=tradePlan()
  return `<div class="plate day-plate">
    <section class="anatomy"><h3>Read one candle ${lessonRef(c,2)}</h3>
      ${anatomy()}
      <p>Green closed higher than it opened, red closed lower. The thin wicks reach the highest and lowest trades. ${sheetLink('candle-anatomy','Candle anatomy sheet')}</p>
      ${singleShapes()}</section>
    <section class="shapes"><h3>Eight reversal shapes</h3>${patternTable()}
      <p>The grey candles matter: a hammer after a rise is called a hanging man. A shape has a name, but it can’t tell you what price does next.</p></section>
    <section class="marked-chart"><h3>One trade, marked up ${lessonRef(c,11)}</h3>
      <div class="marked-grid"><div>${trade.chart}</div>
      <div><ol>${trade.steps.map(step=>`<li>${step}</li>`).join('')}</ol>
      <p>If neither price is reached, sell before the day ends. The ratio doesn’t say how likely the target is.</p></div></div></section>
    <section class="sizing"><h3>How many shares fit a $30 loss? ${lessonRef(c,10)}</h3>
      ${shareSizes()}
      <p>Divide $30 by the loss per share, costs included, and round down. $30 ÷ $0.55 is 54.55, so 54 shares.</p></section>
    <section class="levels-note"><h3>Support and resistance ${lessonRef(c,4)}</h3>
      <a class="chart" href="#sheet/support-resistance/1" data-sheet="support-resistance" aria-label="Open the Support and Resistance sheet">${chartMarkup(byId.get('support-resistance').study(0).svg)}</a>
      <p>This stock keeps turning up near $97.68 and stalling near $99.70. Mark a band around each, because price rarely turns at the exact same cent.</p></section>
  </div>`
}
function cryptoPlate(c) {
  return `<div class="plate crypto-plate">
    <section class="costs"><h3>Same price, still a loss ${lessonRef(c,9)}</h3>${receipt()}
      <p>To get the $200.20 back you’d need to sell at about $2.005 a token. ${sheetLink('exit-plan-breakeven','Break-even sheet')}</p></section>
    <section class="orders"><h3>Buying 81 tokens at market ${lessonRef(c,7)}</h3>${bookTable()}
      <p>Only 13 are for sale at the best price, so the order climbs to $10.04 and averages $10.019. A limit order at $10.02 would stop with 72 tokens. ${sheetLink('walking-the-book','Order book sheet')}</p></section>
    <section class="permissions"><h3>What an app can spend ${lessonRef(c,2)}</h3>${approvals()}
      <p>Four apps were approved for one token. App D’s limit is 800, so it can take all 300 you hold today. An approval can outlast the visit.</p></section>
    <section class="terms"><h3>Words you’ll meet</h3><dl>
      <div><dt>Ethereum, ETH</dt><dd>Ethereum is the network. ETH (ether) is its coin, and pays the gas fee. ${lessonRef(c,1)}</dd></div>
      <div><dt>Private key</dt><dd>The secret code that authorizes a transaction. Never share it or the recovery phrase. ${lessonRef(c,2)}</dd></div>
      <div><dt>Spread</dt><dd>The gap between the highest bid and lowest ask. $9.99 and $10.01 is $0.02. ${lessonRef(c,6)}</dd></div>
      <div><dt>Slippage</dt><dd>The difference between the quote and what you get. ${lessonRef(c,8)}</dd></div>
    </dl></section>
  </div>`
}
function memePlate(c) {
  return `<div class="plate meme-plate"><p class="plate-note">Five questions to ask before the chart. The course asks them about Button, a made-up coin based on a joke about a lost button.</p>
    ${checks.map(check=>`<section><h3>${check.ask} ${lessonRef(c,check.lesson)}</h3><div class="check-drawing">${check.draw()}</div><p>${check.read}</p></section>`).join('')}
    <section class="verdict"><h3>Would you take it? ${lessonRef(c,12)}</h3><p>You’d pay $150. The quote to sell it all is $61. That’s an $89 loss before fees against a $15 budget, so skip it.</p></section>
  </div>`
}
const plates={'day-trading':dayPlate,crypto:cryptoPlate,'meme-coins':memePlate}
function libraryIndex() {
  return Object.keys(topics).map(topic=>{
    const list=sheets.filter(s=>s.topic===topic)
    return `<section><h3><a href="#library" data-topic="${esc(topic)}">${esc(topic)}</a> <span>${list.length}</span></h3>
      <p>${list.slice(0,4).map(s=>sheetLink(s.id,esc(s.title))).join(', ')}</p></section>`
  }).join('')
}
function hub() {
  const completed=courses.reduce((sum,c)=>sum+progress[c.id].done.length,0)
  const contents=courses.map(c=>{
    const state=status(c,progress[c.id])
    return `<li data-course="${c.id}"><div><h2>${titleLink(c)}</h2><p>${c.intro}</p></div>
      <div class="contents-action">${launch(c)}<span>${state.finished?'Completed':state.done?`${state.done} of ${c.lessons.length} lessons done`:`${c.lessons.length} lessons, 30 min`}</span></div></li>`
  }).join('')
  return `<div class="course-intro">
      <div>
        <h1>Learn to trade</h1>
        <p>A beginner’s guide to reading charts, planning a trade and knowing when to sit one out.</p>
        <p>There are three courses of 12 short lessons, and ${sheets.length} cheat sheets for looking things up. The drawings on this page come from the lessons. Every price is simulated.</p>
        <p class="overall-progress"><span>${completed} of ${totalLessons} lessons complete</span>${completed?track(completed,totalLessons):''}</p>
        ${!local||completed?`<p class="course-storage">${storageText()}</p>`:''}
      </div>
      <ol class="contents">${contents}</ol>
    </div>
    ${courses.map(c=>`<article class="desk-sheet" data-course="${c.id}" aria-labelledby="sheet-${c.id}">
      <header class="band"><h2 id="sheet-${c.id}">${c.title}</h2><a href="${path(c)}">See all ${c.lessons.length} lessons</a></header>
      ${plates[c.id](c)}
    </article>`).join('')}
    <article class="desk-sheet library-sheet" aria-labelledby="sheet-library">
      <header class="band"><h2 id="sheet-library">Cheat sheet library</h2><a href="#library" data-action="home">Browse all ${sheets.length} sheets</a></header>
      <div class="plate topic-index"><p class="plate-note">Each sheet explains one idea, shows what to check and a common mistake, and has ${EXAMPLES} worked examples with the numbers in a table.</p>${libraryIndex()}</div>
    </article>`
}
function lessonLink(c,n,current) {
  const lesson=c.lessons[n-1]
  const done=progress[c.id].done.includes(n)
  return `<a class="lesson-item${done?' done':''}" href="${path(c,n)}" ${n===current?'aria-current="step"':''}>
    <span class="lesson-no" aria-label="${done?'Completed':'Lesson '+n}">${done?icon('check',16):n}</span>
    <span>${esc(lesson.title)}</span>
  </a>`
}
function sectionLinks(c,index,current) {
  return c.lessons.map((l,i)=>l.module===index?lessonLink(c,i+1,current):'').join('')
}
function outlineRow(c,n) {
  const l=c.lessons[n-1], done=progress[c.id].done.includes(n)
  return `<a class="outline-row${done?' done':''}" href="${path(c,n)}">
    <span class="lesson-no" aria-label="${done?'Completed':'Lesson '+n}">${done?icon('check',18):n}</span>
    <span class="chart" aria-hidden="true">${chartMarkup(byId.get(l.sheet).study(l.example).svg)}</span>
    <span><b>${esc(l.title)}</b><span>${esc(l.goal)}</span></span></a>`
}
function sources(c) {
  return `<details class="course-sources"><summary>Sources and further reading ${icon('chev',16)}</summary>
    ${c.sources.map(s=>`<a target="_blank" rel="noopener noreferrer" href="${esc(s.url)}">${esc(s.name)}</a>`).join('')}
    </details>`
}
const keyDrawing={
  'day-trading':c=>`<figure>${tradePlan(false).chart}<figcaption>The trade you’ll plan in lesson 11.</figcaption></figure>`,
  crypto:c=>`<figure>${receipt()}<figcaption>The fees you’ll add up in lesson 9.</figcaption></figure>`,
  'meme-coins':c=>`<figure class="key-checks">${checks.filter(x=>[4,9].includes(x.lesson)).map(x=>`<b>${x.ask}</b>${x.draw()}`).join('')}<figcaption>Outlines are attempted sales, solid is sold. From lessons 4 and 9.</figcaption></figure>`
}
function overview(c) {
  const p=progress[c.id]
  return `${crumb(c)}
    <div class="course-overview">
      <div class="course-summary"><h1>${c.title}</h1>
      <p>${c.intro} Each lesson takes two or three minutes and ends with one question.</p>
      <div class="course-actions">${launch(c)}<span>${p.done.length} of 12 lessons complete</span></div></div>
      ${keyDrawing[c.id](c)}
    </div>
    <div class="desk-sheet syllabus">${c.modules.map((m,i)=>`<section class="course-module">
      <h2>${esc(m.title)}</h2>
      <div>${c.lessons.map((l,j)=>l.module===i?outlineRow(c,j+1):'').join('')}</div>
    </section>`).join('')}
    <a class="quiz-entry" href="${path(c,'quiz')}"><b>${quizTitle(c,p)}</b>
      <span>${c.exam.length} questions${p.best===null?' on the whole course':'. Best score '+p.best+'/'+c.exam.length}</span></a></div>
    ${sources(c)}
    <div class="course-foot"><span class="course-storage">${storageText()}</span>
    <a href="#market/${c.id}">${c.title} cheat sheets</a></div>`
}

function sidebar(c,n) {
  const p=progress[c.id]
  return `<a class="rail-title" href="${path(c)}">${c.title}</a>
    <div class="rail-progress">${track(p.done.length,c.lessons.length)}
      <span>${p.done.length} of ${c.lessons.length} lessons complete</span></div>
    ${c.modules.map((m,i)=>`<details class="rail-group" ${i===c.lessons[n-1]?.module?'open':''}>
      <summary><strong>${esc(m.title)}</strong>${icon('chev',16)}</summary>
      ${sectionLinks(c,i,n)}</details>`).join('')}
    <a class="rail-final" href="${path(c,'quiz')}">${quizTitle(c,p)}</a>
    <p class="course-storage">${storageText()}</p>`
}
function lessonScreen(c,n,l) {
  const s=byId.get(l.sheet)
  const chart=s.study(l.example)
  const module=c.modules[l.module]
  const link=`href="#sheet/${s.id}/${l.example+1}" data-sheet="${s.id}" data-case="${l.example}"`
  return `${crumb(c,'Lesson '+n)}
    <div class="lesson-layout">
      <aside class="course-rail" aria-label="Course outline">${sidebar(c,n)}</aside>
      <article class="lesson-page">
        <p class="lesson-place">Lesson ${n} of 12, ${esc(module.title)}</p>
        <h1>${esc(l.title)}</h1>
        <p class="lesson-goal">${esc(l.goal)}</p>
        <div class="lesson-content">
          <div class="lesson-copy">${l.steps.map(step=>`<section><h2>${esc(step.title)}</h2><p>${esc(step.text)}</p></section>`).join('')}</div>
          <figure class="lesson-figure">
            <a ${link} class="chart" aria-label="Open chart for ${esc(s.title)}">${chartMarkup(chart.svg)}</a>
            <figcaption><p>${esc(l.caption)}</p><a ${link}>${esc(s.title)} cheat sheet</a></figcaption>
          </figure>
        </div>
        <div class="takeaway"><h2>Try it on paper</h2><p>${esc(l.takeaway)}</p></div>
        <section class="learn-check" aria-label="Lesson question">${check(c,n,l)}</section>
        <div class="lesson-nav">
          <a href="${path(c,n-1)}">${n===1?'Course outline':'Previous lesson'}</a>
          <a href="${path(c)}" class="mobile-outline">All lessons</a>
          <a class="skip-ahead" href="${path(c,n===12?'quiz':n+1)}">${n===12?'Final quiz':'Next lesson'}</a>
        </div>
      </article>
    </div>`
}
function answers(q,choice,final=false) {
  const marked=choice!==null
  return `<div class="learn-options">${q.choices.map((a,j)=>{
    const result=choice===j?(q.answer===j?'right':'wrong'):''
    return `<button data-answer="${j}" class="learn-option ${result}" ${marked&&(final||choice===q.answer||choice===j)?'disabled':''}>
      <span>${result?icon(result==='right'?'check':'x',15):'ABC'[j]}</span>${esc(a)}</button>`
  }).join('')}</div>`
}
function feedback(q,a) {
  return `<div class="learn-response" role="status"><b>${q.answer===a?'Correct.':'Not quite.'}</b> ${esc(q.why)}</div>`
}
function check(c,n,l) {
  const q=l.quiz
  const passed=progress[c.id].done.includes(n)
  const choice=passed?q.answer:picked
  return `<p class="check-title">${passed?icon('check',18)+' Lesson complete':'Question'}</p>
    <h2>${esc(q.question)}</h2>${answers(q,choice)}
    ${choice===null?'':feedback(q,choice)}
    ${passed?`<a class="btn course-launch" href="${path(c,n===12?'quiz':n+1)}">${n===12?'Go to final quiz':'Continue to lesson '+(n+1)}</a>`
      :`<p class="check-hint">${choice===null?'Choose an answer to complete this lesson.':'Try another answer to finish the lesson.'}</p>`}`
}
function examScreen(c) {
  const p=progress[c.id],i=p.answers.length
  const q=c.exam[i]
  if(!q) return results(c,p)
  return `${crumb(c,'Final quiz')}
    <div class="exam-box">
      <p class="lesson-place">${c.title}, final quiz</p>
      <div class="exam-count">Question ${i+1} of ${c.exam.length} ${track(i+(picked!==null?1:0),c.exam.length)}</div>
      <h1>${esc(q.question)}</h1>
      ${answers(q,picked,true)}
      ${picked===null?'':`${feedback(q,picked)}
      ${picked!==q.answer?`<p class="correct-copy">Correct answer <strong>${esc(q.choices[q.answer])}</strong></p>`:''}
        <button class="btn course-launch" data-exam="next">${i===c.exam.length-1?'View results':'Next question'}</button>`}
    </div>`
}
function results(c,p) {
  const total=score(c,p.answers), count=c.exam.length
  const state=status(c,p)
  const next=courses.find(other=>other!==c&&!status(other,progress[other.id]).finished)
  return `${crumb(c,'Quiz results')}
    <div class="exam-box result-box">
      <p class="lesson-place">${c.title}, ${state.all?'course complete':'quiz complete'}</p>
      <h1>${total} / ${count}</h1>
      <p class="learn-note">${total===count?'You answered every question correctly.':'Review the answers below and revisit the lessons you missed.'} Best score ${p.best}/${count}.</p>
      <div class="course-actions">
        ${!state.all?launch(c):next?`<a class="btn course-launch" href="${path(next)}">Go to ${next.title}</a>`:`<a href="#courses" class="btn course-launch">All courses</a>`}
        <button class="btn" data-exam="retry">${icon('replay',16)} Retake quiz</button>
      </div>
      <h2>Answer review</h2>
      ${c.exam.map((q,i)=>{
        const correct=p.answers[i]===q.answer
        return `<details class="review-question${correct?'':' missed'}" ${correct?'':'open'}>
          <summary>${icon(correct?'check':'x',17)}<span>${esc(q.question)}</span>${icon('chev',16)}</summary>
          ${correct?'':`<p>Your answer was “${esc(q.choices[p.answers[i]])}”.</p>`}
          <p><strong>${esc(q.choices[q.answer])}</strong> ${esc(q.why)}</p>
          <a href="${path(c,q.lesson)}">Lesson ${q.lesson}: ${esc(c.lessons[q.lesson-1].title)}</a>
        </details>`
      }).join('')}
    </div>`
}
function render() {
  const {kind,course:c,number:n,lesson:l}=view
  const p=c?progress[c.id]:null
  learning.hub=kind==='hub'
  host.dataset.course=c?.id||''
  host.classList.toggle('hub',learning.hub)
  learning.title=learning.hub?'Beginner Trading Courses':kind==='lesson'?l.title+' · '+c.title:kind==='exam'?c.title+' quiz':c.title+' course'
  if(kind==='lesson'){
    p.last=n
    save(c)
  }
  host.innerHTML=learning.hub?hub():kind==='overview'?overview(c):kind==='lesson'?lessonScreen(c,n,l):examScreen(c)
}
host.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  if(!btn||btn.disabled||!view.course) return
  const {kind,course:c,number:n,lesson:l}=view,p=progress[c.id]
  if(btn.dataset.answer!==undefined) {
    picked=Number(btn.dataset.answer)
    if(kind==='lesson'){
      if(l.quiz.answer===picked) {
        if(!p.done.includes(n)) p.done.push(n)
        save(c)
        host.querySelector('.course-rail').innerHTML=sidebar(c,n)
      }
      const el=host.querySelector('.learn-check')
      el.innerHTML=check(c,n,l)
      const next=el.querySelector('.course-launch,button:not(:disabled)')
      next?.focus({preventScroll:true})
      el.lastElementChild.scrollIntoView({block:'nearest'})
    } else if(kind==='exam') {
      host.innerHTML=examScreen(c)
      const next=host.querySelector('[data-exam=next]')
      next.focus({preventScroll:true})
      next.scrollIntoView({block:'nearest'})
    }
  }
  if(btn.dataset.exam) {
    if(btn.dataset.exam==='retry') p.answers=[]
    else if(picked!==null) {
      p.answers.push(picked)
      if(p.answers.length===c.exam.length) p.best=Math.max(p.best??0,score(c,p.answers))
    }
    picked=null
    save(c)
    host.innerHTML=examScreen(c)
    window.scrollTo(0,0)
    host.querySelector('.learn-option,.course-launch')?.focus({preventScroll:true})
  }
})

export const learning={
  title:'Beginner Trading Courses',hub:true,hash:null,
  show(hash='') {
    view=findPage(hash)
    picked=null
    this.hash=hash
    render()
  }
}
