// Drawings for the course pages. The prices come from the lessons, and
// plates.test.mjs checks that every pattern meets the definition in its sheet.
import { byId } from './library.js'

const n=v=>Math.round(v*10)/10
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const rows=(id,i=0)=>byId.get(id).study(i).rows
const count=s=>Number(String(s).replace(/[^\d.]/g,''))
const usd=v=>'$'+v.toFixed(2)
const text=(x,y,value,cls='',anchor='start')=>`<text x="${n(x)}" y="${n(y)}" class="${cls}" text-anchor="${anchor}">${esc(value)}</text>`
const line=(x1,y1,x2,y2,cls)=>`<path class="${cls}" d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}"/>`
const drawing=(w,h,label,body,cls='')=>`<svg class="drawing ${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">${body}</svg>`
export const sheetLink=(id,label,i=0)=>`<a href="#sheet/${id}/${i+1}" data-sheet="${id}" data-case="${i}">${label}</a>`

// Bars are [open, high, low, close].
function candle(x,width,bar,y,cls='') {
  const [o,h,l,c]=bar
  const top=y(Math.max(o,c)), height=Math.max(2,Math.abs(y(o)-y(c)))
  return `<g class="${c>=o?'up':'down'} ${cls}"><path d="M${n(x)} ${n(y(h))}V${n(y(l))}"/><rect x="${n(x-width/2)}" y="${n(top)}" width="${n(width)}" height="${n(height)}"/></g>`
}

const fall=[[108,111,95,98],[98,101,84,87],[87,90,73,76],[76,79,62,65]]
const turns=[
  {after:'fall',id:'hammer',name:'Hammer',size:1,text:'Lower wick at least twice the body, almost nothing above it.',
    bars:[...fall,[60,67,40,66]]},
  {after:'fall',id:'bullish-engulfing',name:'Bullish engulfing',size:2,text:'The green body covers the whole red body.',
    bars:[...fall.slice(0,3),[75,78,63,66],[62,84,59,81]]},
  {after:'fall',id:'piercing-line',name:'Piercing line',size:2,text:'Opens under the red low, closes past the middle of its body.',
    bars:[...fall.slice(0,3),[76,79,52,56],[48,74,45,71]]},
  {after:'fall',id:'morning-star',name:'Morning star',size:3,text:'Long red, small body below it, then green past the red middle.',
    bars:[...fall.slice(0,2),[87,90,58,62],[50,57,44,54],[58,84,56,81]]},
]
// Each bearish shape is the same drawing upside down.
const flip=([o,h,l,c])=>[150-o,150-l,150-h,150-c]
const mirror=[
  ['shooting-star','Shooting star','Upper wick at least twice the body, almost nothing below it.'],
  ['bearish-engulfing','Bearish engulfing','The red body covers the whole green body.'],
  ['dark-cloud-cover','Dark cloud cover','Opens over the green high, closes past the middle of its body.'],
  ['evening-star','Evening star','Long green, small body above it, then red past the green middle.'],
]
export const reversals=[...turns,...mirror.map(([id,name,text],i)=>({after:'rise',id,name,text,size:turns[i].size,bars:turns[i].bars.map(flip)}))]

function reversal(p) {
  const y=v=>6+(112-v)*1.32
  return drawing(150,110,`${p.name} after a ${p.after}`,
    p.bars.map((bar,i)=>candle(19+i*28,16,bar,y,i<5-p.size?'lead':'')).join(''))
}
export function patternTable() {
  return ['fall','rise'].map(after=>`<div class="shape-row"><h4>After a ${after}</h4>
    ${reversals.filter(p=>p.after===after).map(p=>`<a class="shape" href="#sheet/${p.id}/1" data-sheet="${p.id}">
      ${reversal(p)}<b>${p.name}</b><span>${p.text}</span></a>`).join('')}</div>`).join('')
}

