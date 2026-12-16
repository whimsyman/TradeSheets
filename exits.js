// Synthetic spot-long studies. All prices and fills are hypothetical.
// Each worked calculation and its diagram share the same scenario inputs.
const sources = {
  size: ['CME Group · Proper position size', 'https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size'],
  atr: ['Fidelity · Average true range', 'https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/atr'],
  levels: ['StockCharts · Support and resistance', 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/support-and-resistance'],
  scale: ['Charles Schwab · Scaling out', 'https://www.schwab.com/learn/story/pyramiding-how-to-scale-and-out-trade'],
  time: ['Fidelity · Exit strategies', 'https://www.fidelity.com/learning-center/trading-investing/trading/exit-strategies'],
  stop: ['Kraken · Stop loss orders', 'https://support.kraken.com/articles/7699391647892-stop-loss-orders'],
  pool: ['Uniswap · How liquidity pools work', 'https://developers.uniswap.org/docs/get-started/concepts/how-uniswap-works'],
  plan: ['CME Group · Trading strategies and exit rules', 'https://www.cmegroup.com/education/courses/building-a-trade-plan/trading-strategies-in-your-trade-plan'],
  fees: ['Kraken · Maker and taker fees', 'https://support.kraken.com/articles/360000526126-what-are-maker-and-taker-fees-'],
  tax: ['Uniswap · Token fees', 'https://support.uniswap.org/hc/en-us/articles/19503913435405-How-to-find-a-token-s-fee'],
  vest: ['Binance Academy · Vesting schedules', 'https://academy.binance.com/en/articles/what-is-a-vesting-schedule']
}

export const sheets = []
const renderers = new Map()
function register(slug,title,reference,bias,summary,read,check,trap,render) {
  const id = 'exit-plan-'+slug
  const [sourceName,source] = sources[reference]
  sheets.push({id,title,sourceName,source,bias,summary,read,check,trap,topic:'Entries & Exits',markets:['Crypto','Meme Coins']})
  renderers.set(id,render)
}
const seq = (n,fn) => Array.from({length:n},(_,j)=>fn(j))
const num = (value,precision=2) => Number(value.toFixed(precision)).toLocaleString('en-US',{maximumFractionDigits:precision})
const cash = value => (value<-.00499?'−$':'$')+Math.abs(value).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const percent = value => num(100*value)+'%'
const unitR = value => num(value,3)+'R'
const two = value => Math.round(value*100)/100
const last = values => values.at(-1)
const min = values => Math.min(...values)
const max = values => Math.max(...values)
const sum = values => values.reduce((a,b)=>a+b,0)
const mint='#3ae6ae', red='#ff657c', blue='#66b4ff', gold='#ffbe65', purple='#a393ff', gray='#94a7bc', faint='#344353', white='#e6eff9'
const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;')
const line = (x,y,x2,y2,c,dash='',w=1) =>
  `<path d="M${two(x)} ${two(y)}L${two(x2)} ${two(y2)}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}"/>`
const txt = (x,y,t,c=gray,anchor='middle',size=10) =>
  `<text x="${two(x)}" y="${two(y)}" fill="${c}" text-anchor="${anchor}" font-size="${size}" font-weight="560">${escape(t)}</text>`
const box = (x,y,w,h,c,alpha=1,r=2) =>
  `<rect x="${two(x)}" y="${two(y)}" width="${two(w)}" height="${two(h)}" rx="${r}" fill="${c}" opacity="${alpha}"/>`
const dot = (x,y,c,r=3.2) =>
  `<circle cx="${two(x)}" cy="${two(y)}" r="${r+3.2}" fill="${c}" opacity=".18"/><circle cx="${two(x)}" cy="${two(y)}" r="${r}" fill="${c}" stroke="#101419" stroke-width="1.2"/>`
const path = (d,c,w=2) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-linejoin="round" stroke-linecap="round" stroke-width="${w}" class="trace" pathLength="1"/>`
const trace = (v,x,y,c,w=2) => path(v.map((p,j)=>`${j?'L':'M'}${two(x(j))} ${two(y(p))}`).join(''),c,w)
const xScale = (n,left=16,right=242) => j=>left+j*(right-left)/(n-1)
const yScale = (values,top=17,bottom=143) => {
  const lo=min(values), span=max(values)-lo
  return p=>bottom-(bottom-top)*(p-lo)/(span||1)
}
const guide = (y,label,c,from=10,dy=0) => line(from,y,250,y,c,'4 4')+txt(256,y+3.5+dy,label,c,'start')
const extent = bars=>bars.flatMap(bar=>[bar.l,bar.h])
function candles(closes,rng,wiggle=.13) {
  return closes.map((c,j)=>{
    const o=j ? closes[j-1] : c-wiggle
    return {o,c,h:Math.max(o,c)+wiggle*(.25+rng()),l:Math.min(o,c)-wiggle*(.25+rng())}
  })
}
function plot(bars,x,y,width=6.5) {
  return bars.map(({o,c,l,h},j)=>{
    const color = c>=o ? mint : red
    const wick=line(x(j),y(h),x(j),y(l),color,'',1.25)
    const body=box(x(j)-width/2,Math.min(y(o),y(c)),width,Math.max(1.4,Math.abs(y(o)-y(c))),color,.96,1)
    return `<g class="candle" style="--i:${j}">${wick}${body}</g>`
  }).join('')
}
function terms(a,b) {
  // Four price scales include very small meme-token quotes. Use the same
  // conversion for marks, summaries and tables so 1R has a consistent meaning.
  const entry = [8.2,.015,245,.000042][b]*(1+a*.2)
  const risk = entry*(.035+.005*a+.01*b)
  const quote = r=>'$'+num(entry+r*risk,[4,7,3,9][b])
  return {entry,risk,quote}
}
export function study(sheet,i) {
  let seed=[...sheet.id].reduce((v,c)=>Math.imul(v,31)+c.charCodeAt(0),i+11)
  const rng=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
  const model=renderers.get(sheet.id)(i%4,Math.floor(i/4),rng)
  model.svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" role="img" aria-label="${escape(sheet.title+' · '+model.label)}" font-family="inherit">${model.svg}</svg>`
  return model
}

