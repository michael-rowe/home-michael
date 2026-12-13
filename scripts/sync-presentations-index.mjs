/**
 * sync-presentations-index.mjs
 *
 * Adds a line to content/Presentations/index.md for every published
 * presentation page (draft: false) that the index does not already link to.
 * Lines already in the index, including talks without their own page, are
 * left exactly as written. New lines go under the right year heading, in
 * date order, newest first.
 *
 * Runs in the deploy workflow before `quartz build`, so the live index always
 * lists every published talk. In CI it edits only the build's copy.
 *
 * Link text comes from `short_title` if set, otherwise `title`. A title with a
 * colon and no short_title gets a warning, because titles often carry the
 * event after the colon ("Making sense of AI: MACP webinar").
 *
 * Usage:
 *   node scripts/sync-presentations-index.mjs           # write missing lines
 *   node scripts/sync-presentations-index.mjs --check   # report only; exit 1 if any missing
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const DIR = 'content/Presentations'
const INDEX = path.join(DIR, 'index.md')

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December']

// gray-matter turns an unquoted YYYY-MM-DD into a Date (UTC midnight).
export function parseDate(value) {
  if (value instanceof Date) return { y: value.getUTCFullYear(), m: value.getUTCMonth() + 1, d: value.getUTCDate() }
  const match = String(value ?? '').match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!match) return null
  return { y: +match[1], m: +match[2], d: +match[3] }
}

export function formatLine(slug, fm) {
  const date = parseDate(fm.date)
  const text = String(fm.short_title || fm.title || slug).trim()
  let line = `- **${date.d} ${MONTHS[date.m - 1]}** · [[Presentations/${slug}|${text}]]`
  const event = String(fm.event ?? '').trim()
  const location = String(fm.location ?? '').trim()
  if (event) line += ` · ${event}`
  if (location) line += ` — ${location}`
  if (fm.presentation_type) line += ` *(${String(fm.presentation_type).trim()})*`
  return line
}

// Month and day of an existing index line, for ordering. Null if unparseable.
function lineKey(line) {
  const match = line.match(/^- \*\*(\d{1,2}) (\w+)\*\*/)
  if (!match) return null
  const m = MONTHS.indexOf(match[2])
  return m < 0 ? null : (m + 1) * 100 + +match[1]
}

/**
 * Insert one entry into a year-by-year list. Pure: returns the new text.
 * entry = { y, m, d, line }; level is the year heading's hashes ('##', '###').
 * Also used by sync-podcasts-guest-list.mjs.
 */
export function insertEntry(text, entry, level = '##') {
  const lines = text.split('\n')
  const key = entry.m * 100 + entry.d
  const headingRe = new RegExp(`^${level} (\\d{4})\\s*$`)
  const isHeading = (l) => /^#{1,6} /.test(l) && l.split(' ')[0].length <= level.length

  let headingIdx = lines.findIndex((l) => l.match(headingRe)?.[1] === String(entry.y))

  if (headingIdx < 0) {
    // New year: place the heading before the first older year, else at the end.
    let at = lines.findIndex((l) => {
      const m = l.match(headingRe)
      return m && +m[1] < entry.y
    })
    const block = [`${level} ${entry.y}`, '', entry.line, '']
    if (at < 0) {
      while (lines.length && lines[lines.length - 1] === '') lines.pop()
      lines.push('', ...block)
    } else {
      lines.splice(at, 0, ...block)
    }
    return lines.join('\n')
  }

  // Existing year: walk its list, insert before the first older line.
  let i = headingIdx + 1
  while (i < lines.length && lines[i].trim() === '') i++
  let insertAt = -1
  let lastItem = -1
  for (; i < lines.length && !isHeading(lines[i]); i++) {
    const k = lineKey(lines[i])
    if (k === null) continue
    lastItem = i
    if (k < key) { insertAt = i; break }
  }
  if (insertAt < 0) insertAt = lastItem >= 0 ? lastItem + 1 : headingIdx + 2
  lines.splice(insertAt, 0, entry.line)
  return lines.join('\n')
}

export function findMissing(indexText, pages) {
  return pages.filter(({ slug }) => !indexText.includes(`[[Presentations/${slug}|`) && !indexText.includes(`[[Presentations/${slug}]]`))
}

function loadPages() {
  const pages = []
  for (const file of fs.readdirSync(DIR)) {
    if (!file.endsWith('.md') || file === 'index.md') continue
    const { data } = matter(fs.readFileSync(path.join(DIR, file), 'utf8'))
    if (data.draft !== false) continue
    pages.push({ slug: file.replace(/\.md$/, ''), fm: data })
  }
  return pages
}

function main() {
  const check = process.argv.includes('--check')
  let text = fs.readFileSync(INDEX, 'utf8')
  const missing = findMissing(text, loadPages())

  if (missing.length === 0) {
    console.log('Presentations index: every published talk is listed.')
    return
  }

  let problems = 0
  for (const { slug, fm } of missing) {
    const date = parseDate(fm.date)
    if (!date) {
      console.error(`::error file=${DIR}/${slug}.md::No usable date; not added to the presentations index.`)
      problems++
      continue
    }
    if (!fm.short_title && String(fm.title ?? '').includes(':')) {
      console.warn(`::warning file=${DIR}/${slug}.md::Title has a colon and no short_title; the index uses the full title.`)
    }
    const line = formatLine(slug, fm)
    console.log(`${check ? 'Missing' : 'Adding'}: ${line}`)
    text = insertEntry(text, { ...date, line })
  }

  if (check) process.exit(1)
  fs.writeFileSync(INDEX, text)
  if (problems) process.exit(1)
}

if (import.meta.url === `file://${process.argv[1]}`) main()
