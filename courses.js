import { icon } from './icons.js'
import { byId, chartMarkup } from './library.js'
import { courses, totalLessons, findPage, lessonPath, restore, status, score } from './curriculum.js'

const host=document.querySelector('#learning')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num=n=>String(n).padStart(2,'0')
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
  return `<a class="btn course-launch" href="${state.href}">${state.title} ${icon('right',16)}</a>`
}
const covers={'day-trading':'day',crypto:'crypto','meme-coins':'meme'}
function cover(id) {
  return `<img src="./assets/${covers[id]}.webp" width="1024" height="488" alt="">`
}
function featuredSheets() {
  return ['candle-anatomy','support-resistance','risk-reward'].map(id=>{
    const sheet=byId.get(id)
    return `<a class="featured-sheet" href="#sheet/${sheet.id}/1" data-sheet="${id}">
      <div class="chart" aria-hidden="true">${chartMarkup(sheet.study(0).svg)}</div>
      <div><h3>${esc(sheet.title)}</h3><span>${esc(sheet.topic)}</span></div>${icon('up',17)}
    </a>`
  }).join('')
}
function hub() {
  const completed=courses.reduce((sum,c)=>sum+progress[c.id].done.length,0)
  const cards=courses.map((c,i)=>{
    const state=status(c,progress[c.id])
    return `<article class="course-card" data-course="${c.id}" style="--delay:${i*.06}s">
      <a href="${path(c)}" aria-label="See ${c.title} lessons" class="course-art">${cover(c.id)}</a>
      <div class="course-card-body">
        <h3>${titleLink(c)}</h3>
        <p>${c.intro}</p>
        ${state.done?`<div class="card-progress"><span>${state.finished?icon('check',16)+' Completed':state.done+' of '+c.lessons.length+' lessons'}</span>${track(state.done,c.lessons.length)}</div>`
        :`<div class="course-meta">${icon('book',16)}${c.lessons.length} lessons <i></i> ${icon('clock',15)}30 min</div>`}
        <div class="course-actions">${launch(c)}<a class="outline-link" href="${path(c)}">View lessons</a></div>
      </div>
    </article>`
  }).join('')
  return `<div class="course-intro">
      <div>
        <h1>Learn to <em>trade</em></h1>
        <p>A beginner’s guide to reading charts, planning a trade and knowing when to sit one out.</p>
      </div>
      <img class="range" alt="" src="./assets/mountains.webp" fetchpriority="high" width="1560" height="520">
    </div>
    <div class="courses-head"><h2>Choose a course</h2>
      <div class="overall-progress"><span>${completed} of ${totalLessons} lessons complete</span>${track(completed,totalLessons)}</div>
    </div>
    <div class="course-grid">${cards}</div>
    ${!local||completed?`<p class="course-storage">${storageText()}</p>`:''}
    <section class="featured">
      <div class="courses-head"><h2>Essential cheat sheets</h2>
        <a href="#library" data-action="home">Browse library ${icon('right',17)}</a>
      </div>
      <div class="course-grid">${featuredSheets()}</div>
    </section>`
}
function lessonLink(c,n,current) {
  const lesson=c.lessons[n-1]
  const done=progress[c.id].done.includes(n)
  return `<a class="lesson-item${done?' done':''}" href="${path(c,n)}" ${n===current?'aria-current="step"':''}>
    <span class="lesson-no" aria-label="${done?'Completed':'Lesson '+n}">${done?icon('check',15):num(n)}</span>
    <span>${esc(lesson.title)}</span>${icon('next',15)}
  </a>`
}
function sectionLinks(c,index,current) {
  return c.lessons.map((l,i)=>l.module===index?lessonLink(c,i+1,current):'').join('')
}
function sources(c) {
  return `<details class="course-sources"><summary>Sources &amp; further reading ${icon('chev',16)}</summary>
    ${c.sources.map(s=>`<a target="_blank" rel="noopener noreferrer" href="${esc(s.url)}">${esc(s.name)} ${icon('up',14)}</a>`).join('')}
    </details>`
}
function overview(c) {
  const p=progress[c.id]
  return `${crumb(c)}
    <div class="course-overview">
      <div class="course-summary"><span class="learn-kicker">Beginner course</span><h1>${c.title}</h1>
      <p>${c.intro}</p><div class="course-actions">${launch(c)}<span>${p.done.length} of 12 lessons complete</span></div></div>
      <div class="course-art">${cover(c.id)}</div>
    </div>
    <div class="courses-head"><h2>Course outline</h2><span class="course-meta">${icon('clock',16)} 2–3 min per lesson</span></div>
    <div class="syllabus">${c.modules.map((m,i)=>`<section class="course-module">
      <div class="module-head"><span class="learn-kicker">Module ${num(i+1)}</span><h3>${esc(m.title)}</h3></div>
      ${sectionLinks(c,i)}
    </section>`).join('')}</div>
    <a class="quiz-entry" href="${path(c,'quiz')}">${icon('award',25)}<div><h3>${quizTitle(c,p)}</h3>
      <span>${c.exam.length} questions${p.best===null?' to check what you learned':' · Best score '+p.best+'/'+c.exam.length}</span></div>${icon('right',20)}</a>
    ${sources(c)}
    <div class="course-foot"><span class="course-storage">${storageText()}</span>
    <a href="#market/${c.id}">${c.title} cheat sheets ${icon('right',16)}</a></div>`
}

