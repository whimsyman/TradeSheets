// A plotted landscape and a separate animated price trace. The canvas only
// repaints on theme and size changes, even when the candles are moving.
const art = document.querySelector('.landscape')
const terrain = document.querySelector('#terrain')
const ticker = document.querySelector('#ticker')
const WIDTH = 900, HEIGHT = 310
let seed
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}
function paint() {
  const light = document.documentElement.dataset.theme === 'light'
  const dpr = Math.min(2.5, window.devicePixelRatio || 1)
  terrain.width = Math.floor(art.clientWidth * dpr)
  terrain.height = Math.floor(art.clientHeight * dpr)
  const c = terrain.getContext('2d')
  c.scale(terrain.width / WIDTH, terrain.height / HEIGHT)
  seed = 978
  const tint = light ? '8,138,120' : '63,255,197'
  const color = strength => `rgba(${tint},${strength})`
  for (let x=10; x<WIDTH; x+=40) {
    for (let y=8; y<HEIGHT; y+=40) {
      c.fillStyle=color(.15)
      c.fillRect(x, y, 1.5,1.5)
    }
  }
  // Particle field
  for(let j=0; j<630; j++) {
    const x=random()*WIDTH, y=random()*HEIGHT, r=random()**5
    c.beginPath()
    c.fillStyle=color((.16+.6*r)*random())
    c.arc(x,y,.25+r*.85,0,Math.PI*2)
    c.fill()
  }
  // Two receding surfaces. Points along the horizon catch more light.
  for (let layer=0; layer<2; layer++) {
    const p = layer === 0
    for(let j=0; j<74; j++) {
      const t = j/73, a = 1 - t
      const ridge = x => p ?
        204+44*Math.sin(.0105*x+1.2+t*1.3)+16*Math.sin(.021*x-1+t*2)-.092*(x-390) + (140+60*Math.sin(.006*x-1))*t**1.28 :
        216+42*Math.sin(.011*x+3.2+t*.8)+18*Math.sin(.016*x+.95-t*2) - .108*(x-560)+(151+50*Math.cos(.007*x))*t**1.54
      const step = 4.8 + t*1.4
      const offset = 40*t
      const amp = (p?.55:1)*(.38+.62*a)*(light?.8:1)
      c.beginPath()
      for(let x=offset; x<=WIDTH+10; x+=step) {
        const y=ridge(x)
        if(x===offset) c.moveTo(x,y)
        else c.lineTo(x,y)
      }
      c.strokeStyle=color(amp*(.11+.26*a**10))
      c.lineWidth=.55
      c.stroke()
      for(let x=offset; x<WIDTH; x+=step) {
        const y=ridge(x), spark = random()**8
        const radius = .4+spark*.6+.32*a
        c.fillStyle=color(amp*(.28+spark*.6+.18*Math.sin(x*.018+j*.07)))
        c.beginPath()
        c.arc(x,y,radius,0,Math.PI*2)
        c.fill()
      }
    }
  }
}
function drawPrice() {
  // Midpoints are offset from the page grid for a less mechanical silhouette.
  seed = 19
  const closes = [221,210,216,225,208,191,195,187,202,207,199,183,166,171,145,138,153,149,166,181,170,187,172,156,164,149,126,102,115,123,90,69,82,103,94,112,93,75,53,38,49,61,48,77,90,74,83,60,27,13,27,18,36]
  let mark = ''
  let path = ''
  let avg = ''
  closes.forEach((y,i) => {
    const x=85+i*15.4, open=(closes[i-1] ?? 231)+(random()-.5)*8
    const top=Math.min(y,open), h=Math.max(3,Math.abs(open-y))
    const high=top-5-random()*13, low=top+h+5+random()*15
    const up = y<open
    const ma = closes.slice(Math.max(i-5,0),i+1).reduce((a,b)=>a+b)/Math.min(i+1,6)
    const slow = closes.slice(Math.max(i-14,0),i+1).reduce((a,b)=>a+b)/Math.min(i+1,15)
    path += `${i?'L':'M'}${x} ${ma+10} `
    avg += `${i?'L':'M'}${x} ${slow+23} `
    mark += `<g class="bar ${up?'rise':'fall'}" style="--start:${i*12}ms;--phase:${-random()*15}s">
      <path d="M${x} ${high}V${low}" stroke="currentColor" stroke-width="1.25"/>
      <rect x="${x-4.7}" y="${top}" height="${h}" width="9.4" rx="1.15" fill="url(#${up?'positive':'negative'})" stroke="currentColor" stroke-width=".75"/>
      </g>`
  })
  ticker.innerHTML = `<svg viewBox="0 0 900 310" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="positive" x2="0" y2="1"><stop stop-color="var(--bull-top)"/><stop offset="1" stop-color="var(--bull)"/></linearGradient>
      <linearGradient id="negative" x2="0" y2="1"><stop stop-color="var(--bear-top)"/><stop offset="1" stop-color="var(--bear)"/></linearGradient>
    </defs>
    <path class="average" d="${avg}" fill="none" stroke="var(--bull)" opacity=".35" stroke-width="1.2" stroke-dasharray="3 5"/>
    <path class="average" d="${path}" fill="none" stroke="var(--bull-top)" opacity=".5" stroke-width="1.25"/>
    ${mark}</svg>`
}
drawPrice()
new ResizeObserver(paint).observe(art)
new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
