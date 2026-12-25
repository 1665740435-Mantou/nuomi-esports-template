// SPDX-FileCopyrightText: 2026 1665740435-Mantou
// SPDX-License-Identifier: MIT
const fs = require('node:fs')
const path = require('node:path')

function check(ok, message) {
  if (!ok) throw Error(message)
}
const text = value => typeof value === 'string' && value.trim().length > 0
const pair = value => Array.isArray(value) && value.length === 2 && value.every(text)

function asset(root, file) {
  check(text(file) && !/[\\:%?#\x00-\x1f]/.test(file), 'Use a relative public asset path')
  let current = root
  for (const part of file.split('/')) {
    check(part && part !== '.' && part !== '..' && !/[. ]$/.test(part), 'Invalid asset path')
    current = path.join(current, part)
    const info = fs.lstatSync(current, {throwIfNoEntry: false})
    check(info && !info.isSymbolicLink(), 'Missing or linked asset ' + file)
  }
  check(fs.statSync(current).isFile(), 'Expected an asset file')
}

function validate(s, root) {
  check(s && typeof s.verified === 'boolean' && typeof s.mark === 'boolean', 'Set verified and mark to booleans')
  check(s.newsCover === undefined || typeof s.newsCover === 'boolean', 'Invalid newsCover')
  check(pair(s.cover) && [s.deck, s.date, s.section].every(text), 'Expected two cover lines, deck, date and section')
  check(Array.isArray(s.articles) && [1,2].includes(s.articles.length), 'Use one or two articles')
  check(Array.isArray(s.players) && s.players.length <= 2, 'Use up to two players')
  check([s.duration, s.newsAt, s.recapAt, s.trim].every(Number.isFinite) && s.trim >= 0 &&
    s.newsAt > 0 && s.recapAt >= s.newsAt + 0.54 && s.duration >= s.recapAt + 0.54,
    'Check transition times, duration and trim')
  check(typeof s.voice === 'string', 'Expected a voice filename or an empty string')
  if (s.voice) asset(root, s.voice)
  check(Array.isArray(s.captions), 'Expected a captions array')
  let last = 0
  for (const [i, cue] of s.captions.entries()) {
    check(text(cue?.text) && Number.isFinite(cue.startMs) && Number.isFinite(cue.endMs) &&
      cue.startMs >= last && cue.endMs > cue.startMs && cue.endMs <= s.duration * 1000,
      'Invalid or overlapping caption ' + (i+1))
    last = cue.endMs
  }
  if (s.recap !== undefined) {
    check(text(s.recap?.number) && text(s.recap.unit) && pair(s.recap.first) && pair(s.recap.last), 'Invalid recap')
  }
  function source(a, photo) {
    check(text(a?.credit) && (photo || text(a.label)), 'Provide a source credit and article label')
    check([a.width, a.height].every(n => Number.isSafeInteger(n) && n > 0), 'Invalid dimensions')
    check(Array.isArray(a.masks), 'Expected a masks array')
    const boxes = a.masks.slice()
    if (photo) boxes.push(a.head)
    if (a.focus !== undefined) boxes.push(a.focus)
    for (const box of boxes) {
      check(Array.isArray(box) && box.length === 4 && box.every(Number.isFinite), 'Expected four numeric box coordinates')
      const [x,y,w,h] = box
      check(x >= 0 && y >= 0 && w > 0 && h > 0 && x+w <= a.width && y+h <= a.height, 'Box outside image')
    }
    asset(root, a.file)
  }
  for (const article of s.articles) source(article, false)
  for (const p of s.players) {
    check([p?.name,p?.team,p?.role].every(text), 'Expected player name, team and role')
    if (p.photo !== undefined) source(p.photo, true)
  }
  return {frames: Math.round(s.duration * 60), verified: s.verified, captions: s.captions.length}
}
module.exports = {validate}
