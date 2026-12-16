// Long spot trades only. Inputs are USD and percentage points. Never round
// intermediate prices or quantities, including for tiny per-token amounts.
export function stopLevel(v) {
  return v.manual ? v.stop : v.low * (1 - v.buffer / 100)
}
function finitePositive(v) {
  return Number.isFinite(v) && v>0
}
const pct = x => Number.isFinite(x) && x>=0 && x<100
const bad = (field,error) => ({field,error})

export function calculate(v) {
  const { balance,risk,entry,low,manual,buffer,t1,t2,split,fee,slip,gapPct }=v
  if(!finitePositive(balance)) return bad('balance','Enter a positive cash balance.')
  if(!finitePositive(risk)||risk>100) return bad('risk','Risk must be above 0% and at most 100%.')
  if(!finitePositive(entry)) return bad('entry','Enter a positive entry price.')
  if(!manual && !(finitePositive(low)&&low<entry)) return bad('low','The swing low must be positive and below the entry.')
  if(!manual && !pct(buffer)) return bad('buffer','Use a buffer from 0% to less than 100%.')
  const stop=stopLevel(v)
  if(!(finitePositive(stop)&&stop<entry)) return bad(manual?'stop':'low','The stop must be positive and below the entry.')
  if(!pct(fee)) return bad('fee','Fee per side must be at least 0% and less than 100%.')
  if(!pct(slip)) return bad('slip','Slippage per side must be at least 0% and less than 100%.')
  const buy=entry*(1+slip/100)*(1+fee/100)
  const sell=(1-slip/100)*(1-fee/100)
  const perUnit=buy-stop*sell
  const breakEven=buy/sell
  const targetAt=r=>(buy+r*perUnit)/sell
  // These two levels are optional arithmetic examples. The price inputs
  // remain independently editable and may be based on actual resistance.
  const levels={oneR:targetAt(1),threeR:targetAt(3)}
  if(!finitePositive(levels.threeR) || !(levels.threeR>levels.oneR&&levels.oneR>entry)) {
    return bad('entry','The prices are too large or too close together. Check the entry and stop.')
  }
  if(!(finitePositive(t1)&&t1>entry)) return {...bad('t1','The first sell level must be above the entry.'),...levels}
  if(!(finitePositive(t2)&&t2>t1)) return {...bad('t2','The second sell level must be above the first.'),...levels}
  if(!pct(split)||split===0) return bad('split','Choose a first sale between 0% and 100%, excluding both endpoints.')
  if(!pct(gapPct)) return bad('gapPct','Extra drop below the stop must be at least 0% and less than 100%.')
  const budget=balance*(risk/100)
  const capped=budget/perUnit>balance/buy
  const units=Math.min(budget/perUnit,balance/buy)
  const cost=units*buy, loss=perUnit*units
  const pnl=price=>units*(price*sell-buy)
  const first=pnl(t1), second=pnl(t2), weight=split/100
  const both=weight*first+(1-weight)*second
  const partial=weight*first-(1-weight)*loss
  const gapPrice=stop*(1-gapPct/100)
  const result={stop,budget,units,cost,loss,first,second,both,partial,gap:pnl(gapPrice),
    gapPrice,blocked:-cost,rr:both/loss,breakEven,buy,sell,...levels}
  if(!Object.values(result).every(Number.isFinite) || !(units>0&&loss>0&&cost>0)) {
    return bad('entry','Those numbers are outside the calculator’s range. Check the price and balance.')
  }
  return {...result,capped}
}