// One candle each, same units as above. A body of zero is still drawn as a thin line.
export const singles=[
  {id:'doji',name:'Doji',text:'Opens and closes at the same price.',bar:[75,97,52,75]},
  {id:'spinning-top',name:'Spinning top',text:'Both wicks longer than the body.',bar:[70,97,51,80]},
  {id:'bullish-marubozu',name:'Marubozu',text:'All body, no wicks.',bar:[52,97,52,97]},
]
export function singleShapes() {
  return `<div class="singles">${singles.map(p=>`<a class="shape" href="#sheet/${p.id}/1" data-sheet="${p.id}">
    ${drawing(40,72,p.name,candle(20,18,p.bar,v=>4+(100-v)*1.3))}<b>${p.name}</b><span>${p.text}</span></a>`).join('')}</div>`
}

// Lesson 2: the boxed green candle, and the red one readers sketch afterwards.
export const anatomyBars={green:[101.91,104.79,101.14,103.61],red:[21,22,19,20]}
export function anatomy() {
  function labelled(x,bar,side) {
    const [o,h,l,c]=bar, y=p=>20+(h-p)/(h-l)*196
    const edge=20*side
    const tag=(price,name,from)=>line(x+from,y(price),x+44*side,y(price),'leader')
      +text(x+50*side,y(price)-1,name,'strong',side>0?'start':'end')
      +text(x+50*side,y(price)+15,usd(price),'figure',side>0?'start':'end')
    return candle(x,38,bar,y,'big')+tag(h,'High',3*side)+tag(c,'Close',edge)+tag(o,'Open',edge)+tag(l,'Low',3*side)
  }
  return drawing(340,240,'A green candle opens at $101.91, reaches $104.79, dips to $101.14 and closes at $103.61. A red candle opens at $21, reaches $22, dips to $19 and closes at $20.',
    labelled(132,anatomyBars.green,-1)+labelled(208,anatomyBars.red,1))
}

