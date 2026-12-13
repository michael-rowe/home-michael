/**
 * sync-speaking-page.mjs
 *
 * Keeps content/speaking.md current at build time:
 *
 * 1. Moves each entry under "## Upcoming talks" whose date has passed into
 *    "## Past presentations", in date order, newest first. The entry moves as
 *    written: heading, date line and blurb. If no upcoming talks remain, the
 *    "## Upcoming talks" heading goes too.
 * 2. Links past entries to their presentation page. A past entry with no
 *    [[Presentations/…]] link gets "Slides and overview →" when exactly one
 *    published page has the same date, no entry on the page links to it yet,
 *    and no other unlinked entry shares that date.
 *
 * 3. Adds a past entry for each published presentation page the speaking page
 *    does not link to, built from its frontmatter: short_title (else title),
 *    date, event, location, description, and the link. Skipped when the page
 *    is dated in the future, when an upcoming entry shares its date (it moves
 *    and is linked the next day), or when an unlinked entry is dated within
 *    14 days before it (probably the same talk; the build warns instead).
 *
 * "Passed" means the entry's last day is before today (UTC), so a talk moves
 * the day after it is given. The deploy workflow runs daily for this reason.
 *
 * Entry format (one per "### " heading, separated by "---" lines):
 *
 *   ### Title
 *   **12 December 2026** · Event — Location
 *
 *   Blurb paragraph.
 *
 * Usage:
 *   node scripts/sync-speaking-page.mjs                    # rewrite the page
 *   node scripts/sync-speaking-page.mjs --check            # report only; exit 1 if anything would change
 *   node scripts/sync-speaking-page.mjs --today 2027-02-01 # pretend it is another day (testing)
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const PAGE = 'content/speaking.md'
const DIR = 'content/Presentations'
const UPCOMING = '## Upcoming talks'
const PAST = '## Past presentations'
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December']
const LINK_TEXT = 'Slides and overview →'

const ymd = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`

/**
 * Last day of an entry's bold date line, as YYYY-MM-DD.
 * Handles "12 December 2026", "10–11 October 2026", "30 September – 2 October 2026".
 */
export function entryDate(block) {
  const bold = block.match(/^\*\*([^*]+)\*\*/m)?.[1]
  if (!bold) return null
  const year = [...bold.matchAll(/\b(\d{4})\b/g)].pop()?.[1]
  let monthIdx = -1, monthPos = -1
  for (const [i, name] of MONTHS.entries()) {
    const pos = bold.lastIndexOf(name)
    if (pos > monthPos) { monthPos = pos; monthIdx = i }
  }
  if (!year || monthIdx < 0) return null
  const day = [...bold.slice(0, monthPos).matchAll(/\b(\d{1,2})\b/g)].pop()?.[1]
  return day ? ymd(+year, monthIdx + 1, +day) : null
}

// Bounds of the "## …" section starting at `heading`: [start of body, end].
function sectionBounds(text, heading) {
  const start = text.indexOf(`\n${heading}\n`)
  if (start < 0) return null
  const bodyStart = start + heading.length + 2
  const next = text.indexOf('\n## ', bodyStart)
  return { headingStart: start + 1, bodyStart, end: next < 0 ? text.length : next + 1 }
}

// Upcoming entries are "---"-separated chunks of the section body.
function splitEntries(body) {
  return body.split(/\n---\n/).map((c) => c.trim()).filter(Boolean)
}

/** Move past-dated upcoming entries into the past section. Pure. */
export function moveFinished(text, today) {
  const up = sectionBounds(text, UPCOMING)
  if (!up) return { text, moved: [] }
  const body = text.slice(up.bodyStart, up.end)
  // Keep anything after the last entry that is not an entry (e.g. a section-break div).
  const trailerMatch = body.match(/\n(<div[^\n]*<\/div>\s*)$/)
  const trailer = trailerMatch ? trailerMatch[1] : ''
  const entries = splitEntries(trailerMatch ? body.slice(0, trailerMatch.index) : body)

  const done = [], keep = []
  for (const e of entries) {
    const d = entryDate(e)
    if (e.startsWith('### ') && d && d < today) done.push({ block: e, date: d })
    else keep.push(e)
  }
  if (!done.length) return { text, moved: [] }

  let upcoming = keep.length
    ? `${UPCOMING}\n\n${keep.join('\n\n---\n\n')}\n\n${trailer}`
    : trailer
  text = text.slice(0, up.headingStart) + upcoming + text.slice(up.end)

  // Insert newest-last so each lands above the next-older one.
  for (const { block, date } of done.sort((a, b) => a.date.localeCompare(b.date))) {
    text = insertPast(text, block, date)
  }
  return { text, moved: done.map((d) => d.block.split('\n')[0].slice(4)) }
}

function insertPast(text, block, date) {
  const past = sectionBounds(text, PAST)
  if (!past) throw new Error(`No "${PAST}" heading in ${PAGE}`)
  const re = /^### .*$/gm
  re.lastIndex = past.bodyStart
  let m, at = -1
  while ((m = re.exec(text)) && m.index < past.end) {
    const d = entryDate(text.slice(m.index, m.index + 400))
    if (d && d <= date) { at = m.index; break }
  }
  if (at < 0) {
    // Nothing older: goes first anyway; the section is newest-first.
    at = text.indexOf('### ', past.bodyStart)
    if (at < 0 || at > past.end) at = past.bodyStart
  }
  return text.slice(0, at) + `${block}\n\n---\n\n` + text.slice(at)
}

