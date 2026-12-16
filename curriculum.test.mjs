import test from 'node:test'
import assert from 'node:assert/strict'
import { courses, totalLessons, findPage, lessonPath, restore, status, score } from './curriculum.js'
import { byId, EXAMPLES } from './library.js'

function checkQuestion(q) {
  assert.ok(q.question.length>10 && q.why.length>10)
  assert.equal(new Set(q.choices).size,3)
  assert.equal(q.choices.length,3)
  assert.ok(Number.isInteger(q.answer) && q.answer>=0 && q.answer<3)
}

test('Three beginner courses, each with 12 illustrated lessons and a six-question review',()=>{
  assert.deepEqual(courses.map(c=>c.id),['day-trading','crypto','meme-coins'])
  assert.equal(totalLessons,36)
  const questions=new Set()
  for(const course of courses){
    assert.equal(course.modules.length,4)
    assert.ok(course.modules.every(m=>m.lessons.length===3))
    assert.equal(course.lessons.length,12)
    assert.equal(course.exam.length,6)
    assert.ok(course.sources.length>=3)
    for(const source of course.sources) assert.equal(new URL(source.url).protocol,'https:')
    for(const [i,l] of course.lessons.entries()){
      assert.ok(l.goal && l.title && l.caption && l.takeaway)
      assert.equal(l.steps.length,2)
      assert.ok(l.steps.every(step=>step.title && step.text))
      assert.ok(l.example>=0 && l.example<EXAMPLES)
      assert.ok(byId.get(l.sheet).study(l.example).svg.includes('<svg'))
      assert.equal(findPage(lessonPath(course,i+1)).lesson,l)
      checkQuestion(l.quiz)
      questions.add(l.quiz.question)
    }
    for(const q of course.exam){
      checkQuestion(q)
      assert.ok(course.lessons[q.lesson-1])
      questions.add(q.question)
    }
    assert.equal(score(course,course.exam.map(q=>q.answer)),6)
    assert.equal(score(course,course.exam.map(q=>(q.answer+1)%3)),0)
  }
  assert.equal(questions.size,54)
})
test('Open an outline, resume at an unfinished lesson, or review results',()=>{
  assert.equal(findPage('').kind,'hub')
  assert.equal(findPage('#course/missing/2').kind,'hub')
  for(const c of courses) {
    const p=restore(c,null)
    assert.equal(findPage(lessonPath(c,13)).kind,'overview')
    assert.equal(findPage(lessonPath(c,'quiz')).kind,'exam')
    assert.equal(status(c,p).href,lessonPath(c,1))
    p.last=4
    assert.equal(status(c,p).href,lessonPath(c,4))
    p.done=[1,2,4]
    assert.equal(status(c,p).href,lessonPath(c,3))
    p.done=c.lessons.map((_,i)=>i+1)
    assert.equal(status(c,p).href,lessonPath(c,'quiz'))
    assert.ok(!status(c,p).finished)
    p.answers=c.exam.map(q=>q.answer)
    p.best=6
    assert.ok(status(c,p).finished)
    assert.deepEqual(restore(c,JSON.parse(JSON.stringify(p))),p)
    assert.equal(status(c,p).title,'View results')
    p.answers=[]
    assert.equal(status(c,p).title,'Resume quiz')
    assert.equal(status(c,p).href,lessonPath(c,'quiz'))
    assert.equal(restore(c,p).best,6)
  }
})
test('Ignore malformed or stale progress without losing valid completions',()=>{
  const p=restore(courses[0],{last:900,done:[1,1,4,18,'x'],answers:[0,2,7],best:10})
  assert.deepEqual(p,{last:1,done:[1,4],answers:[0,2],best:null})
})
