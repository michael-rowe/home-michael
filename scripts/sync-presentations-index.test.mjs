import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatLine, insertEntry, findMissing, parseDate } from './sync-presentations-index.mjs'

const INDEX = `---
title: Presentations
---
Intro.

## 2026

- **2 December** · [[Presentations/2026-12-02-cpmt|CPMT]] · CPMT — Online *(invited)*
- **25 November** · Unlinked talk · AMEE — Online *(workshop)*
- **8 July** · Another · CES — Lincoln *(contributed)*

## 2025

- **26 November** · Old talk · AMEE — Online *(workshop)*
`

const entry = (date, line) => ({ ...parseDate(date), line })

test('formats a line from frontmatter, preferring short_title', () => {
  const fm = { date: new Date('2026-12-12'), title: 'Long: SIF', short_title: 'Long', event: 'SIF Congress', location: 'Online', presentation_type: 'invited' }
  assert.equal(formatLine('slug', fm), '- **12 December** · [[Presentations/slug|Long]] · SIF Congress — Online *(invited)*')
})

test('omits empty location', () => {
  const fm = { date: '2023-11-24', title: 'T', event: 'ADAPT', location: null, presentation_type: 'invited' }
  assert.equal(formatLine('s', fm), '- **24 November** · [[Presentations/s|T]] · ADAPT *(invited)*')
})

test('newest talk goes to the top of its year', () => {
  const out = insertEntry(INDEX, entry('2026-12-12', 'NEW'))
  assert.match(out, /## 2026\n\nNEW\n- \*\*2 December/)
})

test('mid-year talk goes before the first older line', () => {
  const out = insertEntry(INDEX, entry('2026-09-01', 'NEW'))
  assert.match(out, /Unlinked talk[^\n]*\nNEW\n- \*\*8 July/)
})

test('oldest talk goes to the bottom of its year', () => {
  const out = insertEntry(INDEX, entry('2026-01-05', 'NEW'))
  assert.match(out, /8 July[^\n]*\nNEW\n\n## 2025/)
})

test('new year heading goes above older years', () => {
  const out = insertEntry(INDEX, entry('2027-01-28', 'NEW'))
  assert.match(out, /Intro\.\n\n## 2027\n\nNEW\n\n## 2026/)
})

test('pages already linked are not missing', () => {
  const pages = [{ slug: '2026-12-02-cpmt' }, { slug: '2026-12-12-sif' }]
  assert.deepEqual(findMissing(INDEX, pages).map((p) => p.slug), ['2026-12-12-sif'])
})
