// All figures are hypothetical. Each model returns its own illustration,
// interpretation and table from the same small set of inputs.
const sources = {
  book: ['Coinbase · Reading a depth chart', 'https://help.coinbase.com/en/pro/trading-and-funding/orders/overview-of-the-trade-view'],
  pool: ['Uniswap · How pools work', 'https://developers.uniswap.org/docs/get-started/concepts/how-uniswap-works'],
  impact: ['Uniswap · Price impact and slippage', 'https://support.uniswap.org/hc/en-us/articles/8643794102669-Price-Impact-vs-Price-Slippage'],
  ranges: ['Uniswap · Concentrated liquidity', 'https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity'],
  loss: ['Uniswap · Impermanent loss', 'https://support.uniswap.org/hc/en-us/articles/20904453751693-What-is-Impermanent-Loss'],
  risks: ['Uniswap · Liquidity provider risks', 'https://support.uniswap.org/hc/en-us/articles/37113550065549-What-are-the-risks-when-providing-liquidity'],
  honeypot: ['Uniswap · Unsellable tokens', 'https://support.uniswap.org/hc/en-us/articles/17523088290573-Unsellable-token-scams'],
  tax: ['Uniswap · Token fees', 'https://support.uniswap.org/hc/en-us/articles/19503913435405-How-to-find-a-token-s-fee'],
  glossary: ['Kraken · Derivatives glossary', 'https://support.kraken.com/articles/4975925630484-derivatives-trading-glossary'],
  pnl: ['Kraken · Perpetual futures P&L', 'https://www.kraken.com/learn/perpetual-futures-pnl-calculation'],
  oi: ['CME Group · Open interest', 'https://www.cmegroup.com/education/lessons/open-interest'],
  squeeze: ['Kraken · Long squeezes', 'https://www.kraken.com/learn/what-makes-bitcoins-price-go-down'],
  mint: ['Solana · Mint and freeze authorities', 'https://solana.com/developers/docs/tokens/basics/create-mint'],
  freeze: ['Solana · Account freezes', 'https://solana.com/developers/docs/tokens/basics/freeze-account'],
  social: ['Investor.gov · Social media and investment fraud', 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/social-media-and-investment-fraud-investor-alert'],
  wash: ['Chainalysis · Suspected market manipulation', 'https://www.chainalysis.com/blog/crypto-market-manipulation-wash-trading-pump-and-dump-2025/'],
  gas: ['Ethereum · Gas fees', 'https://ethereum.org/gas/'],
  approval: ['Ethereum · Token approvals', 'https://ethereum.org/guides/how-to-revoke-token-access/'],
  roles: ['OpenZeppelin · Access control', 'https://docs.openzeppelin.com/contracts/5.x/access-control'],
  flow: ['Glassnode · Exchange flows', 'https://docs.glassnode.com/basic-api/endpoints/transactions'],
  active: ['Glassnode · Active addresses', 'https://docs.glassnode.com/basic-api/endpoints/addresses'],
  ownership: ['Glassnode · Supply distribution', 'https://docs.glassnode.com/basic-api/endpoints/distribution'],
  mvrv: ['Glassnode · Realized price and MVRV', 'https://studio.glassnode.com/charts/realizedprice-mvrv'],
  cap: ['CoinGecko · Market capitalization', 'https://www.coingecko.com/learn/what-is-market-cap-in-crypto'],
  fdv: ['CoinGecko · Fully diluted valuation', 'https://www.coingecko.com/learn/what-is-fully-diluted-valuation-fdv-in-crypto'],
  supply: ['Binance Academy · Tokenomics', 'https://academy.binance.com/en/articles/what-is-tokenomics-and-why-does-it-matter'],
  vest: ['Binance Academy · Vesting schedules', 'https://academy.binance.com/en/articles/what-is-a-vesting-schedule'],
  peg: ['Coinbase · Stablecoin depegging', 'https://www.coinbase.com/learn/crypto-basics/why-do-stablecoins-depeg'],
  ratio: ['CoinMarketCap · Liquidity relative to market cap', 'https://coinmarketcap.com/academy/article/on-chain-liquidity-to-market-cap-ratio-now-live-on-coinmarketcap-why-it-matters']
}

export const sheets = []
const renderers = new Map()
function topic(name, cryptoOnly = false) {
  return (id, title, reference, kind, summary, read, check, trap, generate) => {
    const [sourceName, source] = sources[reference]
    const markets = cryptoOnly || kind.endsWith('C') ? ['Crypto'] : ['Crypto', 'Meme Coins']
    const bias = kind.startsWith('R') ? 'Risk' : 'Metric'
    sheets.push({ id, title, topic: name, markets, bias, summary, read, check, trap, sourceName, source })
    renderers.set(id, generate)
  }
}

const L = topic('Liquidity'), T = topic('Tokenomics'), O = topic('On-chain'), D = topic('Derivatives', true)
const seq = (n, fn) => Array.from({length:n}, (_, j) => fn(j))
const sum = values => values.reduce((x,y) => x+y, 0)
const last = values => values.at(-1)
const fmt = (n, digits = 2) => n.toLocaleString('en-US', { maximumFractionDigits: digits })
const usd = (n, digits = 2) => (n < 0 ? '−$' : '$') + fmt(Math.abs(n), digits)
const pct = (n, digits = 2) => fmt(100*n, digits) + '%'
const compact = n => fmt(n / (Math.abs(n) >= 1e6 ? 1e6 : 1e3), 3) + (Math.abs(n) >= 1e6 ? 'M' : 'K')
const ratio = n => fmt(n,3) + '×'
const sample = (label, note, svg, columns, rows) => ({label, note, svg, columns, rows})
const alphabet = 'ABCDEF'
const round = n => Math.round(100*n)/100

// Each case varies multiple parameters. A reproducible PRNG keeps irregular
// books and time series stable across sessions, sharing and offline use.
export function study(sheet, i) {
  const id = sheet.id
  let seed = [...id].reduce((s, c) => Math.imul(s, 31) + c.charCodeAt(0), i+19)
  function random() {
    seed = Math.imul(1664525, seed) + 1013904223 | 0
    return (seed >>> 0) / 4294967296
  }
  const result = renderers.get(id)(i, i % 4, Math.floor(i/4), random)
  const gradients = palette.filter(c => result.svg.includes('url(#'+c.slice(1)+')'))
  const key = 'cs-'+id+'-'+i+'-'
  const defs = gradients.map(c => `<linearGradient id="${key}${c.slice(1)}" x2="0%" y2="100%"><stop stop-color="${c}" stop-opacity=".38"/><stop offset="100%" stop-color="${c}" stop-opacity=".025"/></linearGradient>`).join('')
  result.svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" role="img" aria-label="${sheet.title.replaceAll('&','&amp;')} · ${result.label.replaceAll('&','&amp;')}" font-family="inherit"><defs>${defs}</defs>${result.svg.replaceAll('url(#', 'url(#'+key)}</svg>`
  return result
}

const mint = '#3ae6ae', red = '#ff657c', purple = '#a393ff', amber = '#ffbe65', blue = '#66b4ff'
const gray = '#94a7bc', white = '#e6eff9', faint = '#334052'
const palette = [mint, purple, blue, amber, red, gray]
const signColor = v => v < 0 ? red : mint
const line = (x1,y1,x2,y2,c = faint, d = '') =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="1" stroke-dasharray="${d || 'none'}"/>`
const dot = (x,y,c,r=3.5) => `<circle cx="${x}" cy="${y}" r="${r+4}" fill="${c}" fill-opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#121820" stroke-width="1.25"/>`
const rect = (x,y,w,h,c,r=3,a=1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" fill-opacity="${a}"/>`
const txt = (x,y,t,c=gray,anchor='middle',size=11,weight=550) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${c}">${String(t).replaceAll('&','&amp;')}</text>`
const path = (d,c,fill='none',w=2.1) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`
const fill = (d,c) => path(d,'none','url('+c+')')
const points = (values, x, y, step=false) => values.map((v,j) => !j ? `M${x(j)} ${y(v)}` : step ? `H${x(j)}V${y(v)}` : `L${x(j)} ${y(v)}`).join('')

// Line and area diagrams use a single scale, including any reference level.
function curves(values, key, {color=mint, compare, key2, color2=purple, base, step=false, highlight, format=fmt}={}) {
  const combined = values.concat(compare || [], base ?? [])
  const lo = Math.min(...combined), hi = Math.max(...combined)
  const x = j => round(17 + 286*j/(values.length-1))
  const y = v => hi === lo ? 82 : round(127 - 87*(v-lo)/(hi-lo))
  const d = points(values,x,y,step)
  let svg = txt(16,19,key,color,'start') + txt(304,19,key2 || format(last(values)),key2 ? color2 : white,'end')
  if (highlight) svg += rect(x(highlight[0]),32,x(highlight[1])-x(highlight[0]),106,mint,4,.1)
  if (!compare) svg += fill(d+'V139H17Z',color)
  if (base != null) svg += line(14,y(base),306,y(base),gray,'4 4')
  if (compare) svg += path(points(compare,x,y,step),color2) + dot(303,y(last(compare)),color2)
  svg += path(d,color) + dot(303,y(last(values)),color)
  if (values.length < 10) svg += values.slice(0,-1).map((v,j) => dot(x(j),y(v),color,2.7)).join('')
  return svg
}

function bars(data, labels, title, {color=blue, other, key2, color2=purple, format=fmt, signed=false}={}) {
  const width = 288/data.length
  const w = Math.min(28, width * (other ? .34 : .65))
  const all = data.concat(other || [], 0)
  const hi = Math.max(...all), lo = Math.min(...all)
  const y = v => round(126 - 94*(v-lo)/((hi-lo)||1))
  let svg = line(14,y(0),306,y(0)) + txt(16,18,title,other ? color : gray,'start')
  if (other) svg += txt(304,18,key2,color2,'end')
  else svg += txt(304,18,format(last(data)),signed ? signColor(last(data)) : color,'end')
  data.forEach((v,j)=>{
    const center = 16 + width*(j+.5)
    const bar = (x,n,c) => rect(x,Math.min(y(n),y(0)),w,Math.abs(y(n)-y(0)),c,Math.min(3,w/5),.88)
    svg += bar(center-(other ? w+1.5 : w/2),v,signed ? signColor(v) : color)
    if(other) svg += bar(center+1.5,other[j],color2)
    if(labels[j]) svg += txt(center,144,labels[j],gray,'middle',10)
  })
  return svg
}

function ring(values, labels, center, caption, colors=palette) {
  const total = sum(values)
  let offset = 0, svg = ''
  values.forEach((v,j)=>{
    const share = v/total*100
    const y = 84 + (j-(values.length-1)/2)*24
    svg += `<circle cx="81" cy="80" r="54" fill="none" stroke="${colors[j]}" stroke-width="15" pathLength="100" stroke-dasharray="${Math.max(0,share-.8)} 100" stroke-dashoffset="${-offset}" transform="rotate(-90 81 80)"/>`
    svg += rect(162,y-8,8,8,colors[j],2) + txt(178,y,labels[j],white,'start',11) + txt(304,y,pct(v/total,1),colors[j],'end')
    offset += share
  })
  return svg+txt(81,81,center,white,'middle',20,700)+txt(81,98,caption,gray,'middle',10)
}

function tracks(labels, data, format, colors=palette, cap=Math.max(...data)) {
  const dy = 132/data.length
  const left = 98, width = 143
  return data.map((v,j)=>{
    const y = 14 + dy*(j+.5)
    return txt(16,y+4,labels[j],white,'start') + rect(left,y-5,width,10,faint,4,.6)
      + rect(left,y-5,Math.max(0,width*v/(cap||1)),10,colors[j],4) + txt(305,y+4,format(v),colors[j],'end')
  }).join('')
}

// LIQUIDITY

L('liquidity-depth','Liquidity Depth','book','M',
  'A depth chart adds up resting bids below the midpoint and asks above it.',
  'Start at the center gap. Each step farther out adds quantity at a worse execution price. The vertical jump measures the extra units available at that level.',
  'Compare both sides at equal distances from the midpoint, then repeat across venues. For a sale, inspect bids within your price limit.',
  'A large wall can be canceled. The displayed book is a snapshot and a market order can fill beyond the visible range.',
  (i,a,b,r) => {
    const tick = [.01,.02,.05,.1][b]
    const wall = [8,4,14,10][a]
    const book = [mint,red].map((c,s)=>{
      let total = 0
      return seq(24,j => total += Math.round((2 + r()*13 + (j === (s ? 20-wall : wall) ? 55 : 0) + (j === 17-s*4 ? 30 : 0)) * (1+b/2) * (s ? [1, .52, 1.6, .85][a] : 1)))
    })
    const peak = Math.max(...book.flat())
    let svg = line(160,18,160,138,gray,'3 4') + line(13,136,307,136)
    book.forEach((values,s)=>{
      const x = j => round(160 + (s ? 1 : -1)*(4+j*5.94))
      const y = v => round(136-115*v/peak)
      const d = points([0,...values],x,y,true)
      const c = s ? red : mint
      svg += fill(d+`V136Z`,c) + path(d,c,'none',1.9) + dot(x(24),y(last(values)),c,3)
      svg += txt(s ? 269 : 51,151,s?'Asks':'Bids',c)
    })
    svg += txt(160,151,'$10.00',white)
    const rows = [1,4,8,12,18,24].map(n=>[usd(tick*n),book[0][n-1],book[1][n-1]])
    const [_,bid,ask] = rows[2]
    return sample(`±${usd(tick*8)} depth · ${bid}/${ask}`,
      `Within ${usd(tick*8)} of $10, buyers show ${bid} tokens and sellers show ${ask}. A sale of ${bid+10} tokens would need more bids beyond the band if this book held still.`,svg,['From mid','Bid units','Ask units'],rows)
  })

L('crypto-spread','Spread Widening','glossary','M',
  'A token’s midpoint can hold steady while the quotes on either side move apart. A wider spread raises the cost of crossing the book.',
  'Look for the red ask moving up as the mint bid moves down. Divide the gap by the midpoint to compare observations in basis points. A basis point is 0.01 percentage point.',
  'Check quantity at the best prices. A narrow spread on a tiny order can coexist with a thin book.',
  'Two quotes from different timestamps can exaggerate the spread or make it appear negative.',
  (i,a,b,r) => {
    const mid = [2,10,50,100][a]
    const widths = seq(6,j=>Math.round((2+r()*10)*(b+1)*(j===b+1?2:1)))
    const prices = sign => widths.map(v=>mid*(1+sign*v/10000))
    const bid=prices(-1),ask=prices(1)
    return sample(`${last(widths)*2} bps at ${usd(mid)}`,
      `At a fixed ${usd(mid)} midpoint, the spread ranges from ${2*Math.min(...widths)} to ${2*Math.max(...widths)} basis points. Crossing both sides at the final snapshot would cost ${usd(last(ask)-last(bid),4)} per unit before fees, if the quotes held.`,
      curves(ask,'Best ask',{compare:bid,key2:'Best bid',color:red,color2:mint}),
      ['Snapshot','Bid','Ask','Spread'],widths.map((v,j)=>[j+1,usd(bid[j],4),usd(ask[j],4),v*2+' bps']))
  })

L('walking-the-book','Walking the Book','book','R',
  'An order larger than the best quote reaches successively worse price levels.',
  'Multiply each fill by its price. Divide total cost by filled quantity to find the volume-weighted execution price.',
  'Read cumulative depth in the same units as the order. Distinguish a partial fill at the final level from taking every unit there.',
  'A last-trade price says little about what a new order of a different size can fill at.',
  (i,a,b,r)=>{
    const q=seq(6,j=>Math.round((10+60*r())*(b+1)*(j===a+1?1.6:1)))
    const p=q.map((_,j)=>10+j*(1+a)*.02)
    const n=sum(q.slice(0,b+2))+Math.ceil(q[b+2]/2)
    let left=n
    const taken=q.map(v=>{const units=Math.min(v,left);left-=units;return units})
    const cost=sum(taken.map((v,j)=>v*p[j]))
    return sample(`Buy order · ${n} units`,
      `The first ask shows ${q[0]} at $10. A ${n}-unit buy reaches ${usd(p[b+2])} and averages ${usd(cost/n,4)} before fees, assuming a static book.`,
      bars(q,p.map(v=>usd(v)),'Ask size',{color:red,other:taken,key2:'Filled units',color2:mint}),
      ['Price','Offered','Filled','Cost'],q.map((v,j)=>[usd(p[j]),v,taken[j],usd(taken[j]*p[j])]))
  })

L('constant-product','Constant Product Pools','pool','M',
  'In a simple automated market maker, the two token reserves move along a curve defined by x × y = k.',
  'Read token reserve x horizontally and cash reserve y vertically. Selling tokens into this idealized pool increases x and reduces y.',
  'Compare the reserve ratio y/x before and after a swap. The average execution price lies between those two marginal prices.',
  'The model excludes fees, liquidity changes and concentrated ranges. The same reserve formula cannot describe every pool.',
  (i,a,b)=>{
    const x=10000*(b+1), y=5000*(a+1)
    const input = x*(.1+i*.05)
    const amounts = seq(41,j=>x+input*j/20)
    const cash = amounts.map(v=>x*y/v)
    return sample(`${fmt(input)} tokens in · ${usd(y)} pool side`,
      `At the middle point, ${fmt(input)} tokens have entered and ${usd(y-cash[20])} has left. The marginal price falls from ${usd(y/x,4)} to ${usd(cash[20]/amounts[20],4)}.`,
      curves(cash,'Cash reserve ↓',{color:blue,key2:'Token reserve →',color2:gray}),
      ['Tokens in pool','Cash left','Cash out','Next unit'],[0,10,20,30,40].map(j=>[fmt(amounts[j]),usd(cash[j]),usd(y-cash[j]),usd(cash[j]/amounts[j],4)]))
  })

L('price-impact','Price Impact','impact','R',
  'A swap changes the reserves it trades against. Larger orders can get a worse average price even in a stationary market.',
  'For a sale into a fee-free constant product pool, the discount from the initial price equals tokens sold divided by the new token reserve.',
  'Compare quotes at several sizes using the same route and block. A steep difference suggests the order is large relative to available liquidity.',
  'A higher slippage tolerance does nothing to reduce impact already built into the quote.',
  (i,a,b)=>{
    const x = 100000*(a+1), p=[.05,.25,1,4][b]
    const inQty = seq(41,j=>x*(.05+i*.04)*j/40)
    const losses=inQty.map(v=>v/(x+v))
    return sample(`${pct(last(inQty)/x)} of token reserve`,
      `Selling ${fmt(last(inQty))} into a pool with ${fmt(x)} tokens gives ${pct(last(losses))} less cash per token than the starting ${usd(p)} price. Fees would reduce proceeds further.`,
      curves(losses,'Discount as sale size grows',{color:red,format:pct}),
      ['Sold','Average price','Impact','Proceeds'],[1,5,10,20,30,40].map(j=>[fmt(inQty[j]),usd(p*(1-losses[j]),5),pct(losses[j]),usd(inQty[j]*p*(1-losses[j]))]))
  })

L('swap-slippage','Swap Slippage','impact','R',
  'Slippage measures how far actual execution moves from a quote as market conditions change.',
  'For a fixed-input swap, compare the received quantity with the quoted quantity. The example shows an explicit minimum output as a floor.',
  'Review the exact minimum in the transaction and the quote timestamp. A lower floor permits a larger shortfall.',
  'A failed swap can still cost network fees. A quote can also improve, producing more output than expected.',
  (i,a,b,r)=>{
    const quote=1000*(a+1), tolerance=[.002,.005,.01,.02][b]
    const min=quote*(1-tolerance)
    const outputs=seq(6,j=>round(quote*(1+tolerance*(j===5?[.45,-.7,-1.4,-2.1][a]:1-3*r()))))
    const final=last(outputs)
    return sample(`${fmt(quote)} quoted · ${pct(tolerance)} floor gap`,
      `The quote is ${fmt(quote)} units and the floor is ${fmt(min)}. At the last snapshot, ${fmt(final)} ${final<min?'falls below the floor, so this swap would revert':'meets the minimum, a '+pct((final-quote)/quote)+' change from the quote'}.`,
      curves(outputs,'Available output',{color:blue,base:min,key2:`Floor ${fmt(min)}`,color2:gray}),
      ['Snapshot','Output','vs. quote','Floor test'],outputs.map((v,j)=>[j+1,fmt(v),pct((v-quote)/quote),v>=min?'Pass':'Fail']))
  })

L('rug-pull-risk','Rug Pull Risk','honeypot','R',
  'A sudden loss of pool reserves can leave holders with almost no way to exit a meme coin.',
  'Distinguish a withdrawal of both assets from a price move. In a proportional removal, the quoted price can stay unchanged even as executable depth collapses.',
  'Review liquidity events, the ownership of withdrawal rights and the depth of any other pools for the exact token.',
  'A drop in the dollar value of a pool alone cannot prove fraud. Token prices fluctuate and liquidity sometimes migrates.',
  (i,a,b)=>{
    const cash=20000*(a+1), removal=[.92,.55,.8,.99][b]
    const remaining=seq(6,j=>cash*(j<=a ? 1 : 1-removal))
    const size=500*(i+1)
    const out=remaining.map(v=>size*v/(v+size))
    return sample(`${pct(removal)} removed · ${usd(size)} marked`,
      `Both reserves shrink proportionally. A sale marked at ${usd(size)} now returns ${usd(last(out))} versus ${usd(out[0])} before withdrawal in this fee-free constant product pool.`,
      curves(remaining,'Cash reserve',{color:red,step:true,format:usd,base:0}),
      ['Stage','Cash reserve','Sale proceeds','Shortfall'],remaining.map((v,j)=>[j+1,usd(v),usd(out[j]),pct(1-out[j]/size)]))
  })

L('concentrated-liquidity','Concentrated Liquidity','ranges','M',
  'Liquidity providers can restrict capital to a price band. Only active ranges support trades at the current price.',
  'The bars show relative liquidity at equal price intervals. Overlapping positions add depth inside the band.',
  'Locate the current price and inspect the next few intervals on both sides. A nearby edge can sharply change price impact.',
  'An out-of-range position can hold only one of the assets and stop earning swap fees until price returns.',
  (i,a,b,r)=>{
    const levels = seq(15,j=> Math.round((2+3*r())*(j>=a+2 && j<11+b ? 7 : 1)))
    const cursor=[3,6,9,12][b]
    const tags=levels.map((_,j)=>j%3===0?usd(90+j*2):'')
    const peak=Math.max(...levels)
    const x=16+288/levels.length*(cursor+.5)
    const chart = bars(levels,tags,'Liquidity by price',{color:purple,format:()=>`Spot ${usd(90+2*cursor)}`})
      +line(x,26,x,126,mint,'3 3')+dot(x,126-94*levels[cursor]/peak,mint)
    return sample(`Spot ${usd(90+2*cursor)} · band from ${usd(94+2*a)}`,
      `The marker is at ${levels[cursor]} liquidity units. Four dollars lower there are ${levels[cursor-2]}, and four dollars higher there are ${levels[cursor+2]}. These are relative depth readings, not cash reserves.`,
      chart,['Price','Liquidity','vs. peak'],seq(5,k=>{const j=cursor+k-2;return [usd(90+j*2),levels[j],pct(levels[j]/peak)]}))
  })

L('impermanent-loss','Impermanent Loss','loss','R',
  'A liquidity position can trail the value of simply holding the same two assets as their relative price changes.',
  'For a 50/50 constant product pool without fees, divide twice the square root of the price ratio by one plus that ratio. Subtract one to get performance versus holding.',
  'Compare both portfolios at the same final price. Add earned fees separately and account for withdrawal costs.',
  'A relative loss can coexist with a dollar gain. Concentrated positions require different math.',
  (i,a,b)=>{
    const value=2000*(b+1)
    const high=1.4+i*.3, low=1/(1.8+a*.65)
    const ratios=seq(41,j=>j<=20?low+(1-low)*j/20:1+(high-1)*(j-20)/20)
    const losses=ratios.map(v=>2*Math.sqrt(v)/(1+v)-1)
    return sample(`${ratio(high)} move · ${usd(value)} start`,
      `From left to right the relative price moves from ${ratio(low)} to ${ratio(high)} its starting level. At the right edge, the pool trails holding by ${usd(value*((1+high)/2-Math.sqrt(high)))} before fees.`,
      curves(losses,'Relative return vs. holding',{color:red,base:0,format:pct}),
      ['Price ratio','Hold','Pool','Gap'],[0,10,20,30,40].map(j=>[ratio(ratios[j]),usd(value*(1+ratios[j])/2),usd(value*Math.sqrt(ratios[j])),pct(losses[j])]))
  })

L('pool-fee-income','Liquidity Provider Fees','pool','M',
  'Trading volume generates fees, but a position earns only its share of eligible activity.',
  'Multiply eligible volume by the fee paid to providers and by the position’s fraction of active liquidity. Add the results interval by interval.',
  'Check which ranges were active and whether the protocol takes a portion. Compare income with divergence from holding and transaction costs.',
  'Annualizing one high-volume day assumes that volume, competition and active time will persist.',
  (i,a,b,r)=>{
    const fee=[.003,.001,.005,.01][a], share=(b+1)*.01
    const volume=seq(6,j=>Math.round(20+80*r())*1000)
    const earned=volume.map((v,j)=>j===a+1?0:v*fee*share)
    return sample(`${pct(fee)} LP fee · ${pct(share)} active share`,
      `The position was out of range on day ${a+2}. Across the six days, it earned ${usd(sum(earned))} in gross fees before other costs or price changes.`,
      bars(earned,seq(6,j=>'D'+(j+1)),'Gross fee income',{format:usd,color:mint}),
      ['Day','Volume','Active share','Income'],volume.map((v,j)=>[j+1,usd(v),earned[j] ? pct(share) : '0%',usd(earned[j])]))
  })

L('liquidity-lock','Liquidity Lock Coverage','risks','R',
  'A lock can restrict withdrawals from part of a pool until a specified date.',
  'In a pool with proportional shares, divide time-locked provider units by all outstanding provider units. Repeat for each release date.',
  'Verify which pool, what fraction, who can withdraw afterward and whether other liquidity can leave sooner.',
  'Even a complete lock on one pool leaves token issuance, transfer fees and concentrated ownership as separate risks.',
  (i,a,b)=>{
    const values=[25+8*a,10+3*b,5+a+2*b]
    values.push(100-sum(values))
    const tags=['1 month','3 months','6 months','Unlocked']
    const total=(i+1)*10000
    return sample(`${100-last(values)}% locked today`,
      `${last(values)}% can leave immediately. After the first month, that rises to ${last(values)+values[0]}% if all provider units stay outstanding and no one renews a lock.`,
      ring(values,tags,(100-last(values))+'%','locked',[mint,blue,purple,red]),
      ['Release','LP units','Share'],values.map((v,j)=>[tags[j],fmt(total*v/100),v+'%']))
  })

L('exit-liquidity','Exit Liquidity','ratio','R',
  'A token’s circulating market value can be much larger than the cash available in its main pool.',
  'Compare the marked value of a holding with the pool’s cash side. In a fee-free constant product sale, proceeds equal marked value times cash divided by their sum.',
  'Check the quote asset and whether liquidity is active. A pool’s total dollar value usually includes both assets.',
  'Market cap is a valuation at the marginal price. It does not represent funds committed to buying everyone out.',
  (i,a,b)=>{
    const cap=1000000*(a+1), cash=5000*(b+1)+i*400
    const sizes=[.001,.0025,.005,.01,.02,.05].map(v=>v*cap)
    const proceeds=sizes.map(v=>v*cash/(cash+v))
    return sample(`${usd(cap/1e6)}M cap · $${compact(cash)} cash`,
      `A sale of 5% of circulating supply is marked at ${usd(last(sizes))}. With ${usd(cash)} on the cash side, this single pool returns only ${usd(last(proceeds))} before fees.`,
      bars(sizes,['0.1%','0.25%','0.5%','1%','2%','5%'],'Marked value',{other:proceeds,key2:'Pool proceeds',color2:mint}),
      ['Supply sold','Marked','Received','Discount'],sizes.map((v,j)=>[pct(v/cap),usd(v),usd(proceeds[j]),pct(1-proceeds[j]/v)]))
  })


// TOKENOMICS

T('holder-concentration','Holder Concentration','ownership','R',
  'A handful of large addresses can control a disproportionate share of a token’s supply.',
  'Rank balances at one block and divide by the supply at that block. Add the first ten balances to calculate their combined share.',
  'Identify exchange wallets, pools, bridges and vesting contracts before assigning ownership. Recalculate after excluding known infrastructure from both the balances and the supply.',
  'One custodian can represent many people, while a single owner can split tokens across many addresses.',
  (i,a,b)=>{
    const top=[24+5*a,14+3*b,8+a+b]
    const values=[...top,100-sum(top)]
    const groups=['Largest','Ranks 2–4','Ranks 5–10','Rest']
    return sample(`Top ten ${sum(top)}% · largest ${top[0]}%`,
      `Ten addresses hold ${sum(top)}% of 10 million tokens. If the largest is a verified pool, the next nine alone hold ${pct((top[1]+top[2])/(100-top[0]))} of the supply outside it.`,
      ring(values,groups,sum(top)+'%','top ten',[mint,purple,blue,'#42536b']),
      ['Addresses','Balance','Share'],values.map((v,j)=>[groups[j],fmt(v*100000),v+'%']))
  })

T('token-allocation','Token Allocation','supply','M',
  'An allocation plan shows how the initial or planned supply is split among groups.',
  'Separate the team, early investors, treasury, incentives and public distribution. Track how much each group can actually transfer today.',
  'Compare published allocations with vesting terms and wallet balances. Find out who controls treasury movements and how votes are counted.',
  'Community allocation can include future incentives held by a small committee. The label alone tells little about current control.',
  (i,a,b)=>{
    const shares=[12+4*a,10+3*b,15+a,18+2*b]
    shares.push(100-sum(shares))
    const names=['Team','Investors','Treasury','Incentives','Public']
    const liquid=[.25*a,.25*b,.1,.2,1].map((v,j)=>v*shares[j])
    const insiders=shares[0]+shares[1]
    return sample(`${insiders}% insider allocation`,
      `Team and investors have ${insiders}% of the planned 100 million units. Their unlocked balance is ${fmt(liquid[0]+liquid[1])} million of the ${fmt(sum(liquid))} million unlocked overall.`,
      ring(shares,names,insiders+'%','insiders',[red,amber,blue,purple,mint]),
      ['Group','Allocation','Unlocked'],shares.map((v,j)=>[names[j],v+'M',fmt(liquid[j])+'M']))
  })

T('market-cap','Market Capitalization','cap','M',
  'Circulating market cap equals the quoted price of one token times the circulating token count.',
  'Separate movements in price from changes in circulating supply. An unlock can lift market cap at an unchanged quote.',
  'Use a reliable composite price and the same timestamp for both inputs. Verify large supply changes against the project’s schedule.',
  'A thin pool can set the last price with very little cash. Market cap is a poor measure of exit capacity.',
  (i,a,b,r)=>{
    const supply=seq(6,j=>100+25*a+(j>b+1 ? 5*(i+1) : 0))
    const price=seq(6,j=>round(1+(r()-.5)*.25+j*(a-1.5)*.04))
    const caps=supply.map((v,j)=>v*price[j])
    return sample(`${last(supply)}M float · ${usd(last(price))} quote`,
      `Price changed ${pct(last(price)/price[0]-1)}, while float grew ${pct(last(supply)/supply[0]-1)}. Their combined effect moved circulating value by ${pct(last(caps)/caps[0]-1)}.`,
      curves(caps,'Circulating value',{color:mint,format:v=>usd(v)+'M'}),
      ['Day','Price','Supply','Market cap'],caps.map((v,j)=>[j+1,usd(price[j]),supply[j]+'M',usd(v)+'M']))
  })

T('fully-diluted-valuation','Fully Diluted Valuation','fdv','M',
  'Fully diluted valuation (FDV) applies one price to a broader supply than the circulating float.',
  'These examples use total issued supply, including locked balances. Some providers use maximum supply instead. Compare the denominators first.',
  'Divide market cap by FDV to see the share circulating under this convention. Then check when the difference can enter circulation.',
  'FDV holds price constant. It cannot predict the value buyers will assign once additional tokens are transferable.',
  (i,a,b)=>{
    const value=200*(a+1), share=(12+4*i)/100
    const circulating=value*share, locked=value-circulating
    const data=[circulating,locked,value]
    const labels=['Market cap','Locked','FDV']
    return sample(`${pct(share)} float · ${ratio(1/share)} FDV`,
      `At $1 per token, the ${fmt(circulating)} million available units imply ${usd(circulating)}M circulating value. The same quote applied to all issued tokens implies ${usd(value)}M.`,
      tracks(labels,data,v=>usd(v)+'M',[mint,amber,purple]),
      ['Bucket','Supply','Value at $1'],data.map((v,j)=>[labels[j],fmt(v)+'M',usd(v)+'M']))
  })

T('circulating-supply','Circulating Supply','cap','M',
  'Circulating, total and maximum supply answer different questions about a token’s availability.',
  'Start with issued tokens less burns. Exclude the restricted balances specified by the data provider to estimate circulating supply.',
  'Reconcile separately the tokens that could still be minted. A fixed upper bound must be supported by the token’s issuance rules.',
  'A dormant wallet is not automatically locked. Different provider rules can change circulating supply even at the same block.',
  (i,a,b)=>{
    const values=[23+8*a,25+5*b]
    values.push(100-sum(values))
    const names=['Circulating','Restricted','Unissued']
    return sample(`${values[0]}M float · ${100-values[2]}M issued`,
      `Of a 100 million maximum, ${values[2]} million have yet to be issued. The circulating share of issued supply is ${pct(values[0]/(100-values[2]))}.`,
      ring(values,names,values[0]+'%','of cap',[mint,amber,purple]),
      ['Status','Tokens','% of maximum'],values.map((v,j)=>[names[j],v+'M',v+'%']))
  })

T('token-unlocks','Token Unlocks','vest','R',
  'An unlock lifts restrictions on existing tokens. Its scale depends on how much supply is already available.',
  'Divide the newly transferable amount by the circulating balance just before release. Compare each event with the float at that time.',
  'Identify recipients, exact dates and any additional restrictions. Look for transfers from the relevant wallets after an event.',
  'Unlocked tokens may stay put. A scheduled release does not imply a sale of the entire amount.',
  (i,a,b)=>{
    let current=50+10*b
    const releases=seq(6,j=>j===a+1 ? 10+3*i : 1+b)
    const rows=releases.map((v,j)=>{const before=current; current+=v;return [j+1,fmt(before)+'M',v+'M',pct(v/before)]})
    return sample(`${10+3*i}M release · month ${a+2}`,
      `The largest event equals ${rows[a+1][3]} of the preceding float. The table assumes every released token immediately qualifies as circulating, with no burns or new minting.`,
      bars(releases,seq(6,j=>'M'+(j+1)),'Monthly unlocks',{color:amber,format:()=>`Peak ${10+3*i}M`}),
      ['Month','Prior float','Released','vs. prior'],rows)
  })

T('vesting-cliff','Vesting Cliffs','vest','M',
  'A cliff delays access until a specified date, when a chunk of the allocation may become available at once.',
  'Trace the cumulative vested share. The vertical jump is the cliff amount. Later steps show additional amounts becoming available.',
  'Check whether the schedule accrues during the cliff, whether releases are automatic and when the final tranche becomes transferable.',
  'Two grants can have the same end date yet expose the market to very different early releases.',
  (i,a,b)=>{
    const month=(a+1)*3, cliff=.1+.15*b
    const vested=seq(25,j=>j<month ? 0 : cliff+(1-cliff)*(j-month)/(24-month))
    return sample(`Month ${month} · ${pct(cliff)} cliff`,
      `A 10 million token grant releases ${fmt(cliff*10)} million in month ${month}, then ${fmt(10*(1-cliff)/(24-month),3)} million per month until month 24.`,
      curves(vested,'Vested share over 24 months',{color:purple,step:true,format:pct}),
      ['Month','Vested','Available','Restricted'],[month-1,month,month+1,18,24].map(j=>[j,pct(vested[j]),fmt(vested[j]*10,3)+'M',fmt((1-vested[j])*10,3)+'M']))
  })

T('token-emissions','Token Emissions','supply','M',
  'Emissions add units to the existing supply and can reduce a fixed holder’s percentage ownership.',
  'Divide new issuance by opening supply for the period. Track how a fixed balance changes as a share of the total.',
  'Distinguish minting from releasing tokens that already exist. Compare any rewards received with total supply growth over the same period.',
  'A high quoted reward rate can coincide with substantial dilution, even before considering changes in price.',
  (i,a,b)=>{
    let supply=100
    const minted=seq(6,j=>j<=a ? 2+i : round((1+b)*(1-(.04+.02*b)*(j-a))))
    const supplyPath=minted.map(v=>supply+=v)
    return sample(`${fmt(sum(minted))}M issued · ${2+i}M initial pace`,
      `A wallet holding 1 million units starts with 1% of supply. After six months without rewards or burns its share is ${pct(1/supply,3)}, a relative decline of ${pct(1-100/supply)}.`,
      curves([100,...supplyPath],'Total supply',{color:purple,format:v=>fmt(v)+'M'}),
      ['Month','Minted','Supply','Wallet share'],supplyPath.map((v,j)=>[j+1,fmt(minted[j])+'M',fmt(v)+'M',pct(1/v,3)]))
  })

T('token-burns','Burns vs. Issuance','supply','M',
  'A burn removes units from spendable supply. Gross issuance can still outpace the reduction.',
  'Subtract verified burns from newly created units over the same window. Divide that net change by the starting token count.',
  'Verify how destruction is recorded and whether the burned balance previously circulated. Exclude transfers that merely move funds to another active wallet.',
  'A headline burn of a large dormant allocation may barely change what is available for trading.',
  (i,a,b,r)=>{
    const minted=seq(6,()=>Math.round((10+30*r())*(a+1)))
    const burned=seq(6,()=>Math.round((10+30*r())*(b+1)))
    const net=sum(minted)-sum(burned)
    return sample(`${sum(minted)}K minted · ${sum(burned)}K burned`,
      `With 10 million units initially, net issuance of ${fmt(net*1000)} changes total supply by ${pct(net/10000)} over the six weeks.`,
      bars(minted,seq(6,j=>'W'+(j+1)),'Minted · K',{color:blue,other:burned,key2:'Burned · K',color2:amber}),
      ['Week','Minted','Burned','Net units'],minted.map((v,j)=>[j+1,v+'K',burned[j]+'K',fmt((v-burned[j])*1000)]))
  })

T('unit-price-bias','Unit Price Bias','cap','R',
  'A coin with many decimal places can have a larger market value than one trading near a dollar.',
  'Multiply unit price by circulating supply for each token. A price target also implies a market cap at a specified supply.',
  'Compare the implied valuation at several supply levels, including scheduled issuance. Check how much trading depth supports the quote.',
  'Counting the zeroes in a meme coin’s price gives no independent evidence of upside.',
  (i,a,b)=>{
    const price=[.0001,.005,.1,1]
    const caps=[30+7*i,65+5*a,20+4*b,28+2*a]
    const names=['Token A','Token B','Token C','Token D']
    return sample(`${usd(caps[0])}M at $0.0001`,
      `Token A has the lowest quote and a ${usd(caps[0])}M market cap. At $0.01, unchanged supply would imply a ${usd(caps[0]/10)} billion valuation. That arithmetic says nothing about likelihood.`,
      tracks(names,caps,v=>usd(v)+'M'),
      ['Asset','Price','Float','Cap'],caps.map((v,j)=>[names[j],usd(price[j],5),compact(v*1e6/price[j]),usd(v)+'M']))
  })

T('liquidity-to-cap','Pool Value to Market Cap','ratio','M',
  'Compare the marked value of a token’s pools with its circulating market capitalization.',
  'Divide the dollar value of both sides of eligible pools by circulating value. Use the same networks and pricing timestamp for each observation.',
  'Inspect what sits on the other side, how much is in range and how the ratio changes after withdrawals.',
  'The ratio can rise simply because market cap fell. Even a high reading can mask poor execution near the quote.',
  (i,a,b,r)=>{
    const cap=seq(6,j=>Math.round(50+10*a+j*5*(b-1)+r()*12))
    const pools=seq(6,j=>round(1+(a+1)*r()+.25*j))
    const ratios=pools.map((v,j)=>v/cap[j])
    return sample(`${usd(last(pools))}M pooled · ${usd(last(cap))}M cap`,
      `From day one to six, total pool value changed by ${pct(last(pools)/pools[0]-1)} and market cap by ${pct(last(cap)/cap[0]-1)}. The ratio moved from ${pct(ratios[0])} to ${pct(last(ratios))}.`,
      curves(ratios,'Pool value / cap',{format:pct,color:blue}),
      ['Day','Pools','Market cap','Ratio'],pools.map((v,j)=>[j+1,usd(v)+'M',usd(cap[j])+'M',pct(ratios[j])]))
  })

T('stablecoin-depeg','Stablecoin Depegging','peg','RC',
  'A stablecoin can trade above or below its reference value, sometimes across several venues at once.',
  'Measure the gap from the target in basis points. Compare a dollar pair with other independent dollar markets to isolate which asset moved.',
  'Review redemption access, settlement delays, depth and reserve disclosures. Check whether the move was a single print or a persistent gap.',
  'A one-dollar target offers no guarantee of immediate redemption or recovery after a break.',
  (i,a,b,r)=>{
    const trough=12+a*5, gap=.005+.003*i
    const prices=seq(41,j=>1-Math.max(0,Math.min(j/trough,(40-j)/(40-trough)*(1-b*.23)+b*.23))*gap+gap*.11*(r()-.5))
    const low=prices.indexOf(Math.min(...prices))
    return sample(`${Math.round(gap*10000)} bp stress · $1 peg`,
      `The deepest discount reached ${pct(1-prices[low],3)}. At that quote, 10,000 tokens were worth ${usd(10000*prices[low])} before any fees or price impact.`,
      curves(prices,'Dollar quote',{base:1,color:red,format:v=>usd(v,5)}),
      ['Minute','Price','Gap','10K tokens'],[0,6,low,34,40].map(j=>[j,usd(prices[j],6),fmt((prices[j]-1)*10000,1)+' bp',usd(prices[j]*10000)]))
  })


// ON-CHAIN

O('mint-authority','Mint Authority','mint','R',
  'On Solana, a token’s mint authority is the account authorized to create additional units.',
  'Separate the current supply from any promised maximum. Compare a fixed balance against several hypothetical increases in supply.',
  'Verify the exact mint address, authority status and who governs that authority. A team statement alone does not establish an enforceable cap.',
  'An active authority can serve a documented issuance policy. Revocation alone cannot prevent concentrated holders from selling.',
  (i,a,b)=>{
    const balance=1+a, issued=100+20*b
    const supply=seq(5,j=>issued+j*(5+3*i))
    const share=supply.map(v=>balance/v)
    return sample(`${balance}M held · ${issued}M issued`,
      `In this stress test each round adds ${5+3*i} million units. An unchanged wallet balance falls from ${pct(share[0])} to ${pct(last(share))} of supply. The rounds are hypothetical, not a forecast of minting.`,
      bars(share,['Now','+1','+2','+3','+4'],'Wallet share',{color:amber,format:pct}),
      ['Round','Added','Supply','Share'],supply.map((v,j)=>[j,fmt(v-issued)+'M',v+'M',pct(share[j])]))
  })

O('freeze-authority','Freeze Authority','freeze','R',
  'A Solana mint can have an authority that freezes individual token accounts, preventing transfers.',
  'Read account state separately from balance. A frozen account can display a positive amount while the holder cannot move it.',
  'Check the mint’s authority and the state of each relevant token account. Identify who can thaw an account and under what terms.',
  'Today’s unfrozen status does not guarantee future access while the authority remains active.',
  (i,a,b)=>{
    const values=[30+5*a,18+2*b,12+b,25-a,10+b]
    const frozen=values.map((v,j)=>((i+1)>>j)&1)
    const accessible=sum(values.filter((_,j)=>!frozen[j]))
    const names=values.map((_,j)=>'Account '+alphabet[j])
    return sample(`${sum(frozen)} frozen · ${accessible}K movable`,
      `The five accounts show ${sum(values)}K tokens, but only ${accessible}K are unfrozen. Coral bars mark the ${pct(1-accessible/sum(values))} of this sample restricted by a freeze.`,
      tracks(names,values,v=>v+'K',frozen.map(f=>f ? red : mint)),
      ['Account','Balance','State'],values.map((v,j)=>[names[j],v+'K',frozen[j]?'Frozen':'Unfrozen']))
  })

O('transfer-fees','Buy and Sell Taxes','tax','R',
  'Some tokens deduct a fee when bought, sold or transferred. The deduction can vary by direction.',
  'Apply each fee to the units remaining after the previous step. A buy followed by a sale compounds two reductions.',
  'Review both directions, the fee recipient and whether the issuer can change the rules. Check whether a quoted amount already includes the fee.',
  'Adding the percentages overstates the cost of sequential proportional deductions. A low buy fee can coexist with a prohibitive sell fee.',
  (i,a,b)=>{
    const buy=[.02,0,.05,.1][a], sell=[.08,.2,.5,1][b]
    const amounts=[1000,1000*(1-buy),1000*(1-buy)*(1-sell)]
    const names=['Gross buy','Received','To pool']
    return sample(`${pct(buy)} buy · ${pct(sell)} sell`,
      `From 1,000 gross units, ${fmt(amounts[1])} reach the wallet and ${fmt(last(amounts))} reach the pool on sale. The token deductions alone remove ${pct(1-last(amounts)/1000)} of the starting amount.`,
      tracks(names,amounts,fmt,[blue,amber,red]),
      ['Stage','Fee','Units left'],amounts.map((v,j)=>[names[j],pct([0,buy,sell][j]),fmt(v)]))
  })

O('unsellable-tokens','Honeypot Warning Signs','honeypot','R',
  'An unsellable token can appear to trade normally on the buy side while holders struggle to exit.',
  'Look at the direction and outcome of comparable swaps. Separate failed attempts from completed sales and inspect how much actually reached sellers.',
  'Check independent token warnings, public transaction history, available liquidity and sell fees. Treat severe restrictions as unresolved risk.',
  'Some successful sales can come from exempt wallets. Failures can also reflect congestion or expired quotes, so counts alone cannot establish intent.',
  (i,a,b,r)=>{
    const buys=seq(5,()=>Math.round((a+1)*(20+25*r())))
    const attempts=seq(5,()=>Math.round(10+40*r()))
    const success=attempts.map((v,j)=>j<=a ? Math.floor(v*(.5+.45*r())) : Math.floor(v*b*.055))
    const tail=sum(success.slice(a+1)),total=sum(attempts.slice(a+1))
    return sample(`${sum(buys)} buys · ${sum(success)} sales`,
      `After hour ${a+1}, ${tail} of ${total} observed sale attempts succeeded. That asymmetry calls for a closer look at restrictions and pool conditions before relying on the displayed price.`,
      bars(buys,seq(5,j=>'H'+(j+1)),'Completed buys',{other:success,color:mint,color2:red,key2:'Completed sells'}),
      ['Hour','Buys','Sell attempts','Sold'],buys.map((v,j)=>[j+1,v,attempts[j],success[j]]))
  })

O('hype-check','Meme Coin Hype Check','social','R',
  'A burst of promotion can make a small group look like a broad market.',
  'Compare posts with distinct posting accounts, then check the number of independent-looking buyers on-chain. Scope all counts to the same window.',
  'Look for disclosures of paid promotion, repeated language and pressure to act immediately. Verify claims with independent records.',
  'Distinct accounts may share an operator. Even genuine attention cannot establish whether a token is sellable.',
  (i,a,b,r)=>{
    const authors=seq(5,j=>Math.round(20+r()*15+a*j))
    const posts=authors.map((v,j)=>v*(1+Math.max(0,j-b)*(a+2)))
    const buyers=authors.map(v=>Math.round(v*(.15+.5*r())))
    return sample(`${last(posts)} mentions · ${last(authors)} authors`,
      `The final hour averages ${fmt(last(posts)/last(authors))} posts per author and has ${last(buyers)} buying addresses. Those counts cannot link a specific account to a purchase.`,
      curves(posts,'Mentions',{color:purple,compare:authors,key2:'Distinct authors',color2:mint}),
      ['Hour','Posts','Authors','Buyer addresses'],posts.map((v,j)=>[j+1,v,authors[j],buyers[j]]))
  })

O('wash-trading','Wash Trading Clues','wash','R',
  'Repeated back-and-forth swaps can inflate reported volume without a comparable change in holdings.',
  'Compare gross purchases plus sales with net purchases for each wallet over the same period. Near-zero net change deserves context when turnover is large.',
  'Inspect timing, repeated sizes and funding relationships. Compare the flagged volume with activity elsewhere.',
  'Market making and arbitrage also create round trips. This screen cannot prove wash trading or identify common ownership.',
  (i,a,b,r)=>{
    const buys=seq(5,j=>Math.round(20+r()*50+(j===a ? 100+b*50 : 0)))
    const sells=buys.map((v,j)=>j===a ? v-b : Math.round(v*.65*r()))
    const gross=buys.map((v,j)=>v+sells[j])
    const net=buys.map((v,j)=>v-sells[j])
    return sample(`Wallet ${alphabet[a]} · ${gross[a]}K gross`,
      `Wallet ${alphabet[a]} traded ${gross[a]}K units yet added only ${net[a]}K through these swaps. Gross turnover includes both directions and is ${pct(gross[a]/sum(gross))} of the sample.`,
      bars(gross,[...'ABCDE'],'Gross · K',{other:net,key2:'Net · K',color2:mint}),
      ['Wallet','Bought','Sold','Net'],buys.map((v,j)=>[alphabet[j],v+'K',sells[j]+'K',net[j]+'K']))
  })

O('token-approvals','Token Approval Exposure','approval','R',
  'An ERC-20 allowance can remain active after a swap or after disconnecting a wallet from a site.',
  'For one spender and token, compare the remaining allowance with the current balance. The smaller value bounds the current amount covered by that permission.',
  'Review the network, token, spender and purpose through a trusted wallet interface. Reassess old permissions when balances change.',
  'Several approvals can cover the same balance. Adding those exposures together would double-count the tokens currently held.',
  (i,a,b)=>{
    const balance=300+100*a, allowances=[50+10*i,100+50*b,250+30*a,800+50*b]
    const exposed=allowances.map(v=>Math.min(v,balance))
    return sample(`${balance} held · ${last(allowances)} largest limit`,
      `Spender D has an allowance of ${last(allowances)} units. It covers all ${balance} currently held under standard token behavior. The other rows refer to that same wallet balance.`,
      bars(allowances,[...'ABCD'],'Remaining limits',{color:amber,other:exposed,key2:'Covered now',color2:red}),
      ['Spender','Allowance','Covered','% held'],allowances.map((v,j)=>[alphabet[j],v,exposed[j],pct(exposed[j]/balance)]))
  })

O('ethereum-gas','Ethereum Gas Fees','gas','MC',
  'Ethereum transaction cost depends on gas consumed and the effective price paid per gas unit.',
  'Add the base fee and effective priority fee in gwei, multiply by gas used and divide by one billion to express the result in ETH.',
  'Check the network, actual gas used and conversion price. A gas limit is an upper bound on units, while the fee cap constrains price per unit.',
  'A transaction that reverts can still consume gas. A small swap can face a large fee relative to its value.',
  (i,a,b,r)=>{
    const gas=[21000,65000,120000,185000][a], price=2000+b*500
    const base=seq(5,()=>Math.round(5+35*r()))
    const tip=1+b
    const fees=base.map(v=>(v+tip)*gas/1e9)
    return sample(`${fmt(gas)} gas · ${tip} gwei tip`,
      `At ${usd(price)} per ETH, the cost spans ${usd(Math.min(...fees)*price)} to ${usd(Math.max(...fees)*price)} as the base fee changes. The same effective tip applies in every block.`,
      bars(fees.map(v=>v*price),seq(5,j=>'B'+(j+1)),'Network fee',{color:purple,format:usd}),
      ['Block','Base fee','ETH cost','USD'],base.map((v,j)=>[j+1,v+' gwei',fmt(fees[j],7),usd(fees[j]*price)]))
  })

O('active-addresses','Active Addresses','active','M',
  'An activity count measures distinct addresses observed in a window. One address can appear on both sides of transfers.',
  'Count the union of sending and receiving addresses. Subtract the overlap once when combining the two sets.',
  'Match the chain, time period and definition of qualifying transfers. Look for repeated patterns caused by airdrops or automated activity.',
  'Daily unique counts are not additive across days. A user can control several addresses and a custodian can serve many users.',
  (i,a,b,r)=>{
    const send=seq(6,j=>Math.round(50+50*r()+j*10*a))
    const receive=seq(6,j=>Math.round(60+50*r()+j*10*b))
    const both=send.map((v,j)=>Math.round(Math.min(v,receive[j])*(.15+r()*.6)))
    const active=send.map((v,j)=>v+receive[j]-both[j])
    return sample(`${last(active)} active · ${last(both)} both ways`,
      `On day six, ${last(send)} senders and ${last(receive)} receivers overlap by ${last(both)} addresses. Deduplicating gives ${last(active)} active addresses.`,
      curves(active,'Unique active addresses',{color:mint}),
      ['Senders','Receivers','Both','Active'],send.map((v,j)=>[v,receive[j],both[j],active[j]]))
  })

O('exchange-netflow','Exchange Netflow','flow','MC',
  'Netflow subtracts withdrawals from deposits for a labeled set of exchange addresses.',
  'A positive value means more units entered that set than left during the interval. Large flows in both directions can cancel out.',
  'Compare gross flows and the exchange’s reserve trend. Recheck labels after wallet migrations or changes in coverage.',
  'Deposits can be collateral or internal transfers. A positive reading alone cannot establish a sale.',
  (i,a,b,r)=>{
    const incoming=seq(6,()=>Math.round(150+400*r()+50*a))
    const outgoing=seq(6,()=>Math.round(100+500*r()+50*b))
    const net=incoming.map((v,j)=>v-outgoing[j])
    return sample(`${fmt(sum(incoming))} in · ${fmt(sum(outgoing))} out`,
      `Over six days, net deposits total ${fmt(sum(net))} ${Math.abs(sum(net))===1?'token':'tokens'} from ${fmt(sum(incoming)+sum(outgoing))} gross units moved. This measures transfers across the labeled boundary.`,
      bars(net,seq(6,j=>'D'+(j+1)),'Daily net units',{signed:true}),
      ['Day','In','Out','Net'],net.map((v,j)=>[j+1,incoming[j],outgoing[j],v]))
  })

O('mvrv','MVRV Ratio','mvrv','MC',
  'Market value to realized value (MVRV) compares current valuation with a proxy based on when coins last moved.',
  'Divide market cap by realized cap. Using consistent supply, that is equivalent to dividing spot price by realized price.',
  'Check the asset’s accounting model and compare readings across its own history. A reading of one marks equality between the two measures.',
  'Coins move for reasons other than sale. The realized price proxy can diverge from what holders actually paid.',
  (i,a,b,r)=>{
    const realized=seq(6,j=>100+5*a+j)
    const price=seq(6,j=>Math.round(75+15*b+j*6+25*r()))
    const multiples=price.map((v,j)=>v/realized[j])
    return sample(`${usd(last(price))} spot · ${usd(last(realized))} realized`,
      `The final ratio is ${ratio(last(multiples))}. The spot price differs from the realized reference by ${pct(last(multiples)-1)}, an aggregate comparison that says little about an individual wallet.`,
      curves(multiples,'MVRV · parity at 1×',{color:blue,base:1,format:ratio}),
      ['Week','Spot','Realized','MVRV'],price.map((v,j)=>[j+1,usd(v),usd(realized[j]),ratio(multiples[j])]))
  })

O('governance-timelock','Governance Timelocks','roles','R',
  'A timelock can delay a proposed change to token rules after it has been scheduled.',
  'Read the minimum delay for each authorized action. Add that delay to its scheduling time to estimate the earliest execution window.',
  'Check whether alternative admin roles can make the same change sooner. Review who may propose, cancel and execute actions.',
  'A long advertised delay protects only operations actually routed through it. Eligibility to execute does not mean execution has occurred.',
  (i,a,b)=>{
    const delay=[24+12*a,12+6*b,48+12*b,3+2*a+b]
    const start=[0,6,12,18]
    const names=['Mint','Fees','Upgrade','Pause']
    return sample(`${delay[0]}h mint · ${delay[1]}h fee delay`,
      `Minting first becomes eligible at hour ${delay[0]}. A fee change proposed at hour 6 can take effect at hour ${6+delay[1]}. The upgrade cannot execute before hour ${12+delay[2]}.`,
      tracks(names,delay,v=>v+'h'),
      ['Action','Scheduled','Delay','Eligible'],delay.map((v,j)=>[names[j],start[j]+'h',v+'h',(v+start[j])+'h']))
  })


// DERIVATIVES · simplified linear contracts, figures in USD unless labeled otherwise.

D('funding-rates','Perpetual Funding Rates','pnl','M',
  'Perpetual futures use periodic transfers between long and short positions to help keep contract prices near a reference market.',
  'Under the convention here, positive rates charge longs and credit shorts. Multiply each signed rate by the notional at that interval.',
  'Compare rates over equal time windows. Check payment frequency, caps and whether the displayed rate is a forecast or a settled amount.',
  'A funding payment can reverse sign. Collecting funding offers no protection against a larger adverse price move.',
  (i,a,b,r)=>{
    const value=5000*(i+1)
    const rates=seq(24,j=>Math.round(8*Math.sin(j*.35+a)+r()*8-4+b-1)/100000)
    const blocks=seq(6,k=>sum(rates.slice(4*k,4*k+4)))
    const cost=sum(rates)*value
    return sample(`${usd(value)} long · ${pct(sum(rates),3)} total`,
      `At constant notional, this long ${cost<0?'receives':'pays'} ${usd(Math.abs(cost))} over 24 hourly settlements. Bars show individual rates and the table adds them in four-hour blocks before rounding.`,
      bars(rates,rates.map((_,j)=>j%4===3?(j+1)+'h':''),'Hourly funding',{signed:true,format:v=>pct(v,3)}),
      ['Hours','Sum of rates','Long cash flow','Short cash flow'],blocks.map((v,j)=>[`${4*j+1}–${4*j+4}`,pct(v,3),usd(-value*v,3),usd(value*v,3)]))
  })

D('futures-basis','Futures Basis','glossary','M',
  'Basis measures the difference between a futures quote and the corresponding spot price.',
  'Here a positive basis means the future trades at a premium. Subtract spot from futures, then divide by spot to express the gap as a percentage.',
  'Specify the expiration, currency and sign convention. Align both observations to the same moment and confirm each market has depth.',
  'A premium alone cannot establish a profitable trade. Trading costs, collateral and financing can outweigh it.',
  (i,a,b,r)=>{
    const spot=seq(6,j=>Math.round(500+50*a+10*r()+j*(b-1)*3))
    const future=spot.map((v,j)=>round(v*(1+(r()-.5)*.02+(a-1)*.01+j*.002*(b-2))))
    const basis=future.map((v,j)=>v/spot[j]-1)
    return sample(`${usd(last(future))} future · ${usd(last(spot))} spot`,
      `At the final observation the future differs by ${usd(last(future)-last(spot))}, or ${pct(last(basis))} of spot. The same contract is tracked throughout.`,
      curves(future,'Futures',{compare:spot,key2:'Spot',color:purple,color2:mint}),
      ['Time','Spot','Future','Basis'],basis.map((v,j)=>[j+1,usd(spot[j]),usd(future[j]),pct(v)]))
  })

D('term-structure','Futures Term Structure','glossary','M',
  'A term structure plots simultaneous quotes across expirations. Its horizontal axis measures time to maturity.',
  'An upward slope from nearer to later contracts shows contango. A downward slope shows backwardation. Some curves change direction between dates.',
  'Compare liquid maturities of the same underlying with matching settlement terms. Check actual days to expiry when comparing maturities.',
  'The curve records prices available today. It is not a sequence of forecasts for future spot prices.',
  (i,a,b,r)=>{
    const spot=100+5*i
    const quotes=seq(6,j=>round(spot*(1+j*(a-1.5)*.012 + (r()-.5)*.009*j + (b-1.5)*.025*Math.sin(j*1.2))))
    return sample(`${usd(spot)} spot · ${usd(last(quotes))} five months`,
      `The fifth-month contract differs from the first-month contract by ${usd(last(quotes)-quotes[1])}. The dashed line marks today's spot price across all maturities.`,
      curves(quotes,'Spot to 5 months',{base:spot,color:blue,format:usd}),
      ['Term','Price','vs. spot'],quotes.map((v,j)=>[j?j+' mo':'Spot',usd(v),pct(v/spot-1)]))
  })

