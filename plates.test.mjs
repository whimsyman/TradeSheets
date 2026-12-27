import test from 'node:test'
import assert from 'node:assert/strict'
import { byId } from './library.js'
import { courses } from './curriculum.js'
import { anatomyBars, bookTable, checks, patternTable, plan, receipt, reversals, singles, tradePlan } from './plates.js'

const top=([o,,,c])=>Math.max(o,c), bottom=([o,,,c])=>Math.min(o,c)
const body=b=>top(b)-bottom(b), upper=b=>b[1]-top(b), lower=b=>bottom(b)-b[2]
const middle=b=>(b[0]+b[3])/2, green=b=>b[3]>b[0]
const drawn=id=>{
  const p=reversals.find(p=>p.id===id)
  // Read the bearish shapes upside down, so both sides share one definition.
  const bars=p.after==='fall'?p.bars:p.bars.map(([o,h,l,c])=>[-o,-l,-h,-c])
  return {lead:bars.slice(0,-p.size),set:bars.slice(-p.size)}
}
test('Every bar has its high at the top and its low at the bottom',()=>{
  for(const b of [...reversals.flatMap(p=>p.bars),...singles.map(p=>p.bar),...Object.values(anatomyBars),...plan.bars]) {
    assert.ok(upper(b)>=0&&lower(b)>=0,b.join())
  }
})
test('Reversal shapes follow a fall or a rise and link to their own sheet',()=>{
  assert.equal(reversals.length,8)
  for(const p of reversals) {
    const {lead}=drawn(p.id)
    assert.ok(lead.length>=2&&lead.every((b,i)=>!green(b)&&(!i||b[3]<lead[i-1][3])),p.id)
    assert.equal(byId.get(p.id).bias,p.after==='fall'?'Bullish':'Bearish')
    assert.ok(patternTable().includes(`#sheet/${p.id}/1`))
  }
  for(const p of singles) assert.ok(byId.has(p.id))
})
test('Each drawn shape meets its definition',()=>{
  for(const id of ['hammer','shooting-star']) {
    const [b]=drawn(id).set
    assert.ok(body(b)>0&&lower(b)>=2*body(b)&&upper(b)<=body(b)/2,id)
  }
  for(const id of ['bullish-engulfing','bearish-engulfing']) {
    const [a,b]=drawn(id).set
    assert.ok(!green(a)&&green(b)&&b[0]<a[3]&&b[3]>a[0],id)
  }
  for(const id of ['piercing-line','dark-cloud-cover']) {
    const [a,b]=drawn(id).set
    assert.ok(!green(a)&&green(b)&&b[0]<a[2]&&b[3]>middle(a)&&b[3]<a[0],id)
  }
  for(const id of ['morning-star','evening-star']) {
    const [a,b,c]=drawn(id).set
    assert.ok(!green(a)&&green(c)&&body(b)<body(a)/3&&top(b)<bottom(a)&&bottom(c)>top(b)&&c[3]>middle(a),id)
  }
  const [doji,spinning,marubozu]=singles.map(p=>p.bar)
  assert.equal(body(doji),0)
  assert.ok(upper(spinning)>body(spinning)&&lower(spinning)>body(spinning)&&body(spinning)>0)
  assert.ok(upper(marubozu)===0&&lower(marubozu)===0&&green(marubozu))
})
test('The marked-up trade follows the plan in day trading lesson 11',()=>{
  const {bars,support,trigger,entry,stop,target,signal,retest}=plan
  const lesson=courses[0].lessons[10]
  const words=lesson.steps.map(s=>s.text).join(' ')
  for(const price of [support,trigger,stop,target]) assert.ok(words.includes('$'+price.toFixed(2)),price)
  assert.deepEqual([entry,stop,target],[25,24.4,26.26])
  const lows=bars.slice(0,signal).filter(b=>b[2]<=support+.02)
  assert.equal(lows.length,2)
  assert.ok(bars[retest][2]<=support+.02&&retest<signal)
  assert.ok(bars.slice(retest,signal).every(b=>b[3]<=trigger)&&bars[signal][3]>trigger)
  assert.equal(bars[signal+1][0],entry)
  assert.ok(bars.every(b=>b[2]>stop))
  assert.ok(bars.slice(0,-1).every(b=>b[1]<target)&&bars.at(-1)[1]>=target)
  assert.ok(tradePlan().steps.at(-1).includes('$1.26 or 2.1 times'))
})
test('Figures in the tables match the sheets they came from',()=>{
  const candle=byId.get('candle-anatomy').study(0).rows.find(r=>r[0]==='First')
  const [open,high,low,close]=anatomyBars.green
  assert.deepEqual(candle.slice(1),[open.toFixed(2),low.toFixed(2)+' – '+high.toFixed(2),close.toFixed(2)])
  assert.match(courses[0].lessons[1].takeaway,/\$21 open, a \$20 close, a \$22 high and a \$19 low/)
  assert.deepEqual(anatomyBars.red,[21,22,19,20])
  assert.match(byId.get('exit-plan-breakeven').study(0).rows.find(r=>r[0]==='$2').at(-1),/0\.50/)
  assert.equal((200*.9985-200*1.001).toFixed(2),'-0.50')
  assert.ok(receipt().includes('$199.70')&&bookTable().includes('$10.10'))
  const posts=byId.get('hype-check').study(0).rows.at(-1)
  assert.equal(Number(posts[1]),31*9)
  assert.equal(Number(posts[2]),31)
  const hours=byId.get('unsellable-tokens').study(0).rows
  assert.deepEqual(hours.map(r=>Number(r[2])),[26,46,17,35,10])
  assert.deepEqual(hours.map(r=>Number(r[3])),[22,0,0,0,0])
  assert.equal(byId.get('rug-pull-risk').study(0).rows[1][2],'$380.95')
  assert.deepEqual(byId.get('transfer-fees').study(0).rows.map(r=>r[2]),['1,000','980','901.6'])
  for(const check of checks) {
    assert.ok(courses[2].lessons[check.lesson-1])
    assert.doesNotMatch(check.draw(),/NaN|undefined/)
  }
})