register('swing-low','Swing Low Stop Placement','size','Risk',
  'A long trade built on a bounce needs a level where that bounce has failed. Compare a prior low with a stop trigger just beyond it.',
  'Find the gold marker at the low of a completed pullback. The blue marker shows a later entry. The shaded strip separates the low from a hypothetical sell stop. Here a trade at or below the coral line triggers an exit attempt.',
  'Write down the trigger before entry. Divide a loss budget by the full distance to the planned exit plus friction. If that distance is too wide, compare a smaller size with skipping the trade.',
  'A wick can trigger a stop even if the candle closes back above support. Waiting for a closing price uses a different rule and can expose the position to a larger drop.',
  (a,b,rng)=>{
    const {quote,risk,entry}=terms(a,b)
    const buffer=.21+.07*b, low=-1+buffer
    const test=[low+.16,low-buffer*.5,-1.08,-1.24][a]
    const tail=[[.34,.68,.55,.94],[.05,.25,.42,.27],[-.22,.12,.47,.72],[-1.06,-1.36,-1.26,-1.51]][a]
    const closes=[.32,.7,.82,.54,.14,.27,low+.45,low+.18,low+.31,low+.26,-.12,0,.29,.66,.45,.19,
      test+.33,test+.18,test+.38,...tail].map((v,j)=>j===11?v:v+(rng()-.5)*.13)
    const bars=candles(closes,rng,.09)
    bars[7].l=low
    bars[17].l=test
    const later=min(bars.slice(12).map(v=>v.l))
    const x=xScale(bars.length),y=yScale([...extent(bars),-1])
    const svg=box(x(7),y(low),250-x(7),y(-1)-y(low),gold,.1)
      +guide(y(low),'Low',gold,x(7),Math.min(0,y(-1)-y(low)-15))+guide(y(-1),'Stop',red,x(11))+guide(y(0),'Entry',blue,x(11))
      +plot(bars,x,y)+dot(x(7),y(low),gold)+dot(x(11),y(0),blue)+dot(x(17),y(test),a>=2?red:mint)
    const result=['The retest held above the prior low.','The wick broke the low but stayed above the stop.',
      'The stop triggered before the rebound. The later recovery would not undo an earlier sale.',
      'The decline carried through the stop. A market sale could have filled below it.'][a]
    return {svg,label:['Low held','Buffer tested','Wick through stop','Breakdown'][a]+' · '+quote(-1)+' stop',
      note:`At ${quote(0)} entry, the prior low was ${quote(low)}. The extra ${percent(buffer*risk/entry)} of entry below that low put the trigger at ${quote(-1)}. ${result}`,
      columns:['Level','Price','From entry'],rows:[['Prior low',low],['Entry',0],['Sell stop',-1],['Later low',later],['Final close',last(closes)]].map(([name,p])=>[name,quote(p),percent(p*risk/entry)])}
  })