function sidebar(c,n) {
  const p=progress[c.id]
  return `<a class="rail-title" href="${path(c)}">${icon(c.symbol,19)} ${c.title} ${icon('next',16)}</a>
    <div class="rail-progress">${track(p.done.length,c.lessons.length)}
      <span>${p.done.length} of ${c.lessons.length} lessons complete</span></div>
    ${c.modules.map((m,i)=>`<details class="rail-group" ${i===c.lessons[n-1]?.module?'open':''}>
      <summary><span class="learn-kicker">Module ${num(i+1)}</span><strong>${esc(m.title)}</strong>${icon('chev',16)}</summary>
      ${sectionLinks(c,i,n)}</details>`).join('')}
    <a class="rail-final" href="${path(c,'quiz')}">${icon('award',18)}${quizTitle(c,p)}${icon('next',15)}</a>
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
        <div class="learn-kicker">Lesson ${num(n)} / 12 <i></i> ${esc(module.title)}</div>
        <h1>${esc(l.title)}</h1>
        <p class="lesson-goal">${esc(l.goal)}</p>
        <div class="lesson-content">
          <div class="lesson-copy">${l.steps.map(step=>`<section><h2>${esc(step.title)}</h2><p>${esc(step.text)}</p></section>`).join('')}</div>
          <figure class="lesson-figure">
            <a ${link} class="chart" aria-label="Open chart for ${esc(s.title)}">${chartMarkup(chart.svg)}</a>
            <figcaption><p>${esc(l.caption)}</p><a ${link}>View cheat sheet ${icon('up',14)}</a></figcaption>
          </figure>
        </div>
        <div class="takeaway">${icon('edit',18)}<div><b>Try it on paper</b><p>${esc(l.takeaway)}</p></div></div>
        <section class="learn-check" aria-label="Lesson question">${check(c,n,l)}</section>
        <div class="lesson-nav">
          <a href="${path(c,n-1)}">${icon('left',16)} ${n===1?'Course outline':'Previous lesson'}</a>
          <a href="${path(c)}" class="mobile-outline">All lessons</a>
          <a class="skip-ahead" href="${path(c,n===12?'quiz':n+1)}">${n===12?'Final quiz':'Next lesson'} ${icon('right',16)}</a>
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
  return `<div class="learn-kicker">${passed?icon('check',17):''} ${passed?'Lesson complete':'Quick check'}</div>
    <h2>${esc(q.question)}</h2>${answers(q,choice)}
    ${choice===null?'':feedback(q,choice)}
    ${passed?`<a class="btn course-launch" href="${path(c,n===12?'quiz':n+1)}">${n===12?'Go to final quiz':'Continue to lesson '+(n+1)} ${icon('right',17)}</a>`
      :`<p class="check-hint">${choice===null?'Choose an answer to complete this lesson.':'Try another answer to finish the lesson.'}</p>`}`
}
function examScreen(c) {
  const p=progress[c.id],i=p.answers.length
  const q=c.exam[i]
  if(!q) return results(c,p)
  return `${crumb(c,'Final quiz')}
    <div class="exam-box">
      <div class="learn-kicker">${icon('award',19)} ${c.title} · Final quiz</div>
      <div class="exam-count">Question ${i+1} of ${c.exam.length} ${track(i+(picked!==null?1:0),c.exam.length)}</div>
      <h1>${esc(q.question)}</h1>
      ${answers(q,picked,true)}
      ${picked===null?'':`${feedback(q,picked)}
      ${picked!==q.answer?`<p class="correct-copy">Correct answer <strong>${esc(q.choices[q.answer])}</strong></p>`:''}
        <button class="btn course-launch" data-exam="next">${i===c.exam.length-1?'View results':'Next question'} ${icon('right',17)}</button>`}
    </div>`
}
function results(c,p) {
  const total=score(c,p.answers), count=c.exam.length
  const state=status(c,p)
  const next=courses.find(other=>other!==c&&!status(other,progress[other.id]).finished)
  return `${crumb(c,'Quiz results')}
    <div class="exam-box result-box">
      <div class="learn-kicker">${icon('award',19)} ${c.title} · ${state.all?'Course complete':'Quiz complete'}</div>
      <h1>${total} / ${count}</h1>
      <p class="learn-note">${total===count?'You answered every question correctly.':'Review the answers below and revisit the lessons you missed.'} Best score ${p.best}/${count}.</p>
      <div class="course-actions">
        ${!state.all?launch(c):next?`<a class="btn course-launch" href="${path(next)}">Explore ${next.title} ${icon('right',16)}</a>`:`<a href="#courses" class="btn course-launch">All courses ${icon('right',16)}</a>`}
        <button class="btn" data-exam="retry">${icon('replay',16)} Retake quiz</button>
      </div>
      <h2>Answer review</h2>
      ${c.exam.map((q,i)=>{
        const correct=p.answers[i]===q.answer
        return `<details class="review-question${correct?'':' missed'}" ${correct?'':'open'}>
          <summary>${icon(correct?'check':'x',17)}<span>${esc(q.question)}</span>${icon('chev',16)}</summary>
          ${correct?'':`<p>Your answer was “${esc(q.choices[p.answers[i]])}”.</p>`}
          <p><strong>${esc(q.choices[q.answer])}</strong> ${esc(q.why)}</p>
          <a href="${path(c,q.lesson)}">Lesson ${q.lesson} · ${esc(c.lessons[q.lesson-1].title)} ${icon('next',14)}</a>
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
