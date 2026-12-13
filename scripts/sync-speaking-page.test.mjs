import { test } from 'node:test'
import assert from 'node:assert/strict'
import { entryDate, moveFinished, addLinks } from './sync-speaking-page.mjs'

const PAGE = `Intro.

<div class="section-break"></div>

## Upcoming talks

### Soon
**28 January 2027** · Event A — Online

Blurb A.

---

### Later
**5 March 2027** · Event B — Winchester

Blurb B.

## Past presentations

### Recent
**12 December 2026** · Event C — Online

Blurb C.

[[Presentations/2026-12-12-c|Slides and overview →]]

---

### Older
**11 June 2026** · Event D — Online

Blurb D.

Every talk is listed on the archive.

## Topics
`

test('reads single days and ranges', () => {
  assert.equal(entryDate('### T\n**12 December 2026** · X'), '2026-12-12')
  assert.equal(entryDate('### T\n**10–11 October 2026** · X'), '2026-10-11')
  assert.equal(entryDate('### T\n**30 September – 2 October 2026** · X'), '2026-10-02')
})

test('nothing moves on the day of the talk', () => {
  assert.equal(moveFinished(PAGE, '2027-01-28').text, PAGE)
})

test('a finished talk moves to the top of past', () => {
  const { text, moved } = moveFinished(PAGE, '2027-01-29')
  assert.deepEqual(moved, ['Soon'])
  assert.match(text, /## Upcoming talks\n\n### Later/)
  assert.match(text, /## Past presentations\n\n### Soon\n[^]*Blurb A\.\n\n---\n\n### Recent/)
})

test('upcoming heading goes when the last talk passes', () => {
  const { text } = moveFinished(PAGE, '2027-04-01')
  assert.ok(!text.includes('## Upcoming talks'))
  assert.match(text, /section-break"><\/div>\n\n## Past presentations\n\n### Later[^]*### Soon[^]*### Recent/)
})

test('links an unlinked entry to the one page with its date', () => {
  const { text, linked } = addLinks(PAGE, [{ slug: '2026-06-11-d', date: '2026-06-11' }])
  assert.deepEqual(linked, ['2026-06-11-d'])
  assert.match(text, /Blurb D\.\n\n\[\[Presentations\/2026-06-11-d\|Slides and overview →\]\]\n\nEvery talk/)
})

test('does not link a page already linked elsewhere, or an ambiguous date', () => {
  assert.equal(addLinks(PAGE, [{ slug: '2026-12-12-c', date: '2026-06-11' }]).text, PAGE)
  const two = [{ slug: 'x', date: '2026-06-11' }, { slug: 'y', date: '2026-06-11' }]
  assert.equal(addLinks(PAGE, two).text, PAGE)
})