register('atr-buffer','Volatility Buffer Below Support','atr','Risk',
  'A fixed gap below support may be tiny compared with normal price swings. Average true range (ATR) measures those swings in price units.',
  'Start with 14 bars. For each, measure the span covering its high, low and previous close. Their mean seeds the first ATR. Subtract a fraction or multiple of that ATR from the swing low to test a wider stop.',
  'The shaded band shows the selected buffer. Compare the distance from the last close with the whole tokens that fit the same $50 loss budget before costs. Check available cash separately.',
  'ATR measures past volatility in either direction. Increasing the buffer while keeping the same number of tokens raises the planned loss. A thin pool can still make that exit impossible.',
  (a,b,rng)=>{
    const base=20+12*a+3*b, strength=base*(.012+.007*b)
    const c=[1,1.6,1.2,.7,.9,.1,-.2,-.7,-.9,-.15,.38,.16,.3,.72].map(v=>base+strength*(v+(rng()-.5)*.45))
    const bars=candles(c,rng,strength*.42)
    const price=last(c), low=min(bars.map(p=>p.l))
    const atr=sum(bars.map(bar=>bar.h-bar.l))/14 // Adjacent bars open at the prior close, so there are no gaps.
    const multiples=[.25,.5,1,1.5], k=multiples[(a+2)%4], trigger=low-k*atr
    const x=xScale(14), y=yScale([...extent(bars),trigger])
    const svg=box(10,y(low),240,y(trigger)-y(low),purple,.14)+guide(y(low),'Low',gold,10,Math.min(0,y(trigger)-y(low)-15))
      +guide(y(trigger),'Stop',red)+guide(y(price),'Entry',blue,x(13))+plot(bars,x,y,10)
    return {svg,label:`${k}× ATR · ${cash(trigger)} trigger`,
      note:`ATR is $${num(atr,4)}. Subtracting $${num(k*atr,4)} from the $${num(low,4)} low gives a trigger near ${cash(trigger)}. From ${cash(price)}, the modeled risk is ${cash(price-trigger)} per token. Sizes use unrounded prices.`,
      columns:['Buffer','Trigger','Distance','Units'],rows:multiples.map(m=>{
        const stop=low-m*atr
        return [m+'× ATR',cash(stop),cash(price-stop),num(Math.floor(50/(price-stop)))]
      })}
  })

register('resistance','Take Profit Near Resistance','levels','Neutral',
  'Before setting a sell target, measure the room to earlier highs. A target beyond that area depends on the rally breaking through it.',
  'The shaded zone spans two prior rejection highs. The blue price is a hypothetical entry at the final close. One R is the distance to the coral stop. Compare the near edge of the zone with a mechanical target two such distances above entry.',
  'Decide whether the plan assumes a return to the range high or a breakout. For the former, measure the payoff at the near edge after costs. If that falls short of the plan, the setup can be passed over.',
  'A chart touching a target does not establish that enough bids were available to fill a sell order. Taking profit at the near edge can also miss a continued rise.',
  (a,b,rng)=>{
    const {quote,risk,entry}=terms(a,b)
    const edge=[1.4,.72,1.81,2.34][a]+.04*b, top=edge+.29+.025*b
    const close=[.08,.46,.38,.83,.76,.38,.27,-.21,.31,.24,.52,.81,.93,.51,.33,-.25,-.65,-.32,-.45,-.21,0]
      .map((v,j)=>j===20?0:v*(v>0?edge:1)+(rng()-.5)*.08)
    const bars=candles(close,rng,.07)
    bars[3].h=edge
    bars[12].h=top
    const x=xScale(bars.length),y=yScale([-1,top,2])
    const svg=box(x(3),y(top),250-x(3),y(edge)-y(top),gold,.17)
      +guide(y(edge),'Zone',gold,x(3))+guide(y(0),'Entry',blue)+guide(y(-1),'Stop',red)
      +plot(bars,x,y)+dot(x(3),y(edge),gold)+dot(x(12),y(top),gold)+dot(x(20),y(0),blue)
    const test=edge>2?'below the zone':top>=2?'inside the zone':'above both prior highs'
    return {svg,label:`${unitR(edge)} to resistance`,
      note:`From ${quote(0)}, the first resistance is at ${quote(edge)}. That leaves ${unitR(edge)} of gross upside. A 2R target at ${quote(2)} sits ${test}.`,
      columns:['Reference','Price','Move','Gross R'],rows:[['Stop',-1],['Entry',0],['Near edge',edge],['Far edge',top],['2R target',2]].map(([t,p])=>[t,quote(p),percent(p*risk/entry),unitR(p)])}
  })