D('open-interest','Open Interest','oi','M',
  'Open interest counts outstanding contracts, while volume counts trades over an interval.',
  'When both sides open, one contract is added. When both sides close, one disappears. An opening trader matched with a closing trader leaves the total unchanged.',
  'Keep contract units consistent. A rise in dollar-denominated exposure can come from the underlying price alone.',
  'Every outstanding contract has a long and a short. Growth by itself does not reveal which side will profit.',
  (i,a,b,r)=>{
    const start=1000+100*i
    let current=start
    const volume=seq(6,j=>Math.round(100+r()*500))
    const change=volume.map(v=>Math.round(v*(r()-.5+(a-b)*.12)))
    const oi=change.map(v=>current+=v)
    return sample(`${fmt(start)} open · ${fmt(sum(volume))} traded`,
      `The market began with ${fmt(start)} outstanding contracts. Across ${fmt(sum(volume))} contracts traded, open interest changed by ${fmt(sum(change))}, ending at ${fmt(current)}.`,
      curves([start,...oi],'Open contracts',{color:purple}),
      ['Hour','Volume','Change','Open interest'],oi.map((v,j)=>[j+1,volume[j],change[j],fmt(v)]))
  })

D('mark-price','Mark vs. Last Price','glossary','R',
  'The latest trade can differ from the mark used by a derivatives venue to value open positions.',
  'Compare the last execution with the venue’s mark at the same timestamp. Mark methodologies often reference an index and a smoothed premium.',
  'Verify which price governs margin, liquidation and any trigger order. Those settings can vary even on one platform.',
  'A brief wick in the last trade can show a price the mark never reached. A displayed mark is also no promise of a fill.',
  (i,a,b,r)=>{
    const mark=seq(6,j=>round(100+(r()-.5)*1.2+j*.35))
    const trade=mark.map((v,j)=>round(v+(j===a+1 ? [5,-6,9,-10][b] : (r()-.5)*1.5)))
    const j=a+1
    return sample(`Print ${j+1} · ${usd(trade[j])} last`,
      `At observation ${j+1} the last trade is ${usd(trade[j])} but the mark is ${usd(mark[j])}. A 10-unit long marked to the latter would show ${usd((mark[j]-trade[j])*10)} difference versus last-trade valuation.`,
      curves(trade,'Last trade',{compare:mark,key2:'Mark price',color:amber,color2:mint}),
      ['Time','Trade','Mark','Trade − mark'],trade.map((v,k)=>[k+1,usd(v),usd(mark[k]),usd(v-mark[k])]))
  })

