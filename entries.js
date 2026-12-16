// Each scenario describes a hypothetical test set before the outcome.
// These decision rules illustrate ways to reason about a trade, not forecasts.
const sources = {
  level: ['StockCharts · Support and Resistance', 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/support-and-resistance'],
  pullback: ['Charles Schwab · Breakouts and pullbacks', 'https://www.schwab.com/learn/story/how-to-pick-stocks-using-fundamental-and-technical-analysis'],
  volume: ['Charles Schwab · Volume as an indicator', 'https://www.schwab.com/learn/story/trading-volume-as-market-indicator'],
  plan: ['CME Group · Risk and a trade plan', 'https://www.cmegroup.com/education/courses/building-a-trade-plan/risk-management-and-your-trade-plan'],
  hype: ['Investor.gov · Crypto scams', 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/crypto-scams'],
  pool: ['Uniswap · How pools work', 'https://developers.uniswap.org/docs/get-started/concepts/how-uniswap-works'],
  sells: ['Uniswap · Unsellable token scams', 'https://support.uniswap.org/hc/en-us/articles/17523088290573-Unsellable-token-scams'],
  drain: ['Chainalysis · Market manipulation', 'https://www.chainalysis.com/blog/crypto-market-manipulation-wash-trading-pump-and-dump-2025/'],
  depth: ['CoinMarketCap · On-chain liquidity and market cap', 'https://coinmarketcap.com/academy/article/on-chain-liquidity-to-market-cap-ratio-now-live-on-coinmarketcap-why-it-matters']
}
export const sheets = []
function add(key,title,bias,ref,summary,read,check,trap,render) {
  const [sourceName,source]=sources[ref]
  sheets.push({id:'entry-'+key,title,topic:'Entries & Exits',markets:['Crypto','Meme Coins'],
    bias,sourceName,source,summary,read,check,trap,render})
}
export function study(sheet,i) {
  let seed=[...sheet.id].reduce((k,c)=>Math.imul(k,37)+c.charCodeAt(0),i+37)
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
  const data=sheet.render(i%4, Math.floor(i/4), r)
  const label=(sheet.title+' · '+data.label).replaceAll('&','&amp;')
  data.svg=`<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" font-family="inherit">${data.svg}</svg>`
  return data
}
const green='#3ae6ae',red='#ff657c',blue='#65b4ff',gold='#ffbf71',purple='#ab96ff',gray='#95a5bc',ink='#e0ebf7',dim='#405068'
const seq=(n,f)=>Array.from({length:n},(_,j)=>f(j))
const last=xs=>xs.at(-1)
const sum=xs=>xs.reduce((a,b)=>a+b,0)
const fmt=(n,d=2)=>n.toLocaleString('en-US',{maximumFractionDigits:d})
const usd=n=>'$'+fmt(n,n<.01?9:n<1?6:n<100?4:2)
const pct=(fraction,digits=1)=>fmt(fraction*100,digits)+'%'
const px=n=>Math.round(n*100)/100
const sample=(label,note,svg,columns,rows)=>({label,note,svg,columns,rows})
const rect=(x,y,w,h,c,opacity=1,radius=1.3)=>`<rect x="${px(x)}" y="${px(y)}" width="${px(w)}" height="${px(h)}" rx="${radius}" fill="${c}" opacity="${opacity}"/>`
const line=(x,y,X,Y,c,dash='none',width=1,opacity=1)=>`<path d="M${px(x)} ${px(y)}L${px(X)} ${px(Y)}" fill="none" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash}" opacity="${opacity}"/>`
const txt=(x,y,t,c=gray,anchor='start',size=10.5)=>`<text x="${px(x)}" y="${px(y)}" font-size="${size}" font-weight="560" fill="${c}" text-anchor="${anchor}">${t}</text>`
const dot=(x,y,c,size=3)=>`<circle cx="${px(x)}" cy="${px(y)}" r="${size+4}" fill="${c}" opacity=".16"/><circle cx="${px(x)}" cy="${px(y)}" r="${size}" stroke="#13191f" stroke-width="1.3" fill="${c}"/>`
const curve=(a,x,y,c,fillTo)=> {
  const d=a.map((v,j)=>`${j?'L':'M'}${px(x(j))} ${px(y(v))}`).join('')
  const fill=fillTo===undefined?'':`<path d="${d}V${fillTo}H${x(0)}Z" fill="${c}" opacity=".08"/>`
  return fill+`<path class="trace" pathLength="1" d="${d}" stroke="${c}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.2" fill="none"/>`
}
function candle(x,width,b,y,j) {
  const c=b.close>b.open?green:red
  const h=Math.abs(y(b.open)-y(b.close))
  const top=(y(b.open)+y(b.close)-Math.max(1.8,h))/2
  return `<g class="candle" style="--i:${j}">`+line(x,y(b.low),x,y(b.high),c,'none',1.35)+rect(x-width/2,top,width,Math.max(h,1.8),c,1,1)+'</g>'
}

// Offsets around a premarked level keep the setup independent of future bars.
// The four decision cases in each template mix holds, failures and non-triggers.
const formations={
  retest:{
    lead:[-5,-3.8,-2,-2.7,-.7,-1.6,-3,-1.8,-.6,-1.4,-.9,1.4,3,2.1,1.2],
    tests:[[.4,2.2],[-.8,-1.7],[.5,.6],[.25,2.6]],
    outcomes:[[3.2,2.6,4.6,5.4],[-2.2,-1.2,-2.6,-3.7],[1.5,.6,.3,1.2],[1.5,.5,-1.4,-2.1]],
    labels:['Retest holds','Lost the level','High still intact','Confirmed, then failed'],
    marks:[4,11,15,16,20], reference:'Old ceiling'
  },
  reclaim:{
    lead:[4,3,1.8,2.2,.7,1.8,2.1,1.3,.7,1.1,2,.8,-1.8,-2.1,-1.3],
    tests:[[.9,1.6],[-.4,-1.6],[.7,-1.2],[1.3,.4]],
    outcomes:[[.8,2.4,2,4],[-2.2,-3,-2.3,-4],[-2.5,-3.1,-1.7,-2.5],[1.2,.5,-.5,-1.6]],
    labels:['Floor recovered','Wick only','One close above','Brief recovery'],
    marks:[4,12,15,16,20],reference:'Old floor'
  },
  pullback:{
    lead:[-3,-1.8,-.7,1.8,2.6,1.2,.45,1.7,3,2.6,4.1,5.7,5,4.1,3.5],
    tests:[[2.5,4.8],[1.9,2.5],[-1.1,1.8],[2.7,4.9]],
    outcomes:[[5.6,5,6.7,7.9],[2,1,.8,2.2],[.8,-1.5,-.7,-2],[5.1,3.4,1.9,1]],
    labels:['Higher low holds','Bounce still inside','Prior low lost','Bounce reversed'],
    marks:[6,11,15,16,20],reference:'Prior low'
  },
  'breakout-volume':{
    lead:[-4.6,-3.3,-3.8,-2,-.7,-1.6,-3.1,-2.3,-1.4,-.65,-2.3,-2.7,-2,-1.3,-.7],
    tests:[[1.9,2.6],[1.6,1.1],[-.6,-1],[1.7,1.1]],
    outcomes:[[3.3,2.5,3.9,4.3],[1.6,2.4,.8,1.6],[-1.5,-2.4,-2,-3],[.5,-1.6,-2.4,-1.5]],
    labels:['Price and volume','Quiet breakout','Busy rejection','Heavy volume failed'],
    marks:[10,14,15,16,20],reference:'Ceiling'
  },
  'false-break':{
    lead:[-4,-3.3,-2.2,-1.3,-.65,-1.6,-3,-2.6,-.7,-1.2,-2.2,-1.4,-1.9,-1.4,-.65],
    tests:[[1.25,-1.7],[-.55,-1.2],[2,1.1],[.8,-.55]],
    outcomes:[[-2.1,-1.4,-3.2,-4.5],[-1.5,-2.2,-1.2,-2.1],[1.6,2.6,2.2,3.2],[-.7,1.8,2.4,3]],
    labels:['Back in range','Wick rejection','Two closes hold','Recovers later'],
    marks:[4,8,15,16,20],reference:'Range high'
  }
}
function setup(key) {
  return (a,b,r)=>{
    const template=formations[key], volume=key==='breakout-volume'
    const timeframe=['5m','15m','1h','4h'][b]
    const level=[2.5, .024, 126, .00018][b]*(1+a*.1)
    const unit=level*[.008,.012,.009,.026][b]
    const price=v=>usd(level+unit*v)
    const tail=[...template.outcomes[a]]
    // Alternate follow-through varies independently of the decision.
    if(b===1||b===3) tail[2]+=(b===1?1:-1)*.75
    tail[3]+=b===1?-1:b===2?1:b===3?-.35:0
    const closes=[...template.lead,...template.tests[a],...tail].map(v=>v+(r()-.5)*.36)
    const bars=closes.map((close,j)=>{
      const open=j?closes[j-1]:close+(r()-.5)*1.6
      const high=Math.max(open,close)+.15+r()*.48, low=Math.min(open,close)-.16-r()*.43
      return {open,close,low,high}
    })
    if(key==='reclaim') {
      bars[4].low=bars[8].low=0
      if(a===1) bars[15].high=.52+r()*.45
    } else if(key==='pullback') {
      bars[6].low=0
      bars[15].high=bars[15].open+.26
    } else {
      bars[4].high=bars[key==='breakout-volume'?9:8].high=0
      if(key==='retest'&&a!==1) bars[15].low=-r()*.34
      if((volume&&a===2)||(key==='false-break'&&a===1)) bars[15].high=1+r()*1.3
    }
    const x=j=>17+14.3*j
    const floor=Math.min(...bars.map(v=>v.low)),ceiling=Math.max(...bars.map(v=>v.high))
    const y=v=>27+(ceiling-v)/(ceiling-floor)*(volume?75:115)
    const test=bars[15], confirm=bars[16], end=bars[20]
    const vols=seq(21,()=>Math.round((500+450*r())*(b+1)))
    const avg=sum(vols.slice(5,15))/10
    vols[15]=Math.round(avg*([2.4,.53,2.7,1.65][a]+r()*.28))
    const multiple=vols[15]/avg
    const qualifies=key==='pullback'?test.low>0&&confirm.close>test.high:
      key==='retest'?test.close>0&&confirm.close>test.high:
      volume?test.close>0&&multiple>1:test.close>0&&confirm.close>0
    const mark=qualifies?green:red
    let svg=txt(13,15,timeframe+' bars',gray)+txt(306,15,template.reference+' '+price(0),gold,'end')
    svg+=rect(11,y(0)-4,299,8,gold,.1,1)+line(11,y(0),310,y(0),gold,'4 4',1.15,.85)
    svg+=rect(x(15)-7,22,28,volume?85:126,mark,.08,4)
    svg+=bars.map((c,j)=>candle(x(j),8.5,c,y,j)).join('')
    const place=volume?15:16
    svg+=dot(x(place),y(bars[place].close),mark,3.4)
    if(volume){
      const vy=v=>147-33*v/Math.max(...vols)
      svg+=vols.map((v,j)=>rect(x(j)-4.25,vy(v),8.5,147-vy(v),bars[j].close>bars[j].open?green:red,j===15?1:.58)).join('')
      svg+=line(11,vy(avg),310,vy(avg),gold,'4 4')
    }
    const em=price(confirm.close), ref=price(0)
    const outcomes={
      retest:`The retest closed at ${price(test.close)}. ${qualifies?`The next close at ${em} cleared the retest high of ${price(test.high)}. The test low of ${price(test.low)} anchors a possible invalidation.`:test.close<0?`It lost the ${ref} level, so this setup is off.`:`The next close at ${em} did not clear the retest high of ${price(test.high)}. Wait for a new test.`}`,
      reclaim:`After a break below ${ref}, bars 16 and 17 closed at ${price(test.close)} and ${em}. ${qualifies?'Both hold above the old floor. A close back under it would undo this recovery.':a===1?'Only the wick reached above the floor. The close rule stays unmet.':'The second close gives back the level. The two-close rule stays unmet.'}`,
      pullback:`The pullback low at ${price(test.low)} ${test.low>0?'stays above':'breaks below'} ${ref}. ${qualifies?`Bar 17 clears the ${price(test.high)} trigger at ${em}. A move below the pullback low would invalidate this bounce.`:test.low<0?'A later green candle cannot restore the higher-low test.':`A close at ${em} falls short of ${price(test.high)}. Wait for a fresh bounce.`}`,
      'breakout-volume':`Bar 16 traded ${fmt(vols[15])} tokens, ${fmt(multiple)}× the prior ten-bar mean of ${fmt(avg)}. ${qualifies?'Price and activity both passed the example test. Check sell-side liquidity separately.':a===1?'Price broke out, but activity lagged. This rule waits.':'Heavy trading did not produce a close above resistance. This rule passes on the setup.'}`,
      'false-break':`Bar 16 reached ${price(test.high)} and closed at ${price(test.close)}. ${qualifies?`A second close at ${em} maintains the break above ${ref}.`:a===1?'The move above the ceiling was only a wick. No close confirmed it.':`Bar 17 finished at ${em}, back below ${ref}. The long setup is canceled.`}`
    }
    const rows=template.marks.map(j=>{
      const bar=bars[j]
      return volume?[j+1,price(bar.close),fmt(vols[j]),fmt(vols[j]/avg)+'×']:[j+1,price(bar.low),price(bar.high),price(bar.close)]
    })
    const finalTest=key==='pullback'||key==='retest'?test.low:0
    const review=qualifies&&end.close<finalTest?' The initial confirmation did not hold.':
      !qualifies&&end.close>0?' A later rise cannot retroactively confirm the setup.':''
    return sample(timeframe+' · '+template.labels[a],outcomes[key]+` Bar 21 closed at ${price(end.close)}.`+review,svg,
      volume?['Bar','Close','Tokens','vs. bars 6–15']:['Bar','Low','High','Close'],rows)
  }
}

add('retest','Breakout Retest Entry','Bullish','level',
  'A former ceiling gets a second test from above. The entry question is whether buyers can hold it and clear the retest high.',
  'Mark the amber resistance line before the breakout. In this exercise bar 16 returns to the line and must close above it. The next completed candle must close above bar 16’s high. The dot marks this decision, green for a pass and coral for a failed test.',
  'For a possible long, compare the confirmed close with the next resistance. Below the retest low the bounce thesis breaks down, giving a possible stop location. Include costs and possible slippage before sizing.',
  'A wick below the line can recover. A close above it can also fail later. If the required stop leaves little upside, the example plan skips the trade.',
  setup('retest'))

add('reclaim','Failed Breakdown Reclaim','Bullish','level',
  'A move below a prior floor can reverse. This exercise looks for two completed candles back above the floor before considering a long.',
  'The first two lows establish the amber support line. After the breakdown, read the two shaded bars. A green dot means both closed above the line. A coral dot means at least one missed.',
  'Compare a possible exit below the reclaimed floor with one below the deeper breakdown low. The deeper choice needs a smaller position for the same planned loss. The rebound may leave little room to the next high.',
  'A recovery on a small pool can come from a single swap. If the quoted sale would erase the apparent bounce, leave the setup alone.',
  setup('reclaim'))

add('pullback','Higher-Low Entry Test','Bullish','pullback',
  'A retracement during an advance gives a way to test whether the sequence of rising lows survives.',
  'Bar 7 sets the old low in amber. The shaded pullback bar must hold above it. For this exercise bar 17 must then close above bar 16’s high. Green marks both tests passing, coral a missing condition.',
  'The prior peak is the first obstacle for a bounce. Compare that distance with the distance to a stop below the pullback low. If a late confirmation uses up most of the upside, the plan can wait.',
  'A small green body can appear inside a decline. Without a higher low, that candle alone fails the trend test.',
  setup('pullback'))

add('breakout-volume','Volume at the Break','Neutral','volume',
  'Compare the candle that tries to break a ceiling with recent activity on the same pair, venue and timeframe.',
  'The top dashed line marks resistance. The lower dashed line is mean token volume across bars 6 through 15. The dot turns green only when bar 16 closes above the ceiling on more than that average volume.',
  'If a claimed breakout misses either condition, this example waits. If both hold, check whether follow-up closes keep the level and whether an exit of the planned size has depth.',
  'A few related wallets can generate turnover. A high bar can also mark a rush to sell. One volume ratio cannot establish genuine demand.',
  setup('breakout-volume'))

add('false-break','When to Cancel a Breakout','Risk','level',
  'A brief push above resistance can trap a late buyer if the next close drops back into the old range.',
  'Read bars 16 and 17 against the amber ceiling. This example requires both closes to stay above it. A coral dot cancels the idea. Green keeps it under consideration.',
  'For a canceled setup, wait for a new sequence. For a position already open, compare the retreat with the failure level defined before the trade and check the available exit quote.',
  'A later rally does not change what was known at bar 17. Moving a stop farther away because the breakout might recover increases the planned loss.',
  setup('false-break'))

add('fomo','Chasing a Meme Coin Pump','Risk','hype',
  'A steep rally can put a late entry far above the last pause. Measure the possible drop back to that base before acting on a promotion.',
  'The gold line marks the price before the surge. The dot marks the quote when a hypothetical buyer notices the move. Divide the distance back to the base by this later quote to measure the exposed fraction.',
  'If the move back to the last base would exceed the example loss limit, skip the chase. Check whether recent buyers can actually sell and whether demand extends beyond a handful of promoters.',
  'A gain and the loss needed to reverse it use different denominators. After a 100% rise, a 50% drop erases the gain. A vertical move alone also cannot prove market manipulation.',
  (a,b,r)=>{
    const start=[.000035,.002,1.5,.047][b]
    const rise=[.45,1.3,2.6,4.2][a]+.17*b
    const base=seq(7,j=>start*(1+(j===6?0:(r()-.5)*.085)))
    const rally=seq(10,j=>start*(1+rise*(((j+1)/10)**1.6+(j===9?0:(r()-.5)*.13))))
    const seen=last(rally), exposure=(seen-start)/seen
    const change=[-.36,.24,-exposure,-.11][b]
    const after=seq(8,j=>seen*(1+change*(j+1)/8+(j===7?0:(r()-.5)*.16)))
    const series=base.concat(rally,after),x=j=>15+12*j
    const high=Math.max(...series),low=Math.min(...series)
    const y=n=>136-103*(n-low)/(high-low)
    const color=change<0?red:green
    let svg=txt(14,16,'Surge +'+pct(rise),green)+txt(306,16,'Back to base −'+pct(exposure),red,'end')
    svg+=line(12,y(start),307,y(start),gold,'4 4')+rect(x(16),y(seen),x(24)-x(16),y(start)-y(seen),red,.08)
    svg+=curve(series.slice(0,17),x,y,green,143)+curve([seen,...after],j=>x(16+j),y,color)
    svg+=line(x(16),y(seen),x(16),y(start),red,'3 3')+dot(x(16),y(seen),gold)+dot(x(24),y(last(after)),color)
    return sample('Late quote · +'+pct(rise),
      `At ${usd(seen)}, a return to ${usd(start)} would cost ${pct(exposure)} before fees. The later quote of ${usd(last(after))} is ${pct(Math.abs(change))} ${change<0?'lower':'higher'} than the late quote. That result was unknown at the dot.`,
      svg,['Stage','Quote','vs. base','vs. late'],[6,12,16,20,24].map((j,k)=>[['Base','Rally','Late quote','Later','Final'][k],usd(series[j]),pct(series[j]/start-1),pct(series[j]/seen-1)]))
  })

add('room','Room to the First Target','Neutral','plan',
  'Before a long entry, compare the remaining upside to the prior high with the planned loss below the latest low. Include round-trip costs.',
  'In this example the first target sits at the previous high and the stop sits just below the recent low. The blue line marks the possible buy. Subtract a fixed cost estimate from the upside and add it to the downside.',
  'Divide the net upside by planned loss to express it in risk units, or R. If the first exit falls short of a chosen minimum, this plan waits for a different price. The threshold is hypothetical.',
  'Choosing a farther target just to improve the ratio ignores the nearer obstacle. Neither the target nor the stop is a guaranteed fill, especially in thin pools.',
  (a,b,r)=>{
    const low=[2,.004,85,.00023][b]
    const range=low*(.08+b*.055+.015*a), high=low+range
    const fraction=[.25,.4,.6,.79][a]+.01*b
    const entry=low+range*fraction,stop=low-range*(.05+b*.015)
    const costs=entry*[.003,.006,.013,.022][b]
    const risk=entry-stop+costs, reward=high-entry-costs, multiple=reward/risk
    const closes=[.41,.52,.84,.96,.82,.71,.77,.58,.4,.47,.31,.1,.05,fraction*.48,fraction*.39,fraction*.73,fraction]
      .map((v,j)=>(j===16||j===3||j===12)?v:v+(r()-.5)*.055)
    const x=j=>14+13*j, y=p=>136-(p-low)/range*108
    const bars=closes.map((v,j)=>{
      const close=low+range*v,open=low+range*(j?closes[j-1]:.54)
      return {open,close,high:j===3?high:Math.min(low+range*.995,Math.max(open,close)+range*(.015+r()*.05)),
        low:j===12?low:Math.max(low+.01*range,Math.min(open,close)-range*(.012+r()*.038))}
    })
    let svg=rect(x(16),y(high),35,y(entry)-y(high),green,.14)+rect(x(16),y(entry),35,y(stop)-y(entry),red,.14)
    for(const [label,p,c,from] of [['Target',high,green,x(3)],['Entry',entry,blue,x(13)],['Stop',stop,red,x(11)]]){
      svg+=line(from,y(p),259,y(p),c,'4 3')+txt(265,y(p)+3,label,c)
    }
    svg+=bars.map((bar,j)=>candle(x(j),7.6,bar,y,j)).join('')+dot(x(16),y(entry),blue)
    const threshold=1.5
    return sample(fmt(multiple)+'R · '+(multiple>=threshold?'Room under this rule':'Short of 1.5R'),
      `A buy at ${usd(entry)} leaves ${usd(reward)} net to the prior high against ${usd(risk)} at risk per token, using ${pct(costs/entry)} total costs. This ${fmt(multiple)}R setup ${multiple>=threshold?'clears':'misses'} the sample 1.5R minimum. The ratio says nothing about the odds of reaching it.`,
      svg,['Level','Price','From entry'],[['Target',high],['Entry',entry],['Swing low',low],['Stop',stop]].map(([label,p])=>[label,usd(p),pct(p/entry-1,2)]))
  })

// Simplified full-range x*y=k pool, no fees or changes in routing.
// Each order is priced separately from the same initial reserves.
add('pool-impact','Order Size vs. Pool Depth','Risk','pool',
  'Check a token’s average buy price at several order sizes. In a shallow pool a small increase in order size can consume much of the planned upside.',
  'Each buy starts from the same reserves. In this fee-free constant-product model, divide cash spent by the cash reserve to get the average price premium over the starting quote. The coral curve uses a shallower pool.',
  'Compare the average fill with the nearest exit target. If the price premium alone uses the available room, this entry fails the test. Check the opposite direction too, especially if the available depth could change.',
  'Slippage tolerance limits adverse changes from a swap quote. Raising it does not undo the impact already included in that quote. Concentrated liquidity, fees and routing can change the result.',
  (a,b,r)=>{
    const cash=[2500,12000,18000,45000][b],deep=cash*(3+a)
    const price=[.008,.15,.0006,2][b]
    const size=Math.round(cash*([.025,.066,.112,.19][a]+r()*.007))
    const target=.09+.015*b
    const orders=[.1,.25,.5,.75,1,1.5].map(f=>Math.round(f*size))
    const cap=Math.max(target,...orders.map(v=>v/cash))*1.08
    const x=j=>14+orders[j]/last(orders)*289, y=v=>132-v/cap*98
    const shallow=orders.map(v=>v/cash), deeper=orders.map(v=>v/deep)
    let svg=txt(14,16,'Thin pool',red)+txt(305,16,'Deeper pool',blue,'end')
    svg+=line(14,y(target),304,y(target),gold,'4 3')+txt(15,y(target)-5,'Target +'+pct(target),gold)
    for (const [series,c] of [[shallow,red],[deeper,blue]]) {
      svg+=curve(series,x,y,c)
      svg+=series.map((n,j)=>dot(x(j),y(n),c,j===4?3.8:2)).join('')
    }
    svg+=txt(15,149,usd(orders[0]))+txt(306,149,usd(last(orders)),gray,'end')
    return sample(usd(size)+' buy · '+pct(size/cash)+' premium',
      `The spot quote is ${usd(price)}. A ${usd(size)} buy averages ${usd(price*(1+size/cash))} against ${usd(cash)} in cash reserves. That ${size/cash>=target?'already exceeds':'leaves some room below'} the ${usd(price*(1+target))} target. With ${usd(deep)} in cash reserves the premium falls to ${pct(size/deep)}.`,
      svg,['Cash in','Thin premium','Deep premium','Thin avg.'],orders.map((n,j)=>[usd(n),pct(shallow[j],2),pct(deeper[j],2),usd(price*(1+n/cash))]))
  })

add('sellability','Can Holders Actually Sell?','Risk','sells',
  'Before a meme coin entry, check whether ordinary holders can complete sales for meaningful proceeds. A successful buy says little about the return trip.',
  'Each row is a time window. The mint segment counts completed sales and the coral segment counts failed attempts. Compare both with buys in the table. A long run of failures can point to blocked exits or severe trading friction.',
  'Verify the token address, actual sale proceeds, fees and any restrictions using independent records. An unexplained sell block is a reason to pass. No purchase is needed for this check.',
  'Failed transactions can have other causes, and privileged wallets may still sell. A few completions or a clean automated scan cannot establish that any particular wallet can exit.',
  (a,b,r)=>{
    const attempts=seq(5,j=>Math.round(11+j*(4+b)+r()*(11+4*b)))
    const buys=attempts.map(n=>n*(2+b)+Math.round(20*r()))
    const rates=[[.81,.55,.14,0,0],[.02,0,0,0,0],[.88,.8,.79,.72,.82],[.24,.52,.67,.18,.08]][a]
    const completed=attempts.map((n,j)=>Math.round(n*rates[j]))
    const peak=Math.max(...attempts)
    let svg=txt(15,15,'Completed sells',green)+txt(305,15,'Failed attempts',red,'end')
    for(let j=0;j<5;j++) {
      const y=31+j*24,w=198/peak
      svg+=txt(15,y+8,'T'+(j+1))+rect(45,y-2,198,12,dim,.2)
      svg+=rect(45,y-2,completed[j]*w,12,green,.86)+rect(45+completed[j]*w,y-2,(attempts[j]-completed[j])*w,12,red,.86)
      svg+=txt(305,y+8,completed[j]+' / '+attempts[j],ink,'end')
    }
    return sample(sum(completed)+' of '+sum(attempts)+' sales completed',
      `There were ${fmt(sum(buys))} buys, but only ${sum(completed)} of ${sum(attempts)} sell attempts completed. ${a===2?'Sales continue. Check net proceeds and who received them before drawing any conclusion.':a===3?'Completions fell sharply in the last two windows. The exit path needs an explanation.':'No attempt succeeded in either of the final two windows. This example rejects the entry.'}`,
      svg,['Window','Buys','Sold','Failed'],attempts.map((n,j)=>['T'+(j+1),buys[j],completed[j],n-completed[j]]))
  })

add('liquidity-drain','Exit After a Liquidity Cut','Risk','drain',
  'A liquidity withdrawal can leave the displayed price unchanged yet sharply reduce what a sale would return.',
  'The example removes the same fraction of both reserves from a simple constant-product pool before a sale. The dashed line marks the token position’s quoted value. Coral shows proceeds at increasing levels of liquidity removal.',
  'Inspect who can withdraw liquidity and when restrictions end. Stress-test the intended position against a smaller reserve. If the result breaks the loss limit, the original exit assumption is too optimistic.',
  'A shrinking reserve alone does not prove misconduct. Ordinary liquidity migrations can change the route. With no liquidity left in this pool, no stop order can force it to buy.',
  (a,b,r)=>{
    const cash=[4500,8500,23000,97000][b]
    const marked=Math.round(cash*(.015+.017*a+.008*r()))
    const removed=[0,.22+.03*a,.55+.03*b,.78+.04*a,.94+.01*b,.985+.004*a]
    const proceeds=removed.map(f=>marked*(cash*(1-f))/(cash*(1-f)+marked))
    const x=j=>17+56.8*j, y=v=>136-105*v/marked
    let svg=txt(15,16,'Marked '+usd(marked),gold)+txt(305,16,'Sale proceeds',red,'end')
    svg+=line(12,y(marked),307,y(marked),gold,'5 4')+curve(proceeds,x,y,red,139)
    svg+=proceeds.map((p,j)=>dot(x(j),y(p),red)+txt(x(j),151,pct(removed[j]),gray,'middle',9.3)).join('')
    return sample(pct(last(removed))+' removed · $'+fmt(last(proceeds))+' proceeds',
      `With ${usd(cash)} of cash reserves, this ${usd(marked)} position sells for ${usd(proceeds[0])}. Removing ${pct(last(removed))} of both reserves cuts proceeds to ${usd(last(proceeds))}, ${pct(1-last(proceeds)/marked)} below the mark. This model excludes fees.`,
      svg,['Removed','Cash left','Proceeds','Below mark'],removed.map((f,j)=>[pct(f),usd(cash*(1-f)),usd(proceeds[j]),pct(1-proceeds[j]/marked)]))
  })

add('whale-overhang','Large Holder vs. Exit Depth','Risk','depth',
  'A holder’s potential sale can be large relative to nearby bids even when its share of the circulating supply looks modest.',
  'The gold line marks all bid units within 2% of the midpoint on one book. Compare this capacity with different fractions of a large holder’s balance. Coral bars represent sales too large for those bids alone.',
  'Distinguish trading wallets from exchange custody, bridges and pool contracts. Ask how much nearby depth would remain for another sale if this holder sold first. A thin remainder weakens any exit plan.',
  'The exercise assumes a static book. Other traders can add or cancel bids. A wallet balance tells you neither who owns it nor whether they plan to sell.',
  (a,b,r)=>{
    const balance=[15000,40000,55000,125000][b]*(1+a)
    const depth=Math.round(balance*([.12,.04,.28,.59][a]+r()*.032))
    const fractions=[.01,.05,.1,.25,.5,1]
    const sizes=fractions.map(f=>Math.round(f*balance))
    const w=v=>166*v/balance
    let svg=txt(13,14,'Share sold',gray)+txt(307,14,'Sale ÷ bid depth',gold,'end')
    sizes.forEach((n,j)=>{
      const y=30+21*j,c=n>depth?red:green
      svg+=txt(14,y+6,pct(fractions[j]))+rect(57,y-3,166,10,dim,.22)+rect(57,y-3,w(n),10,c,.88)
      svg+=txt(305,y+6,pct(n/depth,0),c,'end')
    })
    svg+=line(57+w(depth),22,57+w(depth),146,gold,'3 2',1.4)
    return sample(fmt(balance)+' held · '+fmt(depth)+' bid units',
      `Selling a quarter of ${fmt(balance)} tokens would require ${pct(sizes[3]/depth)} of the ${fmt(depth)} units bid. ${sizes[3]>depth?`The last ${fmt(sizes[3]-depth)} tokens would need other buyers or worse prices.`:`Only ${fmt(depth-sizes[3])} units of visible demand would remain in the band.`}`,
      svg,['Share sold','Sale units','Bids left','Excess units'],sizes.map((n,j)=>[pct(fractions[j]),fmt(n),fmt(Math.max(0,depth-n)),fmt(Math.max(0,n-depth))]))
  })

add('social-hype','Hype vs. Real Exit Quotes','Risk','hype',
  'A jump in social attention can coincide with shrinking exit value. Compare promotion activity with a sale quote for the same token amount over time.',
  'Both lines start at 100. Violet tracks post counts and mint tracks the quoted proceeds of a fixed sale. An index of 160 means a 60% increase from the first window. The table shows raw observations.',
  'Use the same token address, route and quantity across observations. A narrowing exit can outweigh a convincing price chart. If promotion is the only reason for entry, the plan passes.',
  'Reposts can be coordinated, and a quote can expire or fail. Even a rising sale quote cannot verify claims about a project or guarantee a later exit.',
  (a,b,r)=>{
    const posts=18+14*b+3*a
    const initial=150+85*b+10*a
    const mentions=seq(6,j=>j?Math.round(posts*(1+(.38+.085*a)*j+(r()-.5)*.49)):posts)
    const bids=seq(6,j=>j?Math.round(initial*(1+[-.13,-.055,.12,.01][a]*j+(r()-.5)*.145)):initial)
    const p=mentions.map(v=>100*v/posts),q=bids.map(v=>100*v/initial)
    const max=Math.max(...p,...q)
    const x=j=>17+57*j, y=v=>141-111*v/max
    let svg=txt(14,16,'Social posts',purple)+txt(305,16,'Fixed sale quote',green,'end')
    svg+=line(14,y(100),306,y(100),gray,'4 4')+curve(p,x,y,purple)+curve(q,x,y,green)
    svg+=p.map((v,j)=>dot(x(j),y(v),purple,2.6)+dot(x(j),y(q[j]),green,2.6)).join('')
    return sample(fmt(last(p)/100)+'× mentions · '+usd(last(bids))+' sale',
      `Post count rose from ${posts} to ${last(mentions)}. The same token quantity went from a ${usd(initial)} sale quote to ${usd(last(bids))}, ${pct(Math.abs(last(q)/100-1))} ${last(q)>100?'higher':'lower'}. ${last(q)>100?'Both increased, but posts outpaced the quote.':'Attention grew as exit value fell.'} Neither line establishes cause.`,
      svg,['Window','Posts','Sale quote','Sale index'],p.map((v,j)=>['T'+(j+1),mentions[j],usd(bids[j]),fmt(q[j],1)]))
  })