register('scale-out','Partial Profit Before a Reversal','scale','Neutral',
  'A partial sale can still leave a losing trade. Compare how much the first sell point banks with what the unsold portion can lose.',
  'Here 1R means the original dollar loss if every token sells at the planned stop. For each fraction sold at target one, coral shows the combined result if the rest sells at that stop. Mint assumes the remainder reaches target two.',
  'Multiply each exit in R by its share of the initial position and add the pieces. Check that any remaining stop order covers only the unsold quantity. Include costs in a real comparison.',
  'These branches assume an exact fill at target one. A missed order, a gap below the stop or repeated transaction fees can change both numbers.',
  (a,b)=>{
    const t1=.8+.35*a+.04*b, t2=t1+.7+.38*b
    const parts=[0,.25,.5,.75,1]
    const reversal=parts.map(p=>p*t1-(1-p)), rise=parts.map(p=>p*t1+(1-p)*t2)
    const x=xScale(5,24,280), y=yScale([-1,t2],32,122)
    const svg=txt(14,18,'Stop after TP1',red,'start',11)+txt(306,18,'TP2 after TP1',mint,'end',11)
      +line(11,y(0),309,y(0),gray,'3 3')
      +parts.map((p,j)=>{
        const bar=(offset,v,color)=>box(x(j)+offset,Math.min(y(0),y(v)),16,Math.abs(y(0)-y(v)),color,.9)
        return bar(-9.5,reversal[j],red)+bar(9.5,rise[j],mint)+txt(x(j)+8,143,percent(p))
      }).join('')
    return {svg,label:`TP1 at ${unitR(t1)} · TP2 at ${unitR(t2)}`,
      note:`Selling half at ${unitR(t1)} gives ${unitR(t1*.5)} on the whole position. If the other half exits at −1R, the gross result is ${unitR(reversal[2])}. At ${unitR(t2)} instead, the combined result is ${unitR(rise[2])}.`,
      columns:['At TP1','Left','Then stop','Then TP2'],rows:parts.map((p,j)=>[percent(p),percent(1-p),unitR(reversal[j]),unitR(rise[j])])}
  })

register('time-stop','Time Limit for a Stalled Move','time','Neutral',
  'A momentum idea can expire while price is still between its target and stop. A deadline turns “soon” into a condition that can be tested.',
  'This exercise checks each completed five-minute close against the target, stop and a time limit set at entry. The first condition reached ends the simulation. The blue dashed line marks the original deadline.',
  'Define the expected holding period before looking at later prices. Compare the first exit signal with the faded prices that followed. Separate the review time from any assumptions about execution.',
  'Looking only at closes misses intrabar moves. An actual resting stop may trigger much earlier, and a timed exit may fill well away from the displayed close.',
  (a,b,rng)=>{
    const {quote}=terms(a,b)
    const deadline=8+3*b, limit=1.6+.1*b, n=24
    const slope=[.15,1.26*limit,-1.3,.8*limit][a]
    const values=seq(n,j=>{
      if(j===0) return 0
      const delta=Math.max(0,j-deadline)/(n-1-deadline)
      const trend=slope*Math.min(1,j/deadline)+[1.55,-1.8,1.5,-1.6][a]*delta
      return trend+Math.sin(j*1.38)*.15+(rng()-.5)*.12
    })
    const end=values.findIndex((v,j)=>j>=deadline||v>=limit||v<=-1)
    const result=end<deadline?(values[end]<0?'Stop':'Target'):'Time limit'
    const x=xScale(n),y=yScale([...values,-1,limit],28,142)
    const svg=box(12,22,x(end)-12,124,blue,.055)
      +guide(y(limit),'Target',mint)+guide(y(-1),'Stop',red)+guide(y(0),'Entry',gray)
      +line(x(deadline),22,x(deadline),148,blue,'3 3')+txt(x(deadline),15,deadline*5+' min',blue)
      +trace(values,x,y,faint,1.8)+trace(values.slice(0,end+1),x,y,blue,2.3)
      +dot(x(end),y(values[end]),values[end]>=0?mint:red)
    const events=[['Entry',0],['First signal',end]]
    if(end!==deadline) events.push(['Deadline',deadline])
    events.push(['Final print',n-1])
    return {svg,label:`${result} · ${end*5} min · ${unitR(values[end])}`,
      note:`The plan allowed ${deadline*5} minutes to reach ${quote(limit)} before a stop at ${quote(-1)}. The first condition was the ${result.toLowerCase()} at minute ${end*5}, with a close of ${quote(values[end])} (${unitR(values[end])}).`,
      columns:['Event','Minute','Close','Move'],rows:events.map(([name,j])=>[name,j*5,quote(values[j]),unitR(values[j])])}
  })

