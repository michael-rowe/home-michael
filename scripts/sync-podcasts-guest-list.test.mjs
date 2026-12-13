import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatLine, syncGuestList } from './sync-podcasts-guest-list.mjs'

const INDEX = `---
title: Podcasts
---
Intro.

## As a guest

Invitations onto other people's podcasts.

### 2026

- **2 September** · [[Podcasts/2026-09-02-lb|What happens?]] · Leadership Biscuits, with Sharon Black *(42 min)*

## In Beta

- **3 October 2017** · [[Podcasts/2017-10-03-ib|Inquiry]]
`

const page = (slug, date, extra = {}) => ({ slug, fm: { date, title: 'T', show: 'Show', host: 'Host', duration: '30 min', ...extra } })

test('formats show, host and duration, omitting what is missing', () => {
  assert.equal(formatLine('s', { date: '2026-12-01', title: 'T', show: 'Show', host: 'Host', duration: '30 min' }),
    '- **1 December** · [[Podcasts/s|T]] · Show, with Host *(30 min)*')
  assert.equal(formatLine('s', { date: '2026-12-01', title: 'T', show: 'Show' }),
    '- **1 December** · [[Podcasts/s|T]] · Show')
})

test('newer episode goes to the top of its year', () => {
  const { text } = syncGuestList(INDEX, [page('new', '2026-12-01')])
  assert.match(text, /### 2026\n\n- \*\*1 December\*\* · \[\[Podcasts\/new\|T\]\][^\n]*\n- \*\*2 September/)
})

test('new year goes above older years, and the next section keeps its gap', () => {
  const { text } = syncGuestList(INDEX, [page('new', '2027-02-01')])
  assert.match(text, /podcasts\.\n\n### 2027\n\n- \*\*1 February[^\n]*\n\n### 2026/)
  assert.match(text, /Sharon Black \*\(42 min\)\*\n\n## In Beta/)
})

test('older year goes at the end of the section, before In Beta', () => {
  const { text } = syncGuestList(INDEX, [page('old', '2025-05-01')])
  assert.match(text, /\(42 min\)\*\n\n### 2025\n\n- \*\*1 May\*\* · \[\[Podcasts\/old\|T\]\][^\n]*\n\n## In Beta/)
})

test('already listed episodes change nothing', () => {
  assert.equal(syncGuestList(INDEX, [page('2026-09-02-lb', '2026-09-02')]).text, INDEX)
})