/** Add page links to unlinked past entries. Pure. pages = [{slug, date}] */
export function addLinks(text, pages) {
  const past = sectionBounds(text, PAST)
  if (!past) return { text, linked: [] }
  const linkedSlugs = new Set([...text.matchAll(/\[\[Presentations\/([^|\]#]+)/g)].map((m) => m[1]))

  // Past entries: from each "### " to the next "### " or section end.
  const starts = []
  const re = /^### .*$/gm
  re.lastIndex = past.bodyStart
  let m
  while ((m = re.exec(text)) && m.index < past.end) starts.push(m.index)
  const entries = starts.map((s, i) => {
    const end = starts[i + 1] ?? past.end
    const block = text.slice(s, end)
    return { start: s, block, date: entryDate(block), linked: block.includes('[[Presentations/') }
  })

  const unlinkedByDate = {}
  for (const e of entries) if (!e.linked && e.date) (unlinkedByDate[e.date] ??= []).push(e)

  const edits = []
  for (const [date, list] of Object.entries(unlinkedByDate)) {
    const candidates = pages.filter((p) => p.date === date && !linkedSlugs.has(p.slug))
    if (candidates.length !== 1 || list.length !== 1) continue
    const e = list[0]
    // After the blurb: the first paragraph following the date line.
    const lines = e.block.split('\n')
    let i = lines.findIndex((l) => l.startsWith('**')) + 1
    while (i < lines.length && lines[i].trim() === '') i++
    while (i < lines.length && lines[i].trim() !== '') i++
    const offset = e.start + lines.slice(0, i).join('\n').length
    edits.push({ offset, insert: `\n\n[[Presentations/${candidates[0].slug}|${LINK_TEXT}]]`, slug: candidates[0].slug })
  }
  for (const ed of edits.sort((a, b) => b.offset - a.offset)) {
    text = text.slice(0, ed.offset) + ed.insert + text.slice(ed.offset)
  }
  return { text, linked: edits.map((e) => e.slug) }
}

const daysBetween = (a, b) => (Date.parse(b) - Date.parse(a)) / 86400000

export function formatEntry(slug, fm, date) {
  const [y, m, d] = date.split('-').map(Number)
  const title = String(fm.short_title || fm.title || slug).trim()
  const event = String(fm.event ?? '').trim()
  const location = String(fm.location ?? '').trim()
  let line = `**${d} ${MONTHS[m - 1]} ${y}**`
  if (event) line += ` · ${event}`
  if (location) line += ` — ${location}`
  const parts = [`### ${title}`, line]
  const description = String(fm.description ?? '').trim()
  if (description) parts.push('', description)
  parts.push('', `[[Presentations/${slug}|${LINK_TEXT}]]`)
  return parts.join('\n')
}

/** Add past entries for published pages the speaking page never links to. Pure. */
export function addMissing(text, pages, today) {
  const added = [], warnings = []
  const entries = [...text.matchAll(/^### .*$/gm)].map((m, i, all) => {
    const block = text.slice(m.index, all[i + 1]?.index ?? text.length)
    return { date: entryDate(block), linked: block.includes('[[Presentations/') }
  })
  const up = sectionBounds(text, UPCOMING)
  const upcomingDates = new Set(up ? splitEntries(text.slice(up.bodyStart, up.end)).map(entryDate).filter(Boolean) : [])

  for (const { slug, fm, date } of pages.sort((a, b) => a.date.localeCompare(b.date))) {
    if (text.includes(`[[Presentations/${slug}|`) || text.includes(`[[Presentations/${slug}]]`)) continue
    if (date > today || upcomingDates.has(date)) continue
    const near = entries.filter((e) => !e.linked && e.date && daysBetween(e.date, date) >= 0 && daysBetween(e.date, date) <= 14)
    if (near.length) {
      warnings.push(`Presentations/${slug} is not linked, and an unlinked entry dated ${near[0].date} may be the same talk; add the link by hand.`)
      continue
    }
    text = insertPast(text, formatEntry(slug, fm, date), date)
    added.push(slug)
  }
  return { text, added, warnings }
}

function loadPages() {
  return fs.readdirSync(DIR)
    .filter((f) => f.endsWith('.md') && f !== 'index.md')
    .map((f) => ({ slug: f.replace(/\.md$/, ''), data: matter(fs.readFileSync(path.join(DIR, f), 'utf8')).data }))
    .filter(({ data }) => data.draft === false && data.date)
    .map(({ slug, data }) => ({
      slug,
      fm: data,
      date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date).slice(0, 10),
    }))
}

function main() {
  const args = process.argv.slice(2)
  const check = args.includes('--check')
  const ti = args.indexOf('--today')
  const today = ti >= 0 ? args[ti + 1] : new Date().toISOString().slice(0, 10)

  const original = fs.readFileSync(PAGE, 'utf8')
  const step1 = moveFinished(original, today)
  const pages = loadPages()
  const step2 = addLinks(step1.text, pages)
  const step3 = addMissing(step2.text, pages, today)
  step2.text = step3.text

  for (const t of step1.moved) console.log(`${check ? 'Would move' : 'Moved'} to past: ${t}`)
  for (const s of step2.linked) console.log(`${check ? 'Would link' : 'Linked'}: Presentations/${s}`)
  for (const s of step3.added) console.log(`${check ? 'Would add' : 'Added'} to past: Presentations/${s}`)
  for (const w of step3.warnings) console.warn(`::warning file=${PAGE}::${w}`)
  if (step2.text === original) {
    console.log('Speaking page: upcoming and past talks are current.')
    return
  }
  if (check) process.exit(1)
  fs.writeFileSync(PAGE, step2.text)
}

if (import.meta.url === `file://${process.argv[1]}`) main()
