import * as day from './course-day.js'
import * as crypto from './course-crypto.js'
import * as meme from './course-meme.js'

export const courses=[
  {id:'day-trading',title:'Day Trading',symbol:'candles',...day,
    intro:'Read stock charts, spot a setup and plan your first paper trade from start to finish.'},
  {id:'crypto',title:'Crypto Trading',symbol:'coin',...crypto,
    intro:'Learn how coins and wallets work, read a price quote and see what a trade really costs.'},
  {id:'meme-coins',title:'Meme Coins',symbol:'meme',...meme,
    intro:'Look past the hype, spot warning signs and check if you could actually sell a token.'}
].map(course=>({
  ...course,
  lessons:course.modules.flatMap((section,module)=>section.lessons.map(lesson=>({...lesson,module})))
}))

export const totalLessons=courses.reduce((sum,c)=>sum+c.lessons.length,0)
export const lessonPath=(c,part='')=>'#course/'+c.id+(part?'/'+part:'')

export function findPage(hash='') {
  const [,slug,segment]=hash.split('/')
  const course=courses.find(c=>c.id===slug)
  if(!course) return {kind:'hub'}
  if(segment==='quiz') return {kind:'exam',course}
  const number=Number(segment)
  if(!Number.isInteger(number) || number<1 || number>course.lessons.length) return {kind:'overview',course}
  return {kind:'lesson',course,number,lesson:course.lessons[number-1]}
}

// Only keep answers that still match this version of the curriculum.
export function restore(course,raw) {
  const completed=course.lessons.map((_,i)=>i+1).filter(n=>Array.isArray(raw?.done)&&raw.done.includes(n))
  const answers=[]
  for(const [i,q] of course.exam.entries()) {
    const a=raw?.answers?.[i]
    if(!Number.isInteger(a)||a<0||a>=q.choices.length) break
    answers.push(a)
  }
  const last=raw?.last
  return {done:completed,answers,
    best:Number.isInteger(raw?.best)&&raw.best>=0&&raw.best<=course.exam.length?raw.best:null,
    last:Number.isInteger(last)&&last>=1&&last<=course.lessons.length?last:1}
}

export function status(c,p) {
  const done=p.done.length
  const all=done===c.lessons.length
  const finished=all&&p.best!==null
  const retaking=(p.best!==null||p.answers.length>0)&&p.answers.length<c.exam.length
  const unanswered=c.lessons.findIndex((_,i)=>!p.done.includes(i+1))+1
  const next=!p.done.includes(p.last)?p.last:unanswered
  const path=all||retaking?'quiz':next
  const title=retaking?'Resume quiz':finished?'View results':all?'Take final quiz':(done||p.last>1)?'Continue course':'Start course'
  return {done,all,finished,href:lessonPath(c,path),title}
}
export const score=(course,answers)=>course.exam.filter((q,i)=>answers[i]===q.answer).length