D('margin-return','Return on Margin','pnl','R',
  'For a fixed linear contract position, leverage changes the margin posted and therefore the percentage return on that margin.',
  'Calculate gross dollar profit or loss from the price move and position size. Divide by the initial margin for each leverage level.',
  'Track the loss side as carefully as the gain side. Check maintenance requirements, fee deductions and any margin reserved for other positions.',
  'This simplified comparison assumes the position remains open. A venue can liquidate before initial margin is exhausted.',
  (i,a,b)=>{
    const notional=2000*(i+1), change=[-.02,.015,-.035,.03][a]
    const levels=[1,2,3,4+b,8+2*b+a]
    const returns=levels.map(v=>v*change)
    return sample(`${usd(notional)} long · ${pct(change)} move`,
      `Each position has the same gross result of ${usd(notional*change)}. At ${ratio(last(levels))} leverage, that is ${pct(last(returns))} of the initial margin before fees and funding.`,
      bars(returns,levels.map(v=>ratio(v)),'Return on initial margin',{signed:true,format:pct}),
      ['Leverage','Margin','Gross P&L','Return'],levels.map((v,j)=>[ratio(v),usd(notional/v),usd(notional*change),pct(returns[j])]))
  })

D('collateral-haircuts','Collateral Haircuts','glossary','R',
  'An exchange may count only part of a deposited asset’s market value toward margin.',
  'Multiply each asset’s market value by one minus its haircut. Add the recognized values, subject to any venue-specific caps.',
  'Check concentration limits, asset eligibility and whether collateral tends to fall at the same time as the position.',
  'A discount is a valuation adjustment. It does not prevent the collateral itself from losing value.',
  (i,a,b)=>{
    const gross=[1000+100*a,1400+100*b,900+30*i,750]
    const rates=[0,.05+.03*a,.15+.04*b,.25+.02*i]
    const net=gross.map((v,j)=>v*(1-rates[j]))
    return sample(`${usd(sum(gross))} assets · ${pct(last(rates))} D cut`,
      `The venue recognizes ${usd(sum(net))} of the posted ${usd(sum(gross))}. Across these hypothetical assets, the weighted reduction is ${pct(1-sum(net)/sum(gross))}.`,
      bars(gross,[...'ABCD'],'Market value',{other:net,color:purple,key2:'Recognized',color2:mint}),
      ['Asset','Value','Haircut','Recognized'],gross.map((v,j)=>[alphabet[j],usd(v),pct(rates[j]),usd(net[j])]))
  })

