// Schematic histories in fractions of the visible range, ending at the
// hypothetical entry. These are diagrams, never a feed of token prices.
const paths={
  retest:[.83,.92,.84,.69,.74,.62,.48,.42,.56,.61,.51,.41,.24,.18,.26,.3,.25,.14,.08,.13,.2,.14,.11,.2,.31,.38,.34,.26,.18,.14,.18,.26],
  bounce:[.78,.87,.93,.89,.75,.63,.69,.61,.4,.27,.19,.22,.15,.08,.13,.3,.46,.54,.69,.68,.54,.58,.47,.28,.36,.24,.18,.11,.15,.14,.23,.29],
  spike:[.15,.09,.12,.18,.16,.23,.11,.2,.19,.13,.26,.23,.15,.14,.1,.15,.19,.16,.15,.21,.25,.36,.29,.32,.39,.53,.49,.56,.69,.82,.73,.87],
  reclaim:[.77,.73,.88,.92,.81,.66,.71,.57,.48,.55,.35,.26,.32,.49,.52,.38,.4,.24,.22,.34,.41,.3,.25,.22,.16,.1,.05,.08,.17,.23,.2,.27],
  drained:[.5,.41,.46,.39,.24,.28,.14,.23,.36,.59,.64,.85,.72,.95,.82,.57,.6,.39,.42,.27,.31,.13,.08,.11,.21,.18,.1,.16,.19,.13,.17,.2]
}
const mint='var(--tag-green)',red='var(--tag-red)',sky='var(--tag-blue)'
const f=n=>Math.round(n*100)/100
function shortPrice(n) {
  const label=n>=1
    ?Number(n.toPrecision(7)).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:6})
    :n.toLocaleString('en-US',{maximumSignificantDigits:7})
  return '$'+(label.length>14?n.toExponential(6):label)
}
export function priceChart(v,p,pattern,outcome,size='wide') {
  const {entry,t1,t2}=v
  const floor=outcome==='gap'?p.gapPrice:p.stop
  const compact=size!=='wide'
  const [W,H,rail]=size==='small'?[360,270,236]:size==='medium'?[530,290,394]:[740,305,552]
  const end=rail-14, origin=end*.64
  const y=n=>f(27+(t2-n)/(t2-floor)*(H-55))
  const ye=y(entry),ys=y(p.stop),y1=y(t1),y2=y(t2)
  const palette=[['Target 2',t2,mint],['Target 1',t1,mint],['Entry',entry,sky],['Stop',p.stop,red]]
  if(outcome==='gap') palette.push(['Gap',floor,'var(--tag-yellow)'])
  const labels=palette.map(([label,n,color])=>({label,price:shortPrice(n),color,y:y(n),line:y(n)}))
  const gap=compact?43:35
  for(let i=1;i<labels.length;i++) labels[i].y=Math.max(labels[i-1].y+gap,labels[i].y)
  labels.at(-1).y=Math.min(labels.at(-1).y,H-25)
  for(let i=labels.length-2;i>=0;i--) labels[i].y=Math.min(labels[i+1].y-gap,labels[i].y)
  const guides=labels.map(({price,line,label,color,y:axis})=>`
    <path d="M0 ${line}H${end}" stroke="${color}" stroke-opacity=".62" stroke-dasharray="4 4"/>
    <path d="M${end} ${line}L${rail} ${axis}" stroke="${color}" opacity=".6"/>
    <g fill="${color}" transform="translate(${rail} ${axis})">
      <path d="M0 -10V10" stroke="${color}" stroke-width="1.5"/>
      <text x="8" y="${compact?-4:4}" font-weight="580" font-size="${compact?15:13}">${label}</text>
      <text class="pl-price" x="${compact?8:W-rail-3}" y="${compact?13:4}" font-weight="550" font-size="${price.length<=13?14:12.5}" text-anchor="${compact?'start':'end'}">${price}</text>
    </g>`).join('')
  const line=paths[pattern]
  const base=p.stop, range=t2-base
  const e=(entry-base)/range
  const pivot=line.at(-1)
  const series=line.map(a=>a<=pivot ? e*(a/pivot) : e+(1-e)*(a-pivot)/(1-pivot))
  const interval=(origin-10)/(series.length-1)
  const swingIndex={retest:29,bounce:27,spike:18,reclaim:26,drained:26}[pattern]
  const low=v.manual?0:(v.low-base)/range
  if(!v.manual) {
    // Make the marked retest wick coincide with the actual stop reference.
    for(let j=swingIndex-1;j<series.length;j++) {
      if(series[j]<e) series[j]=low+(e-low)*(.06+.94*series[j]/e)
    }
    series[swingIndex]=low+.1*(e-low)
    series[swingIndex+1]=Math.max(series[swingIndex+1],low+.22*(e-low))
  }
  const sx=f(10+swingIndex*interval),sy=y(v.low)
  const marker=v.manual?'':`<g fill="var(--tag-yellow)">
    <path d="M${sx} ${sy}l-11 14h-10" fill="none" stroke="var(--tag-yellow)" stroke-width="1.1"/>
    <circle cx="${sx}" cy="${sy}" r="3" stroke="var(--plot)"/>
    <text x="${sx-24}" y="${sy+18}" text-anchor="end" font-size="${compact?12.5:11.6}" font-weight="580" stroke="var(--plot)" stroke-width="3.5" paint-order="stroke">Swing low</text>
  </g>`
  let close=series[0]*.97
  const bars=series.map((val,i)=>{
    const open=close
    close=val
    const wick=(i*13%5)*.005+.009
    const upper=Math.min(1,Math.max(open,val)+wick)
    const lower=i===swingIndex&&!v.manual?low:Math.max(i>swingIndex?low:0,Math.min(open,val)-wick*.77)
    const x=f(10+i*interval)
    const shade=open<=val?mint:red
    const cy=a=>y(base+a*range)
    return `<g style="--n:${i}" class="plan-candle"><path d="M${x} ${cy(upper)}V${cy(lower)}" stroke="${shade}" stroke-width="1.3"/>
      <rect x="${f(x-interval*.31)}" y="${cy(Math.max(open,val))}" height="${Math.max(1.4,f(Math.abs(cy(open)-cy(val))))}" width="${f(interval*.62)}" rx=".85" fill="${shade}"/></g>`
  }).join('')
  const scenarios={
    stop:[ye,(ye+ys)/2,ye,ys],
    partial:[ye,(ye+y1)/2,ye*.66+y1*.34,y1,(y1+ye)/2,ye,ys],
    both:[ye,ye*.6+y1*.4,ye*.8+y1*.2,y1,ye*.3+y1*.7,(y1+y2)/2,y2],
    gap:[ye,(ye+ys)/2,ye*.7+ys*.3,y(floor)]
  }
  const points=scenarios[outcome]
  let future=''
  if(points){
    const coords=points.map((a,i)=>[f(origin+(end-origin)*i/(points.length-1)),f(a)])
    const color=outcome==='both'?mint:red
    future=`<path class="plan-trace" d="M${coords.map(c=>c.join(' ')).join('L')}" pathLength="1" fill="none" stroke-linejoin="round" stroke-width="2.6" stroke="${color}"/>
      <circle class="plan-point" cx="${end}" cy="${points.at(-1)}" r="4.2" fill="${color}" stroke="var(--plot)" stroke-width="1.5"/>`
    if(['partial','both'].includes(outcome)) future+=`<circle cx="${coords[3][0]}" cy="${y1}" r="3.7" fill="${mint}" stroke="var(--plot)" stroke-width="1.3"/>`
  } else if(outcome==='blocked') {
    future=`<path d="M${origin+8} ${ye}H${end}" stroke="${red}" stroke-width="2" stroke-dasharray="3 5"/>
      <text x="${(origin+end)/2}" y="${ye>H/2?ye-12:ye+19}" fill="${red}" font-size="12" text-anchor="middle" font-weight="650">No fill</text>`
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Illustrative price chart. ${labels.map(({label,price})=>label+' '+price).join(', ')}">
    <rect x="${origin}" y="${y2}" width="${end-origin}" height="${ye-y2}" fill="${mint}" fill-opacity=".085"/>
    <rect x="${origin}" y="${ye}" width="${end-origin}" height="${ys-ye}" fill="${red}" fill-opacity=".115"/>
    <path d="M${origin} ${y2}V${ys}" stroke="var(--sub)" opacity=".55" stroke-dasharray="3 5"/>
    ${guides}${bars}${marker}${future}
    <circle cx="${origin}" cy="${ye}" r="9" opacity=".18" fill="${sky}"/>
    <circle cx="${origin}" cy="${ye}" r="4" fill="${sky}" stroke="var(--plot)" stroke-width="1.5"/>
  </svg>`
}