// Lesson 11 drawn bar by bar. The target, entry and stop come from its sheet.
const levels=Object.fromEntries(rows('risk-reward',2).map(([name,price])=>[name.toLowerCase(),count(price)]))
export const plan={support:24.5,trigger:24.95,...levels,bars:[
  [25.42,25.5,25.28,25.33],[25.33,25.38,25.08,25.12],[25.12,25.21,24.92,24.97],[24.97,25.02,24.7,24.74],
  [24.74,24.8,24.49,24.58],[24.58,24.76,24.53,24.73],[24.73,24.92,24.69,24.88],[24.88,24.95,24.8,24.84],
  [24.84,24.9,24.66,24.69],[24.69,24.75,24.55,24.6],[24.6,24.82,24.57,24.79],[24.79,24.94,24.74,24.86],
  [24.86,24.89,24.62,24.65],[24.65,24.7,24.48,24.55],[24.55,24.78,24.54,24.75],[24.75,25.03,24.72,24.99],
  [25,25.21,24.93,25.16],[25.16,25.34,25.1,25.3],[25.3,25.36,25.12,25.17],[25.17,25.29,25.08,25.25],
  [25.25,25.58,25.22,25.54],[25.54,25.72,25.47,25.66],[25.66,25.7,25.42,25.49],[25.49,25.83,25.46,25.79],
  [25.79,26.08,25.74,26.02],[26.02,26.1,25.88,25.95],[25.95,26.3,25.92,26.24]
],signal:15,retest:13}
function planDrawing(w,h,narrow,keyed) {
  const right=narrow?62:116, left=6, step=(w-left-right)/plan.bars.length
  const x=i=>left+step*(i+.5), y=p=>14+(26.4-p)/(26.4-24.28)*(h-28)
  const start=x(plan.signal+1)-step/2, end=w-right
  const {support,trigger,entry,stop,target}=plan
  const tag=(price,name,cls,dy=0)=>text(end+7,y(price)+dy+(narrow?-1:5),narrow?name:`${name} ${usd(price)}`,'strong '+cls)+(narrow?text(end+7,y(price)+dy+14,usd(price),'figure '+cls):'')
  const key=(i,price,number)=>`<g class="key"><circle cx="${n(x(i))}" cy="${n(y(price))}" r="10"/>${text(x(i),y(price)+4.5,number,'','middle')}</g>`
  let body=''
  for(let p=24.5;p<26.4;p+=.25) body+=line(left,y(p),end,y(p),'grid')
  body+=`<rect class="gain" x="${n(start)}" y="${n(y(target))}" width="${n(end-start)}" height="${n(y(entry)-y(target))}"/>`
    +`<rect class="loss" x="${n(start)}" y="${n(y(entry))}" width="${n(end-start)}" height="${n(y(stop)-y(entry))}"/>`
    +`<rect class="marker" x="${left}" y="${n(y(support+.04))}" width="${n(start-left)}" height="${n(y(support-.04)-y(support+.04))}"/>`
    +line(left,y(trigger),start,y(trigger),'dash')
    +line(start,y(target),end,y(target),'level gain-line')+line(start,y(entry),end,y(entry),'level')+line(start,y(stop),end,y(stop),'level loss-line')
    +plan.bars.map((bar,i)=>candle(x(i),step*.62,bar,y)).join('')
    +tag(target,'Target','up-text')+tag(entry,'Buy','')+tag(stop,'Stop','down-text')
    +(keyed?key(4,24.36,1)+key(9.5,25.08,2)+key(plan.signal,25.17,3)+key(20,24.58,4)+key(21,26.12,5):'')
  return drawing(w,h,`A simulated stock chart. Price turns up twice near ${usd(support)}, closes above ${usd(trigger)}, is bought at ${usd(entry)} and reaches the ${usd(target)} target. The stop sits at ${usd(stop)}.`,body,narrow?'narrow':'wide')
}
export function tradePlan(keyed=true) {
  const {support,trigger,entry,stop,target}=plan
  const risk=entry-stop, gain=target-entry
  return {
    chart:planDrawing(720,372,false,keyed)+planDrawing(350,330,true,keyed),
    steps:[
      `Price turns up near ${usd(support)} twice. That floor is support.`,
      `Two rallies stall just under ${usd(trigger)}.`,
      `Price then closes above ${usd(trigger)}. That was the rule, so buy at ${usd(entry)}.`,
      `The stop goes under support at ${usd(stop)}. A sale there loses ${usd(risk)} a share.`,
      `The target is ${usd(target)}, a gain of ${usd(gain)} or ${(gain/risk).toFixed(1)} times the risk.`,
    ]}
}
export function shareSizes() {
  const data=rows('position-sizing').map(([,cost,units])=>[cost,count(units)])
  const most=Math.max(...data.map(d=>d[1]))
  return `<table class="sizes"><thead><tr><th scope="col">Loss per share</th><th scope="col">Shares</th></tr></thead><tbody>${data.map(([cost,units])=>
    `<tr${units===54?' class="marked"':''}><td>${cost}</td><td><i style="width:${n(units/most*100)}%"></i><span>${units}</span></td></tr>`).join('')}</tbody></table>`
}

