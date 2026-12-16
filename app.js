import { icon } from './icons.js'
import { EXAMPLES, topics, markets, sheets, byId, chartMarkup, searchSheets, shuffled, featureMarket } from './library.js'
import { startPlanner } from './planner.js'
import { learning } from './courses.js'

const $ = selector => document.querySelector(selector)
const $$ = selector => [...document.querySelectorAll(selector)]
const html = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const get = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem('ts-'+key)) ?? fallback } catch { return fallback }
}
function put(key,value) {
  try { localStorage.setItem('ts-'+key,JSON.stringify(value)) }
  catch { announce('Browser storage unavailable. Changes last until you leave this page.') }
}
const saved = new Set(get('saved',[]).filter?.(id=>byId.has(id)) || [])
const reader = $('#reader')
const panel = $('#panel')
const cards = $('#cards')
const input = $('#search')
const perPage = 24
const fmt = num => num.toLocaleString('en-US')
const clean = () => ({market:'All Markets',topic:'',bias:'',q:'',sort:'Featured',limit:perPage})
const state = { library: clean(), saved: clean() }
const pageName = () => ({courses:learning.title,library:'Trading Cheat Sheets',saved:'Saved Sheets',planner:'Trade Planner'})[page]+' · TradeSheets'
const marketLinks = { 'Day Trading':'day-trading', Crypto:'crypto', 'Meme Coins':'meme-coins' }
const badgeIcons = { Bullish:'up', Bearish:'down', Neutral:'flat', Risk:'shield', Metric:'pulse' }
const badge = bias => `<span class="badge ${bias}">${icon(badgeIcons[bias],13)}${bias}</span>`
const control = (action,name,label,extra='') => `<button type="button" class="icon-btn ${extra}" data-action="${action}" aria-label="${html(label)}" title="${html(label)}">${icon(name,19)}</button>`
const closePanel = control('dismiss','x','Close')
let page, current, example, results = [], toastTimeout
let view = get('view','grid') === 'list' ? 'list' : 'grid'
let searchTimer
const filter = () => state[page]
const total = fmt(sheets.length * EXAMPLES)