D('maintenance-margin','Maintenance Margin','glossary','R',
  'Maintenance margin is the minimum equity required to keep a position open under a venue’s rules.',
  'Subtract the current requirement from marked equity. Watch both lines because a change in notional can change the requirement itself.',
  'Identify the collateral pool, current risk tier and any fees included in the test. This illustration uses a single rate and one long position.',
  'Liquidation can begin while equity is still positive. The chart is a margin stress test, not an estimate of actual execution prices.',
  (i,a,b)=>{
    const start=800+100*a, rate=.03+.005*b
    const marks=seq(6,j=>round(100-j*(1.2+.15*b)))
    const equity=marks.map(p=>start+100*(p-100))
    const required=marks.map(p=>100*p*rate)
    const breach=equity.findIndex((v,j)=>v<required[j])
    return sample(`${usd(start)} equity · ${pct(rate)} required`,
      `Each point separately stresses a 100-unit long from $100 with ${usd(start)} initial equity and ${pct(rate)} maintenance. ${breach<0?'All six marks leave positive room above maintenance.':'The first shortfall appears at '+usd(marks[breach])+'. Later points ignore forced closure.'}`,
      curves(equity,'Equity',{compare:required,key2:'Requirement',color:mint,color2:red}),
      ['Mark','Equity','Required','Buffer'],equity.map((v,j)=>[usd(marks[j]),usd(v),usd(required[j]),usd(v-required[j])]))
  })

