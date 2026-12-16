import * as patterns from './patterns.js'
import * as technical from './technical.js'
import * as crypto from './crypto.js'
import * as entries from './entries.js'
import * as exits from './exits.js'

export const EXAMPLES = 16
export const topics = {
  'Entries & Exits': 'plan',
  'Candlesticks': 'candles', 'Chart Patterns': 'patterns', 'Indicators': 'pulse', 'Price Action': 'chart',
  'Trading Styles': 'layers', 'Risk Management': 'shield', 'Liquidity': 'water', 'Tokenomics': 'pie',
  'On-chain': 'chain', 'Derivatives': 'bars'
}
export const markets = {
  'All Markets': 'grid', 'Day Trading': 'day', 'Crypto': 'coin', 'Meme Coins': 'meme'
}
const first = [
  'bullish-engulfing','head-and-shoulders','rsi-divergence',
  'entry-retest','exit-plan-swing-low','liquidity-depth',
  'bull-flag','moving-average-crossover','exit-plan-scale-out',
  'hammer','support-resistance','holder-concentration',
  'ascending-triangle','vwap','risk-reward',
  'bearish-engulfing','double-bottom','funding-rates',
  'candle-anatomy','price-impact','scalping',
  'morning-star','rug-pull-risk','position-sizing',
  'cup-and-handle','bollinger-bands','token-unlocks',
]
const aliases = {
  'entries & exits':'buy sell when to buy and when to sell entry point sell point profit targets stop loss trade plan',
  'entry-retest':'when to buy confirm a breakout',
  'exit-plan-swing-low':'where to put stop loss',
  'exit-plan-resistance':'take profit sell points',
  'candle-anatomy':'ohlc basics open high low close candle stick anatomy beginner',
  'vwap':'volume weighted average price',
  'rsi-divergence':'relative strength index momentum',
  'macd':'moving average convergence divergence',
  'bull-flag':'bullish flag continuation',
  'bear-flag':'bearish flag continuation',
  'moving-average-crossover':'golden cross death cross',
  'holder-concentration':'whale distribution large wallets insiders',
  'risk-reward':'reward risk ratio r multiple',
  'position-sizing':'money management account size',
  'stop-vs-stop-limit':'stop loss orders',
  'crypto-spread':'bid ask spread',
  'day trading':'stocks equities intraday',
  'meme coins':'memecoin memecoins',
  'crypto':'cryptocurrency bitcoin ethereum btc eth',
  'trading styles':'strategies strategy'
}
export function normalize(input) {
  return input.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim()
}
function searchable(strings) {
  return normalize(strings.map(v=>v+' '+(aliases[v.toLowerCase()] || '')).join(' '))
}
const datasets = [patterns,technical,crypto,entries,exits]
export const sheets = datasets.flatMap(dataset => dataset.sheets.map((s,n) => ({
  ...s,
  index:n, study:i => dataset.study(s,i),
  keywords: searchable([s.title,s.id,s.topic,s.bias,...s.markets]),
  description: searchable([s.summary,s.read,s.trap,s.check])
})))
const priority = new Map(first.map((id,i)=>[id,i]))
const rank = s => priority.get(s.id) ?? s.index + first.length
sheets.sort((a,b)=>rank(a)-rank(b))
export const byId = new Map(sheets.map(s=>[s.id,s]))
export function searchSheets(list,q) {
  const query=normalize(q)
  if (!query) return list
  const tokens=query.split(' ')
  const matches = []
  for(const s of list) {
    const exact = normalize(s.title)
    let score = exact === query ? 100 : exact.includes(query) ? 30 : s.keywords.includes(query) ? 10 : 0
    let found = true
    for(const word of tokens) {
      if (exact.includes(word)) score+=5
      else if (s.keywords.includes(word)) score+=3
      else if (!s.description.includes(word)) {found=false; break}
    }
    if (found) matches.push({s,score})
  }
  return matches.sort((a,b)=>b.score-a.score).map(x=>x.s)
}

// Inline SVG definitions have document-wide scope, including inside dialogs.
let renderId=0
export function chartMarkup(svg) {
  const prefix='figure'+renderId+++'-'
  return svg.replace(/(id=["']|url\(#)([^"')]+)/g, '$1'+prefix+'$2')
}
export function shuffled(pool) {
  const copy=pool.slice()
  for (let i=copy.length-1; i>0; i--) {
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}

const marketLeads = {
  'Day Trading': ['opening-range-breakout','vwap','scalping','opening-gap','relative-volume','market-vs-limit','momentum-trading','prior-session-range','position-sizing','stop-vs-stop-limit','pullback-trading','breakout-volume','trend-following','mean-reversion','quoted-spread'],
  'Crypto': ['liquidity-depth','entry-retest','exit-plan-swing-low','exit-plan-resistance','funding-rates','entry-pullback','token-unlocks','exchange-netflow','open-interest','market-cap','liquidation-cascade','constant-product','mvrv','perpetual-costs','ethereum-gas','cross-isolated','stablecoin-depeg','futures-basis','price-impact'],
  'Meme Coins': ['holder-concentration','entry-sellability','exit-plan-pool-stress','entry-fomo','exit-plan-scale-out','entry-pool-impact','rug-pull-risk','hype-check','mint-authority','liquidity-lock','wash-trading','unsellable-tokens','price-impact','exit-liquidity','swap-slippage','freeze-authority','unit-price-bias','transfer-fees','token-approvals','liquidity-to-cap']
}
export function featureMarket(results,market) {
  if (!marketLeads[market]) return
  const lead=new Map(marketLeads[market].map((id,i)=>[id,i]))
  results.sort((a,b)=>(lead.get(a.id)??100)-(lead.get(b.id)??100))
}