register('gap-risk','Stop Loss Through Thin Bids','stop','Risk',
  'When bids disappear during a selloff, the stop price and the average sale price can be far apart. Stress-test the whole order against several levels.',
  'A last trade crosses the planned stop. The resulting market sell meets the highest remaining bid first, then lower bids until the requested quantity runs out. Coral bars show fills within the available quantity at each bid.',
  'Multiply each fill by its price. Divide total proceeds by the original size only if all units sold. Compare that weighted price with the stop and budget for slippage before entering.',
  'Displayed bids can be pulled. This example assumes a static order book and sufficient size. With no bids, there may be no exit at all. Check the venue’s trigger and order rules.',
  (a,b,rng)=>{
    const entry=25+7*a+11*b, trigger=entry-1-b*.4
    const gap=[.018,.007,.053,.11][a], step=.003+.004*b
    const bids=seq(5,j=>two(trigger*(1-gap-j*step)))
    const sizes=seq(5,()=>Math.floor(24+rng()*70))
    const qty=Math.floor(sum(sizes)*(.56+b*.1+.015*a))
    let left=qty
    const fills=sizes.map(n=>{const f=Math.min(n,left); left-=f; return f})
    const proceeds=fills.map((v,j)=>v*bids[j]), mean=sum(proceeds)/qty
    const svg=txt(14,16,'Bid price',gray,'start')+txt(306,16,'Sold / bid size',red,'end')
      +bids.map((bid,j)=>{
        const y=32+26*j
        return txt(14,y+5,cash(bid),white,'start')+box(74,y-5,150*sizes[j]/max(sizes),12,faint)
          +box(74,y-5,150*fills[j]/max(sizes),12,red,.92)+txt(306,y+5,`${fills[j]} / ${sizes[j]}`,gray,'end')
      }).join('')
    return {svg,label:`${qty} tokens · ${percent(1-mean/trigger)} below stop`,
      note:`At ${cash(entry)} entry, a ${cash(trigger)} stop implied ${cash((entry-trigger)*qty)} in price risk. The ${qty} tokens sold at an average of ${cash(mean)}, making the simulated loss ${cash((entry-mean)*qty)} before fees.`,
      columns:['Bid','Available','Sold','Proceeds'],rows:bids.map((p,j)=>[cash(p),sizes[j],fills[j],cash(proceeds[j])])}
  })

register('pool-stress','When the Exit Pool Dries Up','pool','Risk',
  'If liquidity providers withdraw both assets proportionately, a meme coin can keep the same quoted spot price while becoming much harder to sell.',
  'Each dot is a separate sale of the same tokens in a simple constant-product pool. The horizontal axis shows the fraction of liquidity removed. Mint tracks sale proceeds and the dashed line shows the original value at spot.',
  'For remaining dollar reserves Y and a position worth V at spot, the model pays Y × V ÷ (Y + V). Compare this with the cash expected at a chart stop. With an empty pool, this route cannot execute.',
  'The model skips fees, token restrictions, competing sales and concentrated ranges. The ability to sell in a small test does not establish that a larger order can exit later.',
  (a,b)=>{
    const pool=10000+7500*b+1250*a, size=[1250,450,2200,3750][a]+125*b
    const removed=[0,.5,.75,.9,.97,1]
    const proceeds=p=>pool*(1-p)*size/(pool*(1-p)+size)
    const x=p=>16+288*p, y=yScale([0,size],34,124)
    const values=seq(151,j=>proceeds(j/150))
    const svg=txt(16,16,'Cash out',mint,'start',11)+txt(304,16,cash(size)+' at spot',gray,'end',11)
      +line(16,y(size),304,y(size),gray,'4 4')+line(16,y(0),304,y(0),faint)
      +trace(values,j=>x(j/150),y,mint,2.35)
      +removed.map(p=>dot(x(p),y(proceeds(p)),p===1?red:mint,2.6)).join('')
      +[0,.25,.5,.75,1].map(p=>txt(x(p),144,percent(p))).join('')
    return {svg,label:`${cash(size)} marked · ${cash(pool)} cash reserve`,
      note:`At full depth the sale returns ${cash(proceeds(0))}. With 90% removed, ${cash(pool*.1)} in cash reserves yields ${cash(proceeds(.9))}, or ${percent(proceeds(.9)/size)} of the marked value. The last point means no sale through this pool.`,
      columns:['Removed','Cash pool','Sale proceeds','Shortfall'],rows:removed.map(p=>[percent(p),cash(pool*(1-p)),p===1?'No sale':cash(proceeds(p)),p===1?'—':percent(1-proceeds(p)/size)])}
  })