D('cross-isolated','Cross vs. Isolated Margin','glossary','R',
  'Cross margin shares eligible collateral across positions. Isolated margin allocates a dedicated balance to one position.',
  'Compare the equity left after the same hypothetical losses under both arrangements. Here only one position has a maintenance requirement.',
  'Check whether automatic transfers are enabled and whether other open trades share the account. A loss elsewhere can shrink the cross balance.',
  'Extra collateral can postpone a shortfall while exposing more funds. Starting isolated margin need not be an absolute limit on account loss.',
  (i,a,b)=>{
    const initial=400+50*a, other=300+100*b, minimum=150
    const loss=seq(5,j=>j*(70+i*3))
    const cross=loss.map(v=>initial+other-v), isolated=loss.map(v=>initial-v)
    return sample(`${usd(initial)} isolated · ${usd(other)} additional`,
      `Against ${usd(minimum)} required, the largest stress leaves ${usd(last(isolated)-minimum)} of isolated buffer and ${usd(last(cross)-minimum)} of cross buffer. Each test starts afresh before liquidation.`,
      curves(cross,'Cross equity',{base:minimum,compare:isolated,key2:'Isolated equity',color:blue,color2:amber}),
      ['Loss','Isolated','Cross','Required'],loss.map((v,j)=>[usd(v),usd(isolated[j]),usd(cross[j]),usd(minimum)]))
  })

