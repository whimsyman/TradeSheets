import { calculate, stopLevel } from './planner-model.js'
import { priceChart } from './planner-chart.js'
import { icon } from './icons.js'
import { byId } from './library.js'

const root=document.querySelector('#planner-view')
const $=q=>root.querySelector(q)
const examples={
  crypto:[
    { title:'Breakout retest',pattern:'retest',entry:100,low:97,t1:106,t2:112,buffer:1,
      signal:'Mark the old range high. Wait for a close above it, a pullback that holds the level, then a close above the retest candle’s high.',
      cancel:'If price closes back inside the old range before the trigger, the breakout has lost its support. Pass on that setup.',
      ref:'entry-retest' },
    { title:'Support bounce',pattern:'bounce',entry:42,low:40,t1:45.5,t2:49,buffer:.75,
      signal:'Find support that held on separate tests. Look for a rejection wick, then a higher low and a close above the bounce high.',
      cancel:'If each rebound gets smaller and price starts closing under support, the bounce idea no longer fits.',
      ref:'entry-reclaim' },
    { title:'Late breakout',pattern:'spike',entry:248,low:226,t1:250,t2:255,buffer:1,
      signal:'A vertical run can leave very little upside before the next area of selling. Compare the remaining room with the distance back to the base.',
      cancel:'An untested spike leaves no nearby support. Wait for a base or a retest instead of inventing a closer stop.',
      ref:'entry-room',warning:'Late entry example. The next resistance is close, while the nearest tested floor sits far below.' }
  ],
  'meme-coins':[
    { title:'Support reclaim',pattern:'reclaim',entry:.000012,low:.000011,t1:.000015,t2:.000018,buffer:2,
      signal:'Watch for a dip through support followed by a close back above it. The next test should hold, with independent buyers and real sells going through.',
      cancel:'If the rebound depends on one wallet, sell quotes disappear or a second test fails, discard the setup.',
      ref:'entry-reclaim' },
    { title:'Hype spike',pattern:'spike',entry:.0000048,low:.0000036,t1:.00000495,t2:.0000054,buffer:3,
      signal:'Separate social attention from executable demand. Compare unique buyers, recent successful sells and the depth near the quoted price.',
      cancel:'A sharp move driven by a small group of wallets can reverse into almost no bids. Without a tested base, there is no clear invalidation level.',
      ref:'entry-fomo',warning:'Hype spike. A higher quoted price can still leave a loss once fees and slippage are included.' },
    { title:'Exit blocked',pattern:'drained',entry:.00085,low:.00075,t1:.0011,t2:.0015,buffer:4,
      signal:'A bounce means little if holders cannot exit. Check for recent independent sells, withdrawal of pool liquidity, token restrictions and extreme transfer fees.',
      cancel:'This example assumes no viable sell route. Discard the setup. Retrying failed swaps can burn additional network fees.',
      ref:'entry-sellability',warning:'No usable exit in this example. A stop cannot protect a position that cannot be sold. The other outcomes are hypothetical comparisons only.' }
  ]
}
const outcomes=[
  ['plan','Price levels'],['both','Both targets'],['partial','Partial sale'],['stop','Stop hit'],['gap','Gap down'],['blocked','No exit']
]
const urls=[
 ['CME Group · Position sizing','https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size'],
 ['Schwab · Planning exits','https://www.schwab.com/learn/story/pyramiding-how-to-scale-and-out-trade'],
 ['Coinbase · Order behavior','https://help.coinbase.com/en/coinbase/trading-and-funding/advanced-trade/order-types'],
 ['Uniswap · Slippage','https://support.uniswap.org/hc/en-us/articles/8643794102669-Price-Impact-vs-Price-Slippage'],
 ['Uniswap · Unsellable tokens','https://support.uniswap.org/hc/en-us/articles/17523088290573-Unsellable-token-scams']
]
const number=(n,digits=7)=>n.toLocaleString('en-US',{maximumSignificantDigits:digits})
const quantity=n=>n<1e-7||n>=1e12?n.toExponential(5):number(n,7)
const quantityLabel=n=>n<1e-8||n>=1e9?n.toExponential(4):number(n,6)
const price=n=>'$'+(n<1e-12||n>=1e12?n.toExponential(7):number(n,10))
const money=n=> {
  const a=Math.abs(n)
  if (a>1e10) return '$'+a.toExponential(4)
  return a>0&&a<.005?'<$0.01':'$'+a.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
}
const pnl=n=>{
  if(Math.abs(n)<1e-10) return '$0.00'
  const sign=n>0?'plus':'minus'
  return `<span class="${sign}">${n>0?'+':'−'}${money(n)}</span>`
}
const field=(key,title,unit='$',extra='')=>`<label class="pl-field">${title}
  <span class="pl-input">${unit==='$'?'$':''}<input inputmode="decimal" type="text" id="pl-${key}" name="${key}" aria-label="${title}" autocomplete="off" spellcheck="false" ${extra}>${unit==='%'?'%':''}</span></label>`