// Crypto lessons 7, 9 and 2.
export function bookTable() {
  const data=rows('walking-the-book').map(r=>r.slice(0,3).map(count))
  const most=Math.max(...data.map(r=>r[1]))
  return `<table class="book"><thead><tr><th scope="col">Price</th><th scope="col">For sale</th><th scope="col">You buy</th></tr></thead><tbody>${data.map(([price,offered,filled])=>
    `<tr${price===10.02?' class="limit"':''}><td>${usd(price)}</td><td><span class="lot" style="width:${n(offered/most*82)}%"><i style="width:${n(filled/offered*100)}%"></i></span>${offered}</td><td>${filled||'none'}</td></tr>`).join('')}</tbody></table>`
}
export function receipt() {
  const list=[['Buy 100 tokens at $2.00','$200.00'],['Buying fee, 0.10%','$0.20'],['You paid','$200.20','sum'],
    ['Sell all 100 at $2.00','$200.00'],['Selling fee, 0.15%','−$0.30'],['You got back','$199.70','sum'],['Result at the same price','−$0.50','total']]
  return `<table class="receipt"><tbody>${list.map(([name,amount,cls=''])=>`<tr class="${cls}"><th scope="row">${name}</th><td>${amount}</td></tr>`).join('')}</tbody></table>`
}
export function approvals() {
  const data=rows('token-approvals'), top=800
  return `<div class="limits">${data.map(([app,allowed,covered])=>`<div><b>App ${app}</b><span><i style="width:${count(allowed)/top*100}%"></i><i class="reach" style="width:${count(covered)/top*100}%"></i></span><em>${allowed}</em></div>`).join('')}
    <p style="--at:${300/top*100}%"><span>300 in the wallet</span></p></div>`
}

// Meme coin lessons 4, 1, 6, 8 and 9.
const holders=rows('holder-concentration').map(r=>[r[0],count(r[2])])
function holderBar() {
  return `<div class="holders" role="img" aria-label="${holders.map(([name,share])=>name+' '+share+'%').join(', ')}">${holders.map(([,share],i)=>`<span class="h${i}" style="width:${share}%">${share}%</span>`).join('')}</div>`
}
function postDots() {
  let body=''
  for(let a=0;a<31;a++) for(let p=0;p<9;p++) body+=`<circle cx="${5+a*10}" cy="${6+p*10}" r="3.4"${p?'':' class="first"'}/>`
  return drawing(310,92,'31 columns of nine dots. Each column is one author and each dot is one post.',body,'dots')
}
function steps(list,most,label) {
  return `<div class="amounts" role="img" aria-label="${esc(label)}">${list.map(([value,name],i)=>`<div><i style="width:${n(value/most*50)}%" class="${i===list.length-1?'last':''}"></i><span>${name}</span></div>`).join('')}</div>`
}
function salesByHour() {
  const data=rows('unsellable-tokens').map(r=>r.map(count))
  const body=data.map(([hour,,tried,sold],i)=>{
    const x=8+i*61, h=v=>v*1.55
    return `<rect class="tried" x="${x}" y="${n(80-h(tried))}" width="40" height="${n(h(tried))}"/>${sold?`<rect class="sold" x="${x}" y="${n(80-h(sold))}" width="40" height="${n(h(sold))}"/>`:''}
      ${text(x+20,97,'Hour '+hour,'figure','middle')}`
  }).join('')
  return drawing(310,102,'Sale attempts by hour: 26, 46, 17, 35 and 10. Only 22 went through, all in the first hour.',body+line(2,80,308,80,'axis'),'hours')
}
export const checks=[
  {lesson:4,ask:'Who holds it?',draw:holderBar,read:'One address holds 24% and the top ten hold 46%. Find out whether the big one is an exchange or a person.'},
  {lesson:1,ask:'How many people are talking?',draw:postDots,read:'279 posts came from 31 authors, nine each. Posts aren’t buyers.'},
  {lesson:6,ask:'What does moving it cost?',draw:()=>steps([[1000,'1,000 bought'],[980,'980 after 2% buy fee'],[901.6,'901.6 after 8% sell fee']],1000,'1,000 tokens become 980, then 901.6'),read:'9.84% is gone before the price moves at all.'},
  {lesson:8,ask:'What would the whole sale bring in?',draw:()=>steps([[500,'$500 on screen'],[487.8,'$487.80, full pool'],[380.95,'$380.95, 92% pulled out']],500,'A holding shown as $500 sells for $487.80, or $380.95 after most of the pool is withdrawn'),read:'The displayed price can stay the same while the pool behind it empties.'},
  {lesson:9,ask:'Has anyone sold lately?',draw:salesByHour,read:'Outlines are attempts, solid is sold. After hour one, all 108 attempts failed.'},
]