D('linear-futures','Linear Futures P&L','pnl','M',
  'A linear contract’s gross profit or loss changes by a fixed dollar amount per unit of price movement.',
  'For a long, multiply exit minus entry by the underlying quantity. Reverse the sign for an equal short. Convert contracts to underlying units first.',
  'Check the multiplier, settlement currency and whether the displayed value is realized or marked. Inverse contracts use different arithmetic.',
  'Equal and opposite gross results can both become negative after trading costs when the price barely moves.',
  (i,a,b)=>{
    const size=i+1, entry=100+25*b
    const exits=[-5-a,-2,0,2,4+b].map(v=>entry+v)
    const longs=exits.map(v=>size*(v-entry))
    return sample(`${size} ${size===1?'unit':'units'} · ${usd(entry)} entry`,
      `A $1 move changes gross P&L by ${usd(size)}. At ${usd(last(exits))}, a long gains ${usd(last(longs))} and the matching short loses the same amount before costs.`,
      bars(longs,exits.map(v=>usd(v)),'Long result',{other:longs.map(v=>-v),key2:'Short result',color:mint,color2:red}),
      ['Exit','Long P&L','Short P&L'],longs.map((v,j)=>[usd(exits[j]),usd(v),usd(-v)]))
  })

D('perpetual-costs','Perpetual Trading Costs','pnl','R',
  'Gross profit must cover both trade fees and any net funding paid during the holding period.',
  'Charge the opening fee on entry notional and the closing fee on exit notional. Subtract both fees and net funding paid from gross profit.',
  'Check actual execution fees and each funding settlement. Funding received reduces total costs.',
  'A small winning price move can still produce a net loss. The table excludes taxes and assumes the quoted fills are achieved.',
  (i,a,b)=>{
    const entry=10000, rate=.0003+.0002*a, funding=[7,-5,12,18][b]
    const gross=seq(5,j=>5+j*(6+a))
    const fees=gross.map(v=>rate*(2*entry+v))
    const net=gross.map((v,j)=>v-fees[j]-funding)
    return sample(`${pct(rate)} per side · ${usd(funding)} funding cost`,
      `For a $10,000 long, a gross gain of ${usd(last(gross))} becomes ${usd(last(net),4)} after ${usd(last(fees),4)} in fees and ${usd(Math.abs(funding))} in funding ${funding<0?'received':'paid'}.`,
      bars(gross,gross.map(v=>usd(v)),'Gross P&L',{other:net,key2:'Net P&L',color:blue,color2:mint}),
      ['Gross','Trading fees','Funding cost','Net'],gross.map((v,j)=>[usd(v),usd(fees[j],4),usd(funding),usd(net[j],4)]))
  })

