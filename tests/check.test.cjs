// SPDX-FileCopyrightText: 2026 1665740435-Mantou
// SPDX-License-Identifier: MIT
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {spawnSync} = require('node:child_process')
const {validate} = require('../setup/validate.cjs')
const sample = require('../examples/relay.json')
const check = s => validate(s, path.resolve('public'))

test('default and custom episodes use the same CLI', () => {
  for (const [args,frames] of [[[],540],[['examples/relay.json'],360]]) {
    const result = spawnSync(process.execPath, ['setup/nuomi.cjs','check',...args], {encoding:'utf8'})
    assert.equal(result.status, 0, result.stderr)
    assert.equal(JSON.parse(result.stdout).frames, frames)
  }
})
test('a malformed proof fails before a browser is opened', t => {
  fs.mkdirSync('out', {recursive:true})
  const dir = fs.mkdtempSync('out/config-')
  t.after(() => fs.rmSync(dir, {recursive:true}))
  const file = path.join(dir, 'bad.json')
  fs.writeFileSync(file, JSON.stringify({...sample,verified:'false'}))
  const result = spawnSync(process.execPath, ['setup/nuomi.cjs','proof',file], {encoding:'utf8'})
  assert.equal(result.status, 1)
  assert.match(result.stderr, /verified/)
  assert.equal(result.stdout,'')
})
test('only existing relative source and voice files', () => {
  for (const voice of ['../package.json','/outside','https://example.invalid/a','missing.wav','%2e%2e/file']) {
    assert.throws(() => check({...sample,voice}), /asset/)
  }
})
test('touching captions pass, overlap and overshoot fail', () => {
  const s = structuredClone(sample)
  s.captions[0].endMs = s.captions[1].startMs
  check(s)
  s.captions[0].endMs++
  assert.throws(() => check(s), /caption 2/)
  assert.throws(() => check({...sample,duration:5}), /caption 3/)
})
test('source boxes include the last pixel and require four numbers', () => {
  const s = structuredClone(sample)
  const article = s.articles[0]
  article.masks = [[999,759,1,1]]
  check(s)
  for (const box of [[999,759,2,1],[0,0,'1',2],[0,0,1,2,3],null]) {
    article.masks = [box]
    assert.throws(() => check(s), /[Bb]ox/)
  }
})
test('no implicit coercion of timing or head boxes', () => {
  assert.throws(() => check({...sample,newsAt:'1'}), /transition/)
  assert.throws(() => check({...sample,players:[{name:'A',team:'B',role:'C',photo:sample.articles[0]}]}), /box/)
})
