// Course covers use local vectors, so they scale and animate without image requests.
const palettes = {
  'day-trading':['#4af3c6','#0ac888','#125650','#0a191b'],
  crypto:['#ffd58e','#ffa133','#864014','#211710'],
  'meme-coins':['#e1b6ff','#a278ff','#5531a6','#18132b']
}
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const lineGradient=(id,colors,x='0',y='100%')=>
  `<linearGradient id="${id}" x2="${x}" y2="${y}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const star=(x,y,scale)=>`<path class="glint" d="M0-7Q.6-.8 6 0Q.6.8 0 7Q-.6.8-6 0Q-.6-.8 0-7Z" transform="translate(${x} ${y}) scale(${scale})" style="animation-delay:${-(x%7)*.32}s"/>`
function candles(id) {
  const bars=[[128,118,43,0],[167,83,60,0],[206,111,40,1],[245,69,64,0],[284,54,30,0]]
  return `<defs>
    ${lineGradient(id+'green',['#abffdf','#43eec2','#079977'])}
    ${lineGradient(id+'side',['#15d8a1','#04583e'])}
    ${lineGradient(id+'coral',['#ffb4a7','#ff6c7a','#de3e64'])}
    ${lineGradient(id+'redside',['#ec5468','#832240'])}
  </defs>
  <g fill="none" stroke="#6dffdb">
    <path d="M74 159L335 97M76 184L334 121" opacity=".19" stroke-dasharray="3 4"/>
    <path d="M84 105L324 49" opacity=".12"/>
    <path d="M102 151L292 105 323 116 130 164Z" opacity=".18" fill="#053c34"/>
  </g>
  <g class="floating-cover">
  ${bars.map(([x,y,h,red],j)=>{
    const top=y-h/2
    const c=red?'#ff8590':'#61fbd1'
    return `<g transform="translate(${x},${top})" class="cover-bar" style="--stagger:${j*.10}s">
      <path d="M0 -15v${h+31}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      <path d="M-14 1 5-4V${h-4}L-14 ${h+1}Z" fill="url(#${id+(red?'coral':'green')})" stroke="${c}" stroke-width=".65"/>
      <path d="M5-4 14 0V${h}L5 ${h-4}Z" fill="url(#${id+(red?'redside':'side')})" stroke="${c}" stroke-width=".4"/>
      <path d="M-14 1 5-4 14 0-5 5Z" fill="${red?'#ffc9bd':'#c1ffec'}"/>
      <path d="M-14 1-5 5V${h-1}L-14 ${h+1}Z" fill="#fff" opacity=".1"/>
    </g>`
  }).join('')}
  <path d="M80 144 133 95 173 109 212 62 243 74 320 22" stroke="#5affd0" stroke-width="1.3" fill="none" opacity=".6" stroke-dasharray="3 5"/>
  </g>`
}
function coin(id,stamp,meme=false) {
  const [a,b,c,d]=palettes[meme?'meme-coins':'crypto']
  const edge=meme?['#6e46cc','#c1a0ff','#5533ab','#37166d','#b485ff']:['#8f430d','#ffcd69','#c26708','#7a300e','#f39425']
  return `<defs>
    ${lineGradient(id+'edge',edge,'22%')}
    ${lineGradient(id+'rim',[a,'#fff4d8',b,c,b,a],'82%','90%')}
    ${lineGradient(id+'face',meme?['#b28cee','#8055dd','#3b1b77']:['#ffdb82','#ffa527','#dd670b'],'70%')}
    ${lineGradient(id+'stamp',['#fffcd3','#fff3c6','#ffda85'],'15%')}
    </defs>
    ${seq(14,j=>`<circle cx="${13-j}" cy="1" r="75" fill="url(#${id}edge)"/>`)}
    ${seq(33,j=>{
      const a=(j-16)*.09
      return `<path d="M${75*Math.cos(a)} ${1+75*Math.sin(a)}h12" stroke="#2e150a" stroke-opacity=".4" stroke-width="1.35"/>`
    })}
    <circle r="75" fill="url(#${id}rim)" stroke="${a}" stroke-width="1"/>
    <circle r="69" fill="url(#${id}face)" stroke="${c}" stroke-width="1.4"/>
    <circle r="65" fill="none" stroke="${a}" stroke-width="3.5" stroke-dasharray="1.1 3.4" opacity=".9"/>
    <circle r="59" fill="none" stroke="${d}" stroke-opacity=".25" stroke-width="1.1"/>
    <path d="M-51-33A61 61 0 0 1 47-37" fill="none" stroke="#fff" opacity=".4"/>
    ${stamp}`
}
function bitcoin(id) {
  const b='M-13-43H-5V-33H2V-43H10V-32C34-30 36-10 23-3C41 1 36 29 10 31V43H2V32H-5V43H-13V32H-30L-28 23H-22Q-18 23-18 19V-20Q-18-24-23-24H-30V-33H-13ZM-4-23V-6C17-5 19-24-4-23ZM-4 3V22C21 24 23 1-4 3Z'
  const stamp=`<g transform="rotate(24)"><path d="${b}" fill="#af5104" transform="translate(3 3)" fill-rule="evenodd"/>
    <path d="${b}" fill="url(#${id}stamp)" fill-rule="evenodd"/></g>`
  return `<g opacity=".92" transform="translate(124 142) skewX(-14) scale(.81 .218)">
      ${seq(3,j=>`<g transform="translate(0 ${-j*34})"><ellipse cy="32" rx="62" ry="62" fill="#ad4e08" stroke="#ffc056" stroke-width="2"/>
        <path d="M-62 0V32A62 62 0 0 0 62 32V0Z" fill="#d07610"/>
        ${seq(21,k=>`<path d="M${(k-10)*5.7} ${Math.sqrt(62**2-((k-10)*5.7)**2)}v29" stroke="#814311" stroke-width="1"/>`)}
        <circle r="62" fill="#ffb337" stroke="#ffdb7b" stroke-width="4"/></g>`)}
    </g>
    <g class="floating-cover">
      <g transform="translate(222 91) rotate(16) scale(.875 1)">${coin(id,stamp)}</g>
      <g transform="translate(299 139) rotate(32) scale(.40 .19)">
        <circle cy="31" r="73" fill="#c77918" stroke="#ffc76e" stroke-width="3"/>
        <path d="M-73 0V31A73 73 0 0 0 73 31V0Z" fill="url(#${id}edge)"/>
        <circle r="73" fill="url(#${id}rim)"/><circle r="64" fill="url(#${id}face)"/>${stamp}
      </g>
    </g>`
}
function pup(id) {
  const portrait=`<g stroke="#28173e" stroke-linejoin="round" stroke-width="2.6">
    <path d="M-48-10Q-55-47-48-55Q-42-60-21-36Q0-43 21-36Q43-60 49-55Q54-50 48-8L55 11Q54 50 0 53Q-56 50-55 9Z" fill="url(#${id}fur)"/>
    <path d="M-45-43-43-18-29-31ZM45-43 43-18 29-31Z" fill="#ffaf99" stroke="none"/>
    <path d="M-52 13Q-28 20-17 12Q0-2 17 12Q32 22 52 13C44 61-45 63-52 13Z" fill="#fff4d9" stroke="none"/>
    <path d="M-17 23Q0 35 17 23Q9 32 7 38Q0 46-7 38Z" fill="#301d3c"/>
    <path d="M-7 32Q0 29 7 32Q7 43 0 42Q-7 43-7 32" fill="#ff7187" stroke-width="1.6"/>
    <path d="M-9 12Q0 9 9 12Q8 20 0 21Q-8 20-9 12" fill="#28173e"/>
    <path d="M0 21V24M-18 21Q-9 30 0 24Q10 30 18 21" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M-52-14H52V-7H47L43 5Q21 15 8 5L3-5H-3L-8 5Q-21 15-43 5L-47-7H-52Z" fill="#1b132b"/>
    <path d="M-40-10H-33L-40 0H-44ZM-29-10H-24L-34 4H-39ZM14-10H22L11 2L9-3ZM26-10H31L21 4H16Z" fill="#bca4ff" stroke="none"/>
    </g>`
  return `<defs>${lineGradient(id+'fur',['#ffda82','#ffa341','#ee7031'])}</defs>
    <g class="floating-cover"><g transform="translate(210 94) rotate(-12) scale(.94 1)">${coin(id,portrait,true)}</g>
    <path d="M131 81C58 125 112 155 237 121S358 42 290 55" stroke="#d7adff" stroke-width="1.6" fill="none"/>
    <circle cx="305" cy="93" r="5.5" fill="#ecceff"/><circle cx="132" cy="134" r="3" fill="#d6c2ff"/>
    </g>`
}
export function cover(slug) {
  const [a,b,c,d]=palettes[slug]
  const id='cover-'+slug+'-'
  let seed=91+slug.length
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
  return `<svg viewBox="0 0 420 196" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id="${id}sky"><stop stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${d}"/></radialGradient>
      <pattern id="${id}grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" stroke="${a}" fill="none" opacity=".1"/></pattern>
    </defs>
    <rect width="420" height="196" fill="url(#${id}sky)"/>
    <rect width="420" height="196" fill="url(#${id}grid)"/>
    <g opacity=".16" stroke="${b}" fill="none">${seq(12,j=>`<path d="M-20 ${96+j*6} Q100 ${170+j*6} 228 ${121+j*4} T450 ${78+j*6}" stroke-width=".7"/>`)}</g>
    <g fill="${a}">${seq(95,()=>`<circle cx="${random()*419}" cy="${random()*195}" r="${.3+random()*.9}" opacity="${random()*.85}"/>`)}
      ${star(65,92,1)}${star(134,42,.8)}${star(323,65,1.2)}${star(357,126,.75)}${star(98,146,.65)}
    </g>
    ${slug==='crypto'?bitcoin(id):slug==='day-trading'?candles(id):pup(id)}
  </svg>`
}