register('failed-rally','Sell Rule for a Failed Rally','levels','Bearish',
  'When a breakout stalls, a close back below the former ceiling can challenge the original reason for holding. Compare the first close back inside with a later retest.',
  'The gold line is the earlier ceiling. This long scenario starts at the first close above it. A completed close below the line flags failure. If price later tests the ceiling from below and closes under it again, a second rule flags a failed retest.',
  'Choose which test matters before entering. Requiring another test can filter out a brief dip, but the market may fall without returning. A separate downside limit still matters.',
  'A wick below the line alone will not satisfy either close-based rule. The example shows observations only. There is no guarantee of a fill at a closing price.',
  (a,b,rng)=>{
    const level=[14,.008,75,.00022][b]*(1+.1*a), price=v=>'$'+num(level*(1+.032*v),[4,7,4,8][b])
    const later=[
      [.26,-.22,-.46,-.21,-.14,-.58,-.73,-1.14],
      [.28,-.23,-.37,.16,.42,.36,.78,1.12],
      [.29,.09,.24,.38,.33,.71,.64,.98],
      [.15,-.21,-.56,-.61,-.94,-1.17,-1.21,-1.53]
    ][a]
    const closes=[-.9,-.53,-.68,-.11,-.37,-.76,-.28,-.12,-.35,-.46,-.12,.29,.51,.86,.63,...later]
      .map(v=>v+(rng()-.5)*.1)
    const bars=candles(closes,rng,.07)
    bars[3].h=bars[7].h=0
    for(let j=0;j<11;j++) bars[j].h=Math.min(bars[j].h,0)
    if(a===0) bars[19].h=.06
    if(a===2) bars[16].l=-.13
    const loss=closes.findIndex((v,j)=>j>11&&v<0)
    const retest=bars.findIndex((bar,j)=>loss>=0&&j>loss&&bar.h>=0&&bar.c<0)
    const x=xScale(bars.length),y=yScale(extent(bars))
    let svg=guide(y(0),'Ceiling',gold,x(3))+plot(bars,x,y)+dot(x(11),y(closes[11]),blue)
    if(loss!==-1) svg+=dot(x(loss),y(closes[loss]),red)
    if(retest!==-1) svg+=dot(x(retest),y(closes[retest]),purple)
    const events=[['Ceiling',3,0],['Entry',11,closes[11]]]
    if(loss!==-1) events.push(['Back inside',loss,closes[loss]])
    if(retest!==-1) events.push(['Failed retest',retest,closes[retest]])
    events.push(['Last close',closes.length-1,last(closes)])
    return {svg,label:`${['Retest failed','Reclaimed','Wick only','No retest'][a]} · ${price(0)} ceiling`,
      note:`The breakout closed at ${price(closes[11])}. ${loss===-1?'A wick reached below the ceiling, but every later close held above it.':'Bar '+(loss+1)+' closed back inside at '+price(closes[loss])+'. '+(retest!==-1?'Bar '+(retest+1)+' tested the line from below and closed at '+price(closes[retest])+'.':a===1?'The next push recovered the level.':'Price kept falling without testing the line again.')}`,
      columns:['Event','Bar','Price','Vs. ceiling'],rows:events.map(([t,j,v])=>[t,j+1,price(v),percent(v*.032)])}
  })

