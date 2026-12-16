// Run with node --test patterns.test.mjs. No browser or market feed required.
import test from 'node:test'
import assert from 'node:assert/strict'
import {sheets, study} from './patterns.js'

test('Examples have distinct plotted prices, tables and explanations', () => {
  const pictures = new Set(), notes = new Set(), tables = new Set()
  for (const sheet of sheets) {
    for (let i=0; i<16; i++) {
      const example = study(sheet, i)
      assert.doesNotMatch(JSON.stringify(example), /NaN|undefined|Infinity/)
      assert.match(example.svg, /viewBox="0 0 320 160"/)
      assert.ok(example.rows.every(row => row.length === example.columns.length))
      // Ignore accessible labels and gradient identifiers when comparing drawings.
      pictures.add(example.svg.replace(/pattern-[a-z-]+-\d+/g,'id').replace(/aria-label="[^"]+"/g,''))
      notes.add(example.note)
      tables.add(JSON.stringify(example.rows))
    }
  }
  for (const collection of [pictures, notes, tables]) assert.equal(collection.size, 16*sheets.length)
})

// Reflect bearish prices to test both sides of each mirrored formation against
// the same inequalities. All inputs come from the prices visible to readers.
function readBar([name, open, range, close], direction) {
  const [low, high] = range.split(' – ').map(Number)
  const o = open * direction, c = close * direction
  const [h,l] = direction === 1 ? [high,low] : [-low,-high]
  const up = h-Math.max(o,c), lo = Math.min(o,c)-l
  assert.ok(up >= 0 && lo >= 0 && h > l)
  return {name,o,c,h,l,b:Math.abs(o-c),up,lo}
}

test('Candle boundaries, body rules and outcomes agree with the displayed data', () => {
  for (const sheet of sheets.filter(s => s.topic === 'Candlesticks')) {
    for (let i=0; i<16; i++) {
      const flip = sheet.bias === 'Bearish' || (sheet.bias === 'Neutral' && Math.floor(i/4)%2 === 1)
      const bars = study(sheet,i).rows.map(row => readBar(row, flip ? -1 : 1))
      const focus = bars.filter(bar => !['Before','Last','Next'].includes(bar.name))
      const [a,b,c,d,e] = focus
      const high = Math.max(...focus.map(bar=>bar.h)), low = Math.min(...focus.map(bar=>bar.l))
      const last = bars.at(-1).c
      const check = condition => assert.ok(condition, sheet.id+' example '+(i+1))
      check([last>high, last>high, last<low, last>low && last<high][i%4])
      switch (sheet.kind) {
        case 'engulf': check(a.o>a.c && b.o<a.c && b.c>a.o); break
        case 'hammer': check(a.lo>2*a.b && a.up<a.b); break
        case 'inverted': check(a.up>2*a.b && a.lo<a.b); break
        case 'doji':
        case 'longDoji': check(a.o===a.c && a.up>0 && a.lo>0); break
        case 'dragonfly': check(a.h===a.c && a.o===a.c && a.lo>0); break
        case 'top': check(a.up>a.b && a.lo>a.b); break
        case 'anatomy': check(a.c>a.o && a.up>0 && a.lo>0); break
        case 'marubozu': check(a.c===a.h && a.o===a.l); break
        case 'harami': check(a.c<b.o && b.o<b.c && b.c<a.o); break
        case 'cross': check(b.o===b.c && b.o>a.c && b.c<a.o); break
        case 'star':
        case 'dojiStar':
        case 'island':
          check(a.o>a.c && b.o<a.c && b.c<a.c && c.o>Math.max(b.o,b.c) && c.c>(a.o+a.c)/2)
          if (sheet.kind!=='star') check(b.o===b.c)
          if (sheet.kind==='island') check(b.h<a.l && b.h<c.l)
          break
        case 'pierce': check(b.o<a.l && b.c>(a.o+a.c)/2 && b.c<a.o); break
        case 'soldiers': check(a.o<a.c && b.o<a.c && b.o>a.o && b.c>a.c && c.o<b.c && c.o>b.o && c.c>b.c); break
        case 'methods': check([b,c,d].every(q=>q.h<a.h && q.l>a.l) && e.c>a.h); break
        case 'tasuki': check(b.l>a.h && c.o>b.o && c.o<b.c && c.c<b.l && c.c>a.h); break
        case 'sandwich': check(a.c===c.c && b.c>a.c); break
        case 'block': check(a.b>b.b && b.b>c.b && a.c>b.c && b.c>c.c); break
        case 'twoCrows': check(c.o<b.o && c.c>b.c && c.c<a.c); break
        default: assert.fail('Add an assertion for '+sheet.id)
      }
    }
  }
})

test('Swing geometry, test levels and equal-leg projections are consistent', () => {
  for (const sheet of sheets.filter(s => s.topic === 'Chart Patterns')) {
    for (let i=0; i<16; i++) {
      const { rows } = study(sheet, i)
      const [a,b,c,d] = rows.map(row => Number(row[1]))
      const level = sheet.kind === 'measure' ? b : +rows.at(-2)[1]
      for (const [,value,delta] of rows) assert.ok(Math.abs(value-level-delta)<.001)
      if (['wedge','symmetry','pennant'].includes(sheet.kind)) assert.ok(Math.abs(a-b)>Math.abs(c-d))
      if (sheet.kind==='measure') assert.ok(Math.abs(b-a+c-d)<.001)
      if (sheet.kind==='triangle') assert.equal(a,c)
      if (sheet.kind==='shoulders') assert.ok(sheet.bias==='Bullish' ? b<Math.min(a,c) : b>Math.max(a,c))
      if (sheet.kind==='broad') assert.ok(a<b && b<c)
    }
  }
})