function announce(text) {
  let toast = $('#toast')
  if (reader.open) reader.append(toast)
  else if (panel.open) panel.append(toast)
  else document.body.append(toast)
  toast.textContent=text
  toast.classList.add('show')
  clearTimeout(toastTimeout)
  toastTimeout=setTimeout(()=>toast.classList.remove('show'),2100)
}
function clearToast() {
  const toast=$('#toast')
  document.body.append(toast)
  toast.classList.remove('show')
}
function setTheme() {
  const light=document.documentElement.dataset.theme==='light'
  const b=$('[data-action=theme]')
  b.innerHTML=icon(light?'moon':'sun',21)
  b.title='Switch to '+(light?'dark':'light')+' mode'
  b.setAttribute('aria-label',b.title)
  $('meta[name="theme-color"]').content=light?'#f6f8fa':'#0b0d10'
}
function toggleTheme() {
  const root = document.documentElement
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  try { localStorage.setItem('ts-theme',root.dataset.theme) } catch {}
  setTheme()
}
function updateSavedCount() {
  $('#savedCount').textContent = saved.size || ''
}
function saveButton(sheet) {
  const on = saved.has(sheet.id)
  const label = (on ? 'Unsave ' : 'Save ')+sheet.title
  return `<button class="icon-btn save${on?' on':''}" aria-pressed="${on}" aria-label="${html(label)}" title="${html(label)}" data-save="${sheet.id}">${icon('bookmark',19)}</button>`
}
function toggleSaved(id) {
  const wasSaved = saved.has(id)
  if (wasSaved) saved.delete(id)
  else saved.add(id)
  announce(wasSaved?'Removed from saved sheets':'Sheet saved')
  put('saved',[...saved])
  updateSavedCount()
  for(const button of $$(`[data-save="${id}"]`)) {
    const label=(wasSaved?'Save ':'Unsave ')+byId.get(id).title
    button.classList.toggle('on',!wasSaved)
    button.setAttribute('aria-pressed',String(!wasSaved))
    button.setAttribute('aria-label',label)
    button.title=label
  }
  if (page==='saved') renderResults()
}
function facet(label, key, values, counts, f=filter()) {
  return `<section class="facet"><h3 class="eyebrow">${label}</h3>${Object.entries(values).map(([name,symbol])=>{
    const active=name===f[key]
    return `<button class="filter-option${active?' active':''}" data-filter="${key}" data-value="${name}" aria-pressed="${active}">${icon(symbol)}${name}<small>${counts(name)}</small></button>`
  }).join('')}</section>`
}
function filters() {
  const f=filter()
  const marketMatches=(s,name)=>name==='All Markets'||s.markets.includes(name)
  const matches=(s,except)=> (except==='market'||marketMatches(s,f.market))
    && (except==='topic'||!f.topic||s.topic===f.topic)
    && (except==='bias'||!f.bias||s.bias===f.bias)
  const pool=searchSheets(page==='saved'?[...saved].reverse().map(id=>byId.get(id)):sheets, f.q)
  results=pool.filter(s=>matches(s))
  if (page==='library' && !f.q.trim()) featureMarket(results,f.market)
  if(f.sort==='A–Z') results.sort((a,b)=>a.title.localeCompare(b.title))
  if(f.sort==='Z–A') results.sort((a,b)=>b.title.localeCompare(a.title))
  const count=(key,name)=>pool.filter(s=>matches(s,key)&&(key==='market'?marketMatches(s,name):s[key]===name)).length
  $('#sidebar').innerHTML = facet('Markets','market',markets,name=>count('market',name))
    + facet('Topics','topic',topics,name=>count('topic',name))
    + facet('Signal type','bias',badgeIcons,name=>count('bias',name))
}
function renderToolbar() {
  const f=filter()
  let title=page==='saved'?'Saved Sheets':'All Sheets'
  if (f.market!=='All Markets') title=f.market
  if (f.topic) title=f.topic
  if (f.q.trim()) title='Search Results'
  const applied=Object.keys(clean()).filter(key=>['market','topic','bias','q'].includes(key)&&f[key]!==clean()[key])
  const options = [page==='saved'?'Recently saved':f.q.trim()?'Relevance':'Featured','A–Z','Z–A']
  const selected = f.sort==='Featured'?options[0]:f.sort
  $('#toolbar').innerHTML=`<div class="section-title" aria-live="polite"><h2>${title}</h2><span class="count">${results.length}</span></div>
    <div class="tools">
      <button class="btn mobile-filter" data-action="mobile-filter">${icon('filter',16)}Filters</button>
      <label class="btn sort">${icon('sort',16)}<span>${selected}</span>${icon('chev',14)}
        <select id="sort" aria-label="Sort sheets">${options.map((v,i)=>`<option value="${i===0?'Featured':v}" ${v===selected?'selected':''}>${v}</option>`).join('')}</select>
      </label>
      <div class="switch" role="group" aria-label="Layout">${['grid','list'].map(name=>`<button aria-label="${name==='list'?'List':'Grid'} view" class="${name===view?'active':''}" data-view="${name}" aria-pressed="${view===name}">${icon(name,17)}</button>`).join('')}</div>
    </div>`
  $('#applied').innerHTML=applied.length ? applied.map(key=>`<button data-reset="${key}" aria-label="Clear ${key==='q'?'search':key}"><span>${key==='q'?'“'+html(f.q)+'”':f[key]}</span>${icon('x',14)}</button>`).join('')
    + '<button data-action="reset">Clear all</button>' : ''
  $('#shortcut').hidden=!!f.q
  $('[data-action=clear-search]').hidden=!f.q
  const offer=$('#plan-link')
  offer.hidden=page!=='library' || (!['Meme Coins','Crypto'].includes(f.market) && f.topic!=='Entries & Exits' && !/buy|sell|stop|planner|take profit|entry|exit/i.test(f.q))
  offer.innerHTML=offer.hidden?'':`<div>${icon('plan',21)}<span>Map an entry, stop-loss and profit targets</span></div>
    <a class="btn" href="#planner/${f.market==='Meme Coins'?'meme-coins':'crypto'}">Open planner ${icon('flat',15)}</a>`
}
function card(s,i) {
  return `<article class="card" style="--delay:${Math.min(i,6)*32}ms">
    <a href="#sheet/${s.id}/1" data-sheet="${s.id}" aria-label="${html(s.title)} · ${s.topic}">
      <div class="card-top"><div class="chart" aria-hidden="true">${chartMarkup(s.study(0).svg)}</div>${badge(s.bias)}</div>
      <div class="card-copy"><h3>${html(s.title)}</h3>
        <div class="meta">${icon(topics[s.topic],15)}${s.topic}<b></b>${EXAMPLES} examples</div>
        <p>${html(s.summary)}</p>
      </div>
    </a>${saveButton(s)}</article>`
}
function displayCards(start=0) {
  if (start===0) cards.replaceChildren()
  cards.className=view
  const limit=Math.min(filter().limit,results.length)
  const rows=results.slice(start,limit).map(card).join('')
  cards.insertAdjacentHTML('beforeend',rows)
  $('#more').innerHTML=limit<results.length ?
    `<button class="btn" data-action="more">Load more sheets ${icon('chev',16)}</button><p>Showing ${limit} of ${results.length} sheets</p>` : ''
  if (!limit) {
    const blank=page==='saved' && !saved.size
    cards.innerHTML=`<div class="empty">${icon(blank?'bookmark':'search',34)}
      <h2>${blank?'No saved sheets yet':'No matching sheets'}</h2>
      <p>${blank?'Use the bookmark on any sheet to keep it here on this device.':'Try a different search or clear the active filters to see more sheets.'}</p>
      <button class="btn primary" data-action="${blank?'home':'reset'}">${blank?'Explore library':'Clear all filters'}</button></div>`
  }
}
function renderResults() {
  clearTimeout(searchTimer)
  if (!state[page]) return
  input.value=filter().q
  filters()
  renderToolbar()
  displayCards()
}
function syncMarketLink() {
  if (page!=='library') return
  const market=marketLinks[filter().market]
  history.replaceState({},'',market?'#market/'+market:filter().topic==='Entries & Exits'?'#entries-exits':'#library')
}
function reset(key) {
  if(key) filter()[key]=clean()[key]
  else state[page]=clean()
  filter().limit=perPage
  if (!key || key==='market'||key==='topic') syncMarketLink()
  renderResults()
}
function selectFilter(button) {
  const { filter:key, value }=button.dataset
  const f=filter()
  f[key]=f[key]===value?clean()[key]:value
  f.limit=perPage
  if(key==='market'||key==='topic') syncMarketLink()
  renderResults()
  if (panel.open) panel.close()
  else {
    $(`#sidebar [data-filter="${key}"][data-value="${value}"]`)?.focus({preventScroll:true})
    if ($('#browse').getBoundingClientRect().top < -10) $('#browse').scrollIntoView({behavior:'instant'})
  }
}
function showPage(next,hash=location.hash) {
  page=next
  const isPlanner=page==='planner'
  const courses=page==='courses'
  $('#learning').hidden=!courses
  $('#browse').hidden=!state[page]
  $('#hero').hidden=isPlanner
  $('#hero').classList.toggle('learning-hero',courses)
  $('.search-box').hidden=courses
  $('.learn-facts').hidden=!courses
  $('#planner-view').hidden=!isPlanner
  document.title=pageName()
  for (const link of $$('nav a')) {
    if (link.dataset.page===page) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
  if (isPlanner) { startPlanner(location.hash.startsWith('#planner/')?location.hash.split('/')[1]:null); return }
  if (courses) {
    $('.hero-copy h1').innerHTML='Learn to Trade<span>.</span>'
    $('#subtitle').textContent='Start with short, visual lessons built for beginners.'
    learning.show(hash)
    $('#hero').hidden=!learning.hub
    document.title=pageName()
    return
  }
  const isSaved=page==='saved'
  $('.hero-copy h1').innerHTML=(isSaved?'Saved Sheets':'Trading Cheat Sheets')+'<span>.</span>'
  $('#subtitle').textContent=isSaved ? 'Your bookmarked cheat sheets, saved in this browser.' :
    `Explore ${total} visual examples for day trading, crypto, and meme coins.`
  input.placeholder=isSaved?'Search saved sheets...':'Search patterns, indicators, strategies...'
  renderResults()
}
function go(next) {
  if (next!==page || location.hash.startsWith('#sheet/') || (next==='courses'&&!learning.hub)) history.pushState({},'', '#'+next)
  showPage(next)
  syncMarketLink()
  window.scrollTo(0,0)
}
function modal(content,type='') {
  clearToast()
  panel.className=type
  panel.innerHTML=content
  if (!panel.open) panel.showModal()
  panel.scrollTop=0
}
function modalHeader(title) {
  return `<div class="panel-title"><h2 id="panel-title">${title}</h2>${closePanel}</div>`
}
function about() {
  modal(modalHeader('About TradeSheets')+`<div class="prose"><p>Start with one of three beginner courses or explore ${sheets.length} cheat sheets. Each sheet pairs an explanation with 16 simulated examples, a data table and a source for further reading.</p>
    <h3>How to read the examples</h3>
    <p>On candlesticks, green marks a close above the open and coral marks a close below. Wicks mark the high and low. Other diagrams use color to separate values or scenarios. Read the table for exact quantities and units.</p>
    <p>Bullish and bearish labels describe common interpretations. An example can play out in either direction. The mix of outcomes is designed for practice and says nothing about real-world odds.</p>
    <h3>Risk and further reading</h3>
    <p>These are educational illustrations. They contain no live prices, backtests or personalized trading advice. Frequent trading can lead to substantial losses, and borrowing can magnify them. Thinly traded tokens can be difficult or impossible to sell. Be wary of social media promotions.</p>
    <ul>
      <li><a href="https://www.finra.org/investors/insights/frequent-intraday-trading">FINRA · Intraday trading risks ${icon('up',14)}</a></li>
      <li><a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/crypto-scams">Investor.gov · Crypto scams ${icon('up',14)}</a></li>
      <li><a href="https://www.fidelity.com/learning-center/trading-investing/technical-analysis/what-is-technical-analysis">Fidelity · Technical analysis ${icon('up',14)}</a></li>
    </ul><h3>On this device</h3><p>Lesson progress, quiz results, bookmarks and display preferences are stored in this browser. Clearing site data removes them.</p></div>`)
}
function openSheet(sheet,i=0,push=true) {
  if (panel.open) panel.close()
  clearToast()
  current=sheet
  example=i
  if (push) history.pushState({parent:page,from:location.hash},'',`#sheet/${sheet.id}/${i+1}`)
  document.title=sheet.title+' · TradeSheets'
  const sections=[['book','How to read it',sheet.read],['check','What to check',sheet.check],['alert','Common mistake',sheet.trap]]
  reader.setAttribute('aria-label',sheet.title)
  reader.innerHTML=`<div class="reader-head">
    <div class="row">${icon(topics[sheet.topic])}${sheet.topic} ${badge(sheet.bias)}</div>
    <div class="row">${saveButton(sheet)}${control('copy','chain','Copy link to example')}${control('print','print','Print sheet')}${control('close','x','Close sheet')}</div>
  </div>
  <div class="reader-body">
    <h2>${html(sheet.title)}</h2>
    <p class="summary">${html(sheet.summary)}</p>
    <div class="columns">
      <div class="example">
        <div class="example-bar">
          <button data-action="gallery" class="btn">${icon('grid',15)}<span id="example-index"></span>${icon('chev',14)}</button>
          <div class="row">${control('compare','compare','Compare examples')}${control('previous','prev','Previous example')}${control('next','next','Next example')}</div>
        </div>
        <div id="figure" aria-live="polite"></div>
      </div>
      <div class="explanation">${sections.map(([ic,title,text])=>`<section><h3>${icon(ic,17)}${title}</h3><p>${html(text)}</p></section>`).join('')}
        <a href="${html(sheet.source)}" target="_blank" rel="noopener noreferrer">${html(sheet.sourceName)} ${icon('up',14)}</a>
      </div>
    </div>
    ${sheet.topic==='Entries & Exits'?`<a class="btn sheet-plan" href="#planner/${state.library.market==='Meme Coins' || !sheet.markets.includes('Crypto')?'meme-coins':'crypto'}">${icon('plan',16)}Try the trade planner ${icon('flat',16)}</a>`:''}
    <div class="table-label"><h3>Example data</h3><span>Simulated values</span></div>
    <div id="example-table"></div>
    <div class="reader-end"><p>${html(sheet.markets.join('  ·  '))}</p><p>For education only. Trading involves risk.</p></div>
  </div>`
  renderExample()
  if (!reader.open) reader.showModal()
  reader.scrollTop=0
  reader.querySelector('[data-action=close]').focus({preventScroll:true})
}
function renderExample() {
  const data=current.study(example)
  $('#example-index').textContent=`Example ${example+1} of ${EXAMPLES}`
  $('#figure').innerHTML=`<button class="chart" aria-label="Enlarge chart" title="Enlarge chart" data-action="expand">${chartMarkup(data.svg)}<span>${icon('expand',16)}</span></button>
    <h3>${html(data.label)}</h3><p>${html(data.note)}</p>`
  $('#example-table').innerHTML=`<table aria-label="${html(data.label)}"><thead><tr>${data.columns.map(c=>`<th scope="col">${html(c)}</th>`).join('')}</tr></thead>
    <tbody>${data.rows.map(row=>`<tr>${row.map(v=>`<td>${html(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
function changeExample(next) {
  if(panel.open) panel.close()
  example=(next+EXAMPLES)%EXAMPLES
  history.replaceState(history.state,'',`#sheet/${current.id}/${example+1}`)
  renderExample()
}
function gallery() {
  const galleryCards = Array.from({length:EXAMPLES},(_,i)=>{
    const data=current.study(i)
    return `<button class="thumb${i===example?' selected':''}" data-example="${i}" aria-pressed="${i===example}">
      <div class="chart">${chartMarkup(data.svg)}</div>
      <span>${i+1}. ${html(data.label)}</span></button>`
  }).join('')
  modal(modalHeader(html(current.title)+' examples')+`<div class="thumbs">${galleryCards}</div>`,'gallery')
}
// Compare any two scenarios without losing the underlying sheet or its URL.
let selection=[], cases=[]
function openPlots(compare=false) {
  cases=Array.from({length:EXAMPLES},(_,i)=>current.study(i))
  selection=[example]
  if(compare) selection.push((example+2)%EXAMPLES)
  modal(modalHeader(html(current.title))+`
    <div class="plot-controls">
      <button data-action="replay" class="btn">${icon('replay',16)}Replay</button>
      <button data-action="compare-mode" class="btn" aria-pressed="${compare}">${icon('compare',16)}Compare</button>
    </div>
    <div class="large-plots"></div>`,'zoom')
  drawPlots()
}
function drawPlots(focus) {
  const box=$('.large-plots')
  box.classList.toggle('paired',selection.length===2)
  box.innerHTML=selection.map((index,side)=>{
    const {svg,note}=cases[index]
    const line=cases.map(({label},i)=>`<option value="${i}" ${index===i?'selected':''} ${selection[1-side]===i?'disabled':''}>${i+1}. ${html(label)}</option>`).join('')
    return `<section><select aria-label="Example ${side+1}" data-plot="${side}">${line}</select>
      <div class="chart">${chartMarkup(svg)}</div><p>${html(note)}</p>
      <button class="link" data-example="${index}">View example ${index+1} ${icon('up',14)}</button>
    </section>`
  }).join('')
  if(focus!==undefined) $(`[data-plot="${focus}"]`).focus({preventScroll:true})
}
function compareMode() {
  if(selection.length===2) selection.pop()
  else selection.push((selection[0]+2)%EXAMPLES)
  $('[data-action=compare-mode]').setAttribute('aria-pressed',String(selection.length===2))
  drawPlots()
}
function replay() {
  for(const graph of $$('.large-plots .chart > svg')) {
    graph.getAnimations().forEach(a=>a.cancel())
    graph.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],
      {duration:2800,easing:'ease-in-out'})
  }
}
async function copyLink() {
  try {
    await navigator.clipboard.writeText(location.href)
    announce('Link copied')
  } catch {
    modal(modalHeader('Copy example link')+'<input class="url" aria-label="Example URL" readonly>')
    panel.querySelector('.url').value=location.href
    panel.querySelector('.url').select()
  }
}
function closeSheet() {
  clearToast()
  reader.close()
  current=null
  document.title=pageName()
  if (history.state?.parent) history.back()
  else history.replaceState({},'','#'+page)
}
function route() {
  if (location.hash==='#practice') history.replaceState({},'','#courses')
  const [,slug,count]=location.hash.split('/')
  const item=location.hash.startsWith('#sheet/') && byId.get(slug)
  const courseRoute=!location.hash || /^#courses?(\/|$)/.test(location.hash)
  const next=item?history.state?.parent || 'library':courseRoute?'courses':/^#planner(\/|$)/.test(location.hash)?'planner':location.hash==='#saved'?'saved':'library'
  const market=location.hash.startsWith('#market/') && Object.keys(marketLinks).find(key=>marketLinks[key]===slug)
  if(location.hash==='#entries-exits') {
    if (page!=='library'||state.library.topic!=='Entries & Exits') {
      state.library={...clean(),topic:'Entries & Exits'}
      if(page==='library') renderResults()
      window.scrollTo(0,0)
    }
  } else if(market && market!==state.library.market) {
    state.library={...clean(),market}
    if(page==='library') renderResults()
  } else if (!market && !item && next==='library' && (state.library.market!=='All Markets'||state.library.topic==='Entries & Exits')) {
    state.library=clean()
    if(page==='library') renderResults()
  }
  if (panel.open) panel.close()
  const courseChange=courseRoute&&(page!=='courses'||location.hash!==learning.hash)
  if (page!==next || (!item && next==='planner') || courseChange) showPage(next,item?history.state?.from:location.hash)
  if (courseChange) window.scrollTo(0,0)
  if (!item && next==='planner' && !reader.open) window.scrollTo(0,0)
  if(item) {
    const i=Number(count)-1
    openSheet(item,Number.isInteger(i)&&i>=0&&i<EXAMPLES?i:0,false)
  } else if (reader.open) {
    clearToast()
    reader.close()
    current=null
    document.title=pageName()
    if (next==='planner' && location.hash.startsWith('#planner/')) window.scrollTo(0,0)
  }
}
const actions = {
  home:()=>{ state.library=clean(); go('library') },
  theme:toggleTheme,
  random:()=>openSheet(shuffled(!state[page]||!results.length?sheets:results)[0],Math.floor(Math.random()*EXAMPLES)),
  more:()=>{
    const start=filter().limit
    filter().limit+=perPage
    displayCards(start)
    cards.children[start]?.querySelector('a').focus({preventScroll:true})
  },
  'clear-search':()=>{ reset('q'); input.focus() },
  'mobile-filter':()=>modal(modalHeader('Filters')+$('#sidebar').innerHTML,'mobile'),
  reset:()=>reset(),
  dismiss:()=>panel.close(),
  about, close:closeSheet, gallery, print:()=>window.print(), copy:copyLink,
  compare:()=>openPlots(true), expand:()=>openPlots(false), 'compare-mode':compareMode, replay,
  previous:()=>changeExample(example-1), next:()=>changeExample(example+1),
}
document.addEventListener('click',e=>{
  const target=e.target.closest('a,button')
  if(!target || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  const t=target.dataset
  if(t.action) {e.preventDefault(); actions[t.action]()}
  if(t.page) {e.preventDefault(); go(t.page)}
  if(t.sheet) {e.preventDefault(); openSheet(byId.get(t.sheet),Number(t.case)||0)}
  if(t.save) toggleSaved(t.save)
  if(t.filter) selectFilter(target)
  if(t.reset) reset(t.reset)
  if(t.example) changeExample(Number(t.example))
  if(t.view) {
    view=t.view
    put('view',view)
    cards.className=view
    renderToolbar()
    $(`[data-view="${view}"]`).focus({preventScroll:true})
  }
})
document.addEventListener('change',e=>{
  if(e.target.matches('select[data-plot]')) {
    const index=Number(e.target.dataset.plot)
    selection[index]=Number(e.target.value)
    drawPlots(index)
  }
  if(e.target.id==='sort') {
    filter().sort=e.target.value
    filter().limit=perPage
    renderResults()
    $('#sort').focus({preventScroll:true})
  }
})
input.addEventListener('input',()=>{
  clearTimeout(searchTimer)
  filter().q=input.value
  filter().limit=perPage
  searchTimer=setTimeout(renderResults,100)
})
document.addEventListener('keydown',e=>{
  if(panel.open) return
  if(reader.open) {
    if(e.key==='ArrowLeft'||e.key==='ArrowRight') {
      e.preventDefault()
      changeExample(example+(e.key==='ArrowLeft'?-1:1))
    }
    return
  }
  if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k') || (e.key==='/'&&e.target!==input)) {
    e.preventDefault()
    if(!state[page]) go('library')
    input.focus()
    input.select()
  } else if(e.target===input && e.key==='Enter') {
    renderResults()
    if(results.length) {
      $('#browse').scrollIntoView({behavior:'instant'})
      cards.querySelector('a')?.focus({preventScroll:true})
    }
  } else if(e.target===input && e.key==='Escape') {
    e.preventDefault()
    if (input.value) reset('q')
    else input.blur()
  }
})
reader.addEventListener('cancel',e=>{e.preventDefault();closeSheet()})
for (const dialog of [reader,panel]) dialog.addEventListener('click',e=>{
  if(e.target!==dialog) return
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom) {
    if(dialog===panel) panel.close()
    else closeSheet()
  }
})
window.addEventListener('popstate',route)
for (const node of $$('[data-icon]')) node.innerHTML=icon(node.dataset.icon)
if (/Mac|iPhone|iPad/.test(navigator.platform)) $('#shortcut').textContent='⌘ K'
setTheme()
updateSavedCount()
route()