register('breakeven','Break-Even Sell Price','fees','Metric',
  'A sell order at the original purchase price can still lose money. Calculate the execution price needed to recover both sides of the trade.',
  'Assume a spot purchase with both fees charged in dollars. Multiply the entry fill by one plus the buy fee. Divide that cost by one minus the sell fee. The result is the required sale fill per token.',
  'The chart compares the gross result with the result after both fees at different sale fills. The gold dot marks net break-even. If a sell stop triggers at that price, slippage can still cause a loss.',
  'Maker and taker costs may differ. A fee paid in tokens changes how much remains to sell. The worked examples use hypothetical fees and exclude network costs.',
  (a,b)=>{
    const entry=2+5*b+2.5*a, size=100+b*40
    const buy=.001*(1+a), sell=.0015+.001*b+.0002*a
    const needed=entry*(1+buy)/(1-sell)
    const gross=p=>(p-entry)*size, net=p=>(p*(1-sell)-entry*(1+buy))*size
    const start=entry*.989, end=entry*1.018
    const x=p=>16+288*(p-start)/(end-start), y=yScale([net(start),gross(end)],28,123)
    const svg=txt(16,16,'Gross P/L',blue,'start',11)+txt(304,16,'After fees',mint,'end',11)
      +line(12,y(0),308,y(0),gray,'4 4')+line(x(entry),27,x(entry),126,blue,'3 4')
      +line(x(start),y(gross(start)),x(end),y(gross(end)),blue,'',1.8)
      +line(x(start),y(net(start)),x(needed),y(0),red,'',2.4)+line(x(needed),y(0),x(end),y(net(end)),mint,'',2.4)
      +dot(x(needed),y(0),gold)+dot(x(entry),y(0),blue)
      +txt(x(entry)-4,143,'Entry',blue,'end')+txt(x(needed)+4,143,'$'+num(needed,5),gold,'start')
    return {svg,label:`${percent(buy)} buy · ${percent(sell)} sell fee`,
      note:`With ${size} tokens bought at ${cash(entry)}, selling at entry loses ${cash(-net(entry))}. An average fill near $${num(needed,5)} recovers both fees, ${percent(needed/entry-1)} above the purchase price.`,
      columns:['Sell fill','Gross P/L','Fees','Net P/L'],rows:[start,entry,needed,entry*1.01,end].map(p=>['$'+num(p,5),cash(gross(p)),cash(gross(p)-net(p)),cash(net(p))])}
  })

register('trailing-swings','Trail Below Higher Lows','plan','Neutral',
  'A stop that follows confirmed pullbacks moves in steps. The next low only becomes usable once a rebound confirms it.',
  'In this close-only example, a local low needs two successive higher closes to confirm it. At the second higher close, raise the gold line to that low minus a fixed buffer if that would tighten the stop. The new trigger applies to the following sample.',
  'Read the confirmation bar in the table, then look for the first later close at or below the active line. Compare the last trigger with the highest close to measure how much of the advance could be given back.',
  'Drawing the new stop backward to the low uses information the trader did not have yet. Real stop orders may trigger between closes, and their fills can differ from the line.',
  (a,b,rng)=>{
    const {quote}=terms(a,b)
    const pad=.2+b*.08
    const tail=[[2.25,2.16,1.83,1.16,.87],[2.31,2.14,2.45,2.69,2.84],[2.08,1.66,.95,1.4,2.58],[2.35,1.92,1.61,1.77,1.57]][a]
    const price=[0,.37,.68,.53,.17,.44,.84,1.22,1,.78,1.11,1.57,1.89,1.66,1.42,1.74,2.08,...tail]
      .map((v,j)=>j?v+(rng()-.5)*.12:0)
    const x=xScale(price.length,16,304),y=yScale([...price,-1],28,143)
    const updates=[['Initial',0,null,-1]]
    let stop=-1, end=null, steps=`M${x(0)} ${two(y(stop))}`
    for(let j=1;j<price.length;j++){
      if(price[j]<=stop) {end=j; break}
      if(j<3 || price[j-3]<=price[j-2] || price[j-2]>=price[j-1] || price[j-1]>=price[j]) continue
      const next=price[j-2]-pad
      if(next<=stop) continue
      stop=next
      updates.push(['Raised',j,price[j-2],stop])
      steps+=`H${two(x(j))}V${two(y(stop))}`
    }
    const finish=end??price.length-1
    steps+='H'+two(x(finish))
    const svg=txt(16,15,'Closing price',mint,'start',11)+txt(304,15,'Active stop',gold,'end',11)
      +trace(price,x,y,faint)+trace(price.slice(0,finish+1),x,y,mint,2.25)+path(steps,gold,1.8)
      +updates.slice(1).map(([,j,v])=>dot(x(j-2),y(v),blue,2.4)).join('')
      +(end!==null?dot(x(end),y(price[end]),red):'')
    return {svg,label:`${quote(stop)} stop · ${end===null?'Still open':'Bar '+(end+1)+' trigger'}`,
      note:`From ${quote(0)} entry, each confirmed low used a ${unitR(pad)} buffer, where 1R is the original stop distance. The last trigger of ${quote(stop)} sat ${unitR(max(price.slice(0,finish+1))-stop)} below the best close. ${end===null?'It held through the final bar.':'Bar '+(end+1)+' closed at '+quote(price[end])+', through the stop.'}`,
      columns:['Change','Bar','Prior low','Trigger'],rows:updates.map(([name,j,v,p])=>[name,j+1,v===null?'—':quote(v),quote(p)])}
  })

