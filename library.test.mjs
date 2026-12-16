import test from 'node:test'
import assert from 'node:assert/strict'
import {EXAMPLES, topics, markets, sheets, byId, searchSheets, featureMarket, chartMarkup} from './library.js'

test('All sheets have unique slugs, defined topics, explanations and references',()=>{
  assert.equal(byId.size,sheets.length)
  assert.ok(sheets.length*EXAMPLES>=2000)
  for (const s of sheets) {
    assert.match(s.id,/^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.equal(new URL(s.source).protocol,'https:')
    assert.ok(s.markets.length && s.markets.every(m=>Object.hasOwn(markets,m)),s.id)
    assert.ok(Object.hasOwn(topics,s.topic),s.id)
    assert.ok(['Bullish','Bearish','Metric','Risk','Neutral'].includes(s.bias),s.id)
    for(const key of ['title','summary','read','trap','check','sourceName']) {
      assert.ok(s[key]?.trim().length>0,s.id+' '+key)
    }
  }
  for (const t of Object.keys(topics)) assert.ok(sheets.filter(s=>s.topic===t).length>=4,t)
})

test('Every example has a distinct plot, note and data table, including within a sheet',()=>{
  const drawings=new Map(),tables=new Map(),notes=new Map()
  const unique=(map,signature,key)=>{
    assert.ok(!map.has(signature),key+' duplicates '+map.get(signature))
    map.set(signature,key)
  }
  for (const s of sheets) {
    for(let i=0;i<EXAMPLES;i++) {
      const key=s.id+'/'+(i+1)
      const example=s.study(i)
      const {svg,rows,columns,note,label}=example
      assert.ok(note?.length>10 && label?.length>1,key)
      assert.doesNotMatch(JSON.stringify(example),/NaN|undefined|Infinity|<script|<image/,key)
      assert.match(svg,/viewBox="0 0 320 160"/,key)
      assert.ok(rows.length>=3 && columns.length>=3 && rows.every(row=>row.length===columns.length),key)
      const plot=svg.replace(/<text\b[^>]*>.*?<\/text>|<title>.*?<\/title>/gs,'')
        .replace(/(?:id|aria-label)="[^"]*"|url\(#[^)]+\)/g,'')
      unique(drawings,plot,key)
      unique(tables,JSON.stringify(rows),key)
      unique(notes,note,key)
      const html=chartMarkup(svg)
      for (const [,id] of html.matchAll(/url\(#([^)]+)\)/g)) assert.ok(html.includes('id="'+id+'"'),key)
    }
  }
})
test('Market selections surface relevant sheets, and search ranks an exact title first',()=>{
  for(const [m,id] of [['Day Trading','opening-range-breakout'],['Crypto','liquidity-depth'],['Meme Coins','holder-concentration']]){
    const results=sheets.filter(s=>s.markets.includes(m))
    featureMarket(results,m)
    assert.equal(results[0].id,id)
  }
  for(const s of sheets) assert.equal(searchSheets(sheets,s.title)[0].id,s.id)
  assert.equal(searchSheets(sheets,'head & shoulders')[0].id,'head-and-shoulders')
  assert.equal(searchSheets(sheets,'xyzzxyzz').length,0)
})