D('liquidation-cascade','Liquidation Cascades','squeeze','R',
  'Forced closures of leveraged longs can contribute to further selling when bids are scarce.',
  'Compare reported forced sale size with contemporaneous bid depth in a fixed band. Here each minute is an independent order-book snapshot.',
  'Check price, open interest and reports from several venues. A liquidation feed may cover only a subset of actual events.',
  'Orders can replenish or disappear. A high forced-sale count cannot establish how far prices will move or whether a reversal is near.',
  (i,a,b,r)=>{
    const bids=seq(6,j=>Math.round(130+50*r()-10*j+10*b))
    const forced=seq(6,j=>Math.round(15+20*r()+Math.max(0,3-Math.abs(j-a-2))*45))
    const gap=forced.map((v,j)=>v-bids[j])
    const peak=gap.indexOf(Math.max(...gap))
    return sample(`${Math.max(...forced)}K forced · ${bids[0]}K initial bids`,
      `At minute ${peak+1}, forced selling equals ${pct(forced[peak]/bids[peak])} of displayed bids within 1% below the midpoint. These snapshots cannot capture the sequence of individual fills.`,
      bars(forced,seq(6,j=>j+1+'m'),'Forced sales · K',{other:bids,key2:'Near bids · K',color:red,color2:mint}),
      ['Minute','Forced','Bid depth','Ratio'],forced.map((v,j)=>[j+1,v+'K',bids[j]+'K',pct(v/bids[j])]))
  })