register('fee-drag','Meme Coin Exit Costs','tax','Risk',
  'A fixed network cost applies each time a sale goes through. Compare one exit with several smaller sales at the same quote after a token sell fee.',
  'The lavender segment is the modeled fee held back by the token contract. Amber represents network costs and mint shows the cash left. The four rows assume the same total sale value, split into different numbers of transactions.',
  'Compare the expected cash after all transactions with the original outlay. Check quoted output, token restrictions and network costs separately. If a reliable sale route cannot be established, the plan may be unusable.',
  'Splitting a sale can change fills. These examples hold price fixed to isolate costs and assume every sale succeeds. A failed swap can still consume network fees.',
  (a,b)=>{
    const gross=80+40*b+12*a, basis=gross*.91
    const rate=.02+.035*a+.004*b, network=1.5+1.1*b+.25*a
    const counts=[1,2,4,8], fee=gross*rate
    const cashOut=n=>gross-fee-network*n
    const width=n=>248*n/gross
    const svg=txt(18,17,'Cash left',mint,'start',11)+txt(162,17,'Token fee',purple,'middle',11)+txt(302,17,'Network',gold,'end',11)
      +counts.map((n,j)=>{
        const y=34+30*j, net=cashOut(n)
        return txt(18,y+11,n+'×',white,'start',11)+box(53,y,width(net),15,mint,.93,2)
          +box(53+width(net),y,width(fee),15,purple,.93,1)+box(53+width(net+fee),y,width(n*network),15,gold,.93,1)
      }).join('')
    return {svg,label:`${percent(rate)} sell fee · ${cash(network)} per swap`,
      note:`At ${cash(gross)} gross, the contract keeps ${cash(fee)}. One sale leaves ${cash(cashOut(1))} compared with ${cash(cashOut(8))} for eight. The original outlay was ${cash(basis)}.`,
      columns:['Swaps','Network','Cash left','Net P/L'],rows:counts.map(n=>[n,cash(n*network),cash(cashOut(n)),cash(cashOut(n)-basis)])}
  })

register('unlock-window','Exit Planning Around Unlocks','vest','Risk',
  'A scheduled release makes previously restricted tokens available. Test the effect of holding different amounts across the event without assuming the recipients will sell.',
  'Start with today’s position value. For each share held across the unlock, multiply the amount left exposed by two hypothetical price moves. The rest is treated as cash at the starting quote, before fees and price impact.',
  'Verify the date, amount and eligible recipients against the project’s published schedule. Compare the unlocked quantity with circulating supply, then test what a deeper decline or a delayed release would mean.',
  'An unlock does not establish the direction or size of a move. Recipients can hold, sell later or be subject to additional restrictions. Advance sales may also move a thin market.',
  (a,b)=>{
    const value=600+225*b+100*a, released=1+.5*a+b, circulating=40+8*b+5*a
    const shock=.14+.07*a+.015*b, rally=.09+.04*b+.013*a
    const y=yScale([-shock,rally],34,124), x=xScale(5,18,300)
    const shares=[0,.25,.5,.75,1]
    const svg=txt(16,17,'−'+percent(shock)+' shock',red,'start',11)+txt(304,17,'+'+percent(rally)+' rebound',mint,'end',11)
      +line(14,y(0),306,y(0),gray,'3 3')
      +[[-shock,red],[rally,mint]].map(([move,c])=>{
        const curve=shares.map(s=>s*move)
        return `<path d="M${x(0)} ${two(y(0))}L${x(4)} ${two(y(move))}V${two(y(0))}Z" fill="${c}" opacity=".13"/>`
          +trace(curve,x,y,c)+curve.slice(1).map((p,j)=>dot(x(j+1),y(p),c,2.5)).join('')
      }).join('')+shares.map((p,j)=>txt(x(j),144,percent(p))).join('')
    return {svg,label:`${num(released)}M unlocked · ${num(circulating)}M circulating`,
      note:`The release equals ${percent(released/circulating)} of circulating supply. Keeping half of ${cash(value)} exposed gives a hypothetical ${cash(value*.5*shock)} loss under the decline or a ${cash(value*.5*rally)} gain under the rise. Neither move follows mechanically from the unlock.`,
      columns:['Held','Exposed','If down','If up'],rows:shares.map(s=>[percent(s),cash(s*value),cash(-s*value*shock),cash(s*value*rally)])}
  })