const readValue=s=>/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s.trim()) ? Number(s) : NaN
const getValues=()=>({...Object.fromEntries([...root.querySelectorAll('input[name]')].map(el=>[el.name,readValue(el.value)])),manual})
const sheetLink=id=>byId.has(id)?`<a class="pl-sheet" href="#sheet/${id}/1" data-sheet="${id}">${byId.get(id).title} ${icon('up',13)}</a>`:''
const cleanNumber=n=>Number(n.toPrecision(12)).toString()
let mode='', index=0, manual=false, outcome='plan', scenario, frame=''
const drafts=new Map()
const draftKey=()=>mode+'/'+index
function remember(){
  if(!scenario) return
  const fields=[...root.querySelectorAll('input[name]')].map(el=>[el.name,el.value])
  const checks=[...root.querySelectorAll('#pl-checks input')].map(el=>el.checked)
  drafts.set(draftKey(),{fields,checks,manual,outcome})
}
const isMeme=()=>mode==='meme-coins'
const plBtn=(key,label,ic)=>`<button type="button" data-pl="${key}">${ic?icon(ic,15):''}${label}</button>`
const heading=(title,extra='')=>`<div class="pl-head"><h2>${title}</h2>${extra}</div>`

function build() {
  const meme=isMeme()
  scenario=examples[mode][index]
  const draft=drafts.get(draftKey())
  outcome=scenario.pattern==='drained'?'blocked':'plan'
  manual=false
  frame=''
  root.innerHTML=`<div class="pl-intro"><div><h1>Trade planner</h1>
      <p>Try a spot trade on paper. Change the prices to see what you’d gain or lose after fees.</p></div>
    <div class="pl-tabs" role="group" aria-label="Planner market">
      <button data-mode="crypto" aria-pressed="${!meme}">Crypto</button>
      <button data-mode="meme-coins" aria-pressed="${meme}">Meme coins</button>
    </div></div>
  <div class="plan-layout pl-page">
    <section class="pl-map" aria-label="Price chart and trade summary">
      <div class="pl-head">
        <label class="setup-picker"><span id="pl-name">${scenario.title}</span> ${icon('chev',19)}
          <select aria-label="Example setup" id="pl-setup">${examples[mode].map((a,i)=>`<option value="${i}" ${i===index?'selected':''}>${a.title}</option>`).join('')}</select>
        </label>
        <span class="simulation">Simulated prices</span>
        ${plBtn('edit','Edit prices','edit')}
      </div>
      <div id="pl-graph" class="chart"></div>
      <div class="pl-paths" role="group" aria-label="Simulate an outcome">${outcomes.map(([k,title])=>`<button data-path="${k}">${title}</button>`).join('')}</div>
      <div id="pl-note" aria-live="polite"></div>
      <div id="pl-stats"></div>
      <div id="pl-signal"></div>
    </section>
    <section class="pl-inputs">
      ${heading('Trade details',plBtn('reset','Reset','replay'))}
      <div class="pl-form">
        <div class="pl-pair">${field('balance','Cash balance')}${field('risk','Risk budget','%')}</div>
        <div class="pl-divider"></div>
        <div class="pl-pair">${field('entry','Buy price')}${field('low','Recent swing low')}</div>
        <div class="pl-pair">${field('buffer','Buffer below low','%')}${field('stop','Stop-loss','$','readonly')}</div>
        <div class="pl-controls"><span id="stop-text">Low minus buffer</span>${plBtn('manual','Set stop manually')}</div>
        <div class="pl-divider"></div>
        <div class="pl-pair">${field('t1','Sell target 1')}${field('t2','Sell target 2')}</div>
        <div class="pl-controls"><span>Risk multiples</span>${plBtn('targets','Fill 1R and 3R targets')}</div>
        <div class="pl-split"><label for="pl-split">First sale <b id="pl-s1"></b></label><span>Final sale <b id="pl-s2"></b></span></div>
        <input id="pl-split" type="range" name="split" min="1" max="99" step="1" aria-label="Percent sold at first target">
        <div class="pl-divider"></div>
        <div class="pl-pair">${field('fee','Fee per side','%')}${field('slip','Slippage per side','%')}</div>
        <div id="pl-error" role="alert"></div>
        <p class="pl-caption">Prices are simulated. Edits last until you reload this tab. The planner never places orders.</p>
        <button data-pl="back-to-chart" class="btn primary">View updated chart ${icon('chart',16)}</button>
      </div>
    </section>
  </div>
  <div class="plan-layout pl-notes">
    <div>
      <section id="pl-results">
        ${heading('Compare exits')}
        <div id="pl-table"></div>
        <div class="pl-gap">${field('gapPct','Extra drop below stop','%')}<p>A stop is a trigger. A fast move can cause a worse fill, and a stop-limit order may never fill.</p></div>
      </section>
      <section class="pl-guide">
        ${heading('When to buy or sell','<a href="#entries-exits" class="all-guides">All guides '+icon('flat',15)+'</a>')}
        <div id="pl-rules"></div>
      </section>
    </div>
    <div class="pl-review">
      <section>${heading('Entry checklist')}
        <div id="pl-checks"></div>
      </section>
      <section class="pl-math">
        <details><summary>How the math works ${icon('chev',17)}</summary>
          <p>Risk budget = cash balance × risk percentage. Entry cost per token = buy price × (1 + slippage) × (1 + fee). Net sale proceeds per token = sell price × (1 − slippage) × (1 − fee).</p>
          <p>Divide the budget by the difference between entry cost and net proceeds at the stop. Cap units at the amount that fits the available cash. This assumes fractional tokens and no borrowing.</p>
          <p>One R equals the modeled dollar loss at the stop. The 1R and 3R button solves for prices that would return those multiples after costs if the entire position sold there. They illustrate the math. Check actual overhead resistance separately.</p>
          <p>Both targets assumes two separate fills in the selected proportions. The partial scenario leaves the original stop on the remaining tokens. Confirm order behavior after any partial sale. Some venues cancel linked orders.</p>
          <p>Actual trading costs, price impact, network charges, token taxes and rounding rules can change the result. This model applies only the fee and slippage estimates you enter.</p>
          ${urls.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ${icon('up',13)}</a>`).join('')}
        </details>
      </section>
    </div>
  </div>`
  observer.disconnect()
  observer.observe($('#pl-graph'))
  const values={balance:1000,risk:1,split:50,fee:meme?.5:.1,slip:meme?1.5:.1,gapPct:meme?40:10,...scenario}
  for(const el of root.querySelectorAll('input[name]')) el.value=values[el.name]??''
  const checks=[
    'I can name the price action that would confirm the entry and the level that would invalidate it.',
    'I checked the nearest overhead resistance and the room left after fees.',
    ...(meme?[
      'I checked the token address, holder concentration, control over minting and liquidity withdrawal.',
      'I found recent independent sells and a viable quote for the full exit size, including taxes and price impact.'
    ]:['I checked how much size the order book can absorb and which stop orders the venue supports.']),
    'I considered losing the entire purchase if the exit fails.'
  ]
  $('#pl-checks').innerHTML=checks.map(c=>`<label><input type="checkbox"><span>${c}</span></label>`).join('')+'<p id="pl-count"></p>'
  if(draft) {
    outcome=draft.outcome
    if(draft.manual) toggleStop(false)
    for(const [key,value] of draft.fields) $('#pl-'+key).value=value
    root.querySelectorAll('#pl-checks input').forEach((el,i)=>{ el.checked=draft.checks[i] })
  }
  updateChecks()
  render()
}
function updateChecks(){
  const available=root.querySelectorAll('#pl-checks input').length
  const n=root.querySelectorAll('#pl-checks input:checked').length
  $('#pl-count').textContent=n+'/'+available+' reviewed · '+(n===available?'Checks cannot guarantee a safe trade.':'Resolve open questions before entering.')
}
function clearChecks(){
  for(const item of root.querySelectorAll('#pl-checks input')) item.checked=false
  updateChecks()
}
function refreshChart(v,p) {
  const width=$('#pl-graph').clientWidth
  const size=width<430?'small':width<635?'medium':'wide'
  const key=JSON.stringify([v.entry,v.t1,v.t2,p.stop,v.low,v.manual,size,outcome,outcome==='gap'&&v.gapPct])
  if(key===frame) return
  const graph=$('#pl-graph')
  graph.classList.toggle('pl-animate',!graph.childElementCount)
  frame=key
  graph.innerHTML=priceChart(v,p,scenario.pattern,outcome,size)
}
function render(){
  const v=getValues()
  if(!manual) {
    const stop=stopLevel(v)
    $('#pl-stop').value=Number.isFinite(stop)&&stop>0&&v.buffer>=0?cleanNumber(stop):''
  }
  $('#pl-s1').textContent=v.split+'%'
  $('#pl-s2').textContent=(100-v.split)+'%'
  $('#pl-split').style.setProperty('--split',(v.split-1)/98*100+'%')
  const p=calculate(v)
  for(const el of root.querySelectorAll('[aria-invalid]')) {
    el.removeAttribute('aria-invalid')
    el.removeAttribute('aria-describedby')
  }
  root.classList.toggle('pl-has-error',!!p.error)
  for(const button of root.querySelectorAll('[data-path]')) {
    button.setAttribute('aria-pressed',String(outcome===button.dataset.path))
    button.disabled=!!p.error
  }
  $('[data-pl=targets]').disabled=!p.oneR
  if(p.error){
    frame=''
    const input=$('#pl-'+p.field)
    input.setAttribute('aria-invalid','true')
    input.setAttribute('aria-describedby','pl-error')
    const error=$('#pl-error')
    const row=input.closest('.pl-pair,.pl-gap')||input
    if(row.nextElementSibling!==error) row.after(error)
    error.textContent=p.error
    $('#pl-graph').innerHTML=`<div class="pl-invalid">${icon('alert',24)}${p.error}
      <button data-pl="fix">Edit ${input.getAttribute('aria-label').toLowerCase()} ${icon('edit',14)}</button></div>`
    for(const id of ['stats','note','table','signal']) {
      const el=$('#pl-'+id)
      // Reserve space during edits so a blank field never jumps away from the cursor.
      if(el.childElementCount) el.style.minHeight=el.offsetHeight+'px'
      el.replaceChildren()
    }
    $('#pl-table').textContent='Correct the highlighted field to compare exits.'
    $('#pl-rules').textContent='The notes will update when the trade details are complete.'
    return
  }
  if($('#pl-error').textContent) {
    $('#pl-error').textContent=''
    for(const id of ['stats','note','table','signal']) $('#pl-'+id).style.removeProperty('min-height')
  }
  refreshChart(v,p)
  const firstQty=quantity(p.units*v.split/100)
  const lastQty=quantity(p.units*(100-v.split)/100)
  const net=outcome==='plan'?p.both:outcome==='stop'?-p.loss:p[outcome]
  const caution=scenario.warning || (p.first<=0?'The first target does not cover costs. Review the break-even price.':p.rr<1?'The combined targets return less than the amount at risk. Check the room to resistance.':'')
  $('#pl-signal').innerHTML=`<p class="${caution?'caution':''}">
    <strong>${caution?'Reason to pause':'Entry trigger'}</strong> ${caution||scenario.signal}
    <button data-pl="guide">Read plan ${icon('chev',14)}</button></p>`
  const description={
    plan:`The plan sells ${v.split}% at the first target and ${100-v.split}% at the second.`,
    both:`${firstQty} tokens sell at ${price(v.t1)}, then ${lastQty} at ${price(v.t2)}.`,
    partial:`The first ${v.split}% sells at ${price(v.t1)}. The remaining ${100-v.split}% exits at the original stop.`,
    stop:`The stop triggers at ${price(p.stop)} before either target. The modeled fill is ${price(p.stop*(1-v.slip/100))} before the exit fee.`,
    gap:`The next available quote is ${price(p.gapPrice)}, ${v.gapPct}% below the stop. Fees and slippage still apply.`,
    blocked:'No buyer or usable sell route remains. With zero recovery, the loss is the full purchase cost.'
  }
  $('#pl-note').innerHTML=`<span>${description[outcome]}</span><strong>After costs ${pnl(net)}</strong>`
  const stats=[
    ['Position cost',money(p.cost),quantity(p.units)+' tokens'],
    ['Loss at stop',pnl(-p.loss),money(p.budget)+' budget'],
    ['Reward / risk',number(p.rr,4)+'R','Both targets filled'],
    ['Break-even','$'+quantityLabel(p.breakEven),'Full exit after costs']
  ]
  $('#pl-stats').innerHTML=stats.map(([label,value,note])=>`<div><span>${label}</span><strong>${value}</strong><small>${note}</small></div>`).join('')
  const cases=[
    ['both','Both targets',v.split+'% at target 1, '+(100-v.split)+'% at target 2',p.both],
    ['partial','Partial sale',v.split+'% at target 1, rest at stop',p.partial],
    ['stop','Stop first',price(p.stop)+' trigger',-p.loss],
    ['gap','Gap down',price(p.gapPrice)+' before costs',p.gap],
    ['blocked','No exit','Zero recovery',p.blocked]
  ]
  $('#pl-table').innerHTML=`<table aria-label="Trade outcomes"><thead><tr><th>Scenario</th><th>Sale assumption</th><th>Net result</th></tr></thead>
    <tbody>${cases.map(([key,label,desc,value])=>`<tr class="${key===outcome?'highlight':''}"><td><button data-sim="${key}">${label} ${icon('up',12)}</button></td><td>${desc}</td><td>${pnl(value)}</td></tr>`).join('')}</tbody></table>`
  const warnings=[]
  if(scenario.warning) warnings.push(scenario.warning)
  if(p.capped) warnings.push('Cash limit reached. This model uses the full balance, so the loss at the stop is below the specified budget.')
  if(p.first<=0) warnings.push('The first sell price does not cover the modeled round-trip costs. Check the break-even level.')
  if(p.rr<1) warnings.push('Even if both targets fill, the net result is below one planned stop loss. Check whether taking that risk fits the setup.')
  if(p.partial<-.005) warnings.push('Taking the first partial profit still leaves a net loss if the remainder stops out.')
  const stopRule=manual?
    `The manual trigger is ${price(p.stop)}. Compare it with the last defended low. A stop inside the usual price swings can trigger while the setup is still intact.`:
    `The recent swing low is ${price(v.low)}. A ${v.buffer}% buffer below it puts the stop at ${price(p.stop)}. Compare that distance with normal candle ranges and the spread. The example buffer is adjustable.`
  const steps=[
    ['When to consider a buy',scenario.signal+` The modeled buy at ${price(v.entry)} assumes the trigger has occurred. If price runs away, recalculate before chasing it.`,scenario.ref],
    ['Where the idea fails',stopRule+' If the stop needs more room, reduce size to keep the same budget.','exit-plan-swing-low'],
    ['Where to take profit',`Mark the first area where sellers previously took control, then the next higher swing high. Compare those levels with the targets at ${price(v.t1)} and ${price(v.t2)}. This example sells ${firstQty} tokens first and ${lastQty} at the second level. Check the remaining stop quantity after any partial fill.`,'exit-plan-scale-out'],
    ['When to skip it',scenario.cancel+' '+(isMeme()?'Verify actual sells, available pool depth and who can pull liquidity. A quoted market cap says little about the price available for your exit.':'A target multiple alone does not establish that price can reach it. Check for nearby sellers first.'),isMeme()?'entry-sellability':'entry-room']
  ]
  $('#pl-rules').innerHTML=(warnings.length?`<div class="pl-warning">${icon('alert',18)}<div>${warnings.map(w=>`<p>${w}</p>`).join('')}</div></div>`:'')
    +steps.map(([title,copy,ref],i)=>`<div class="pl-step"><b>0${i+1}</b><div><h3>${title}</h3><p>${copy}</p>${sheetLink(ref)}</div></div>`).join('')
}
function scrollToSection(selector){
  const section=$(selector)
  section.tabIndex=-1
  section.focus({preventScroll:true})
  section.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
function toggleStop(focus=true){
  manual=!manual
  $('#pl-stop').readOnly=!manual
  for(const key of ['low','buffer']) $('#pl-'+key).disabled=manual
  $('[data-pl=manual]').textContent=manual?'Use swing low':'Set stop manually'
  $('#stop-text').textContent=manual?'Direct stop price':'Low minus buffer'
  if(focus) {
    clearChecks()
    render()
    $(manual?'#pl-stop':'#pl-low').select()
  }
}
root.addEventListener('input',e=>{
  if(!e.target.name) return
  clearChecks()
  render()
})
root.addEventListener('change',e=>{
  if(e.target.id==='pl-setup') {
    remember()
    index=Number(e.target.value)
    build()
    $('#pl-setup').focus({preventScroll:true})
  } else if(e.target.type==='checkbox') updateChecks()
})
root.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  if(!btn||btn.disabled) return
  const t=btn.dataset
  if(t.mode && t.mode!==mode) {
    remember()
    mode=t.mode
    history.replaceState({},'', '#planner/'+mode)
    index=0
    build()
    $('[data-mode="'+mode+'"]').focus({preventScroll:true})
  }
  if(t.path||t.sim) {
    outcome=t.path||t.sim
    render()
    if(t.sim) scrollToSection('.pl-map')
  }
  if(t.pl==='reset') {
    drafts.delete(draftKey())
    build()
    $('[data-pl=reset]').focus({preventScroll:true})
  }
  if(t.pl==='guide') scrollToSection('.pl-guide')
  if(t.pl==='edit') scrollToSection('.pl-inputs')
  if(t.pl==='fix') $('[aria-invalid]').focus()
  if(t.pl==='manual') toggleStop()
  if(t.pl==='back-to-chart') scrollToSection('.pl-map')
  if(t.pl==='targets'){
    const p=calculate(getValues())
    if(!p.oneR) return
    $('#pl-t1').value=cleanNumber(p.oneR)
    $('#pl-t2').value=cleanNumber(p.threeR)
    clearChecks()
    render()
  }
})
const observer=new ResizeObserver(()=>{
  if(!root.hidden && frame) {
    const v=getValues()
    refreshChart(v,calculate(v))
  }
})
export function startPlanner(requested) {
  if(!mode || (requested && requested!==mode)) {
    remember()
    mode=requested==='meme-coins'?'meme-coins':'crypto'
    index=0
    build()
  }
}
