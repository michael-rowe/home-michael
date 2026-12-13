/**
 * sync-podcasts-guest-list.mjs
 *
 * Adds a line to the "## As a guest" section of content/Podcasts/index.md for
 * every published podcast page with `role: guest` or `role: panel` that the
 * section does not already link to. New lines go under the right "### YYYY"
 * heading, in date order, newest first; existing lines are left as written.
 * The generated In Beta and SAAHE sections (role: host) are not touched.
 *
 * Runs in the deploy workflow before `quartz build`; in CI it edits only the
 * build's copy.
 *
 * Line format:
 *   - **2 September** · [[Podcasts/slug|Title]] · Show, with Host *(42 min)*
 *
 * Usage:
 *   node scripts/sync-podcasts-guest-list.mjs           # write missing lines
 *   node scripts/sync-podcasts-guest-list.mjs --check   # report only; exit 1 if any missing
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { insertEntry, parseDate } from './sync-presentations-index.mjs'

const DIR = 'content/Podcasts'
const INDEX = path.join(DIR, 'index.md')
const SECTION = '## As a guest'
const ROLES = new Set(['guest', 'panel'])
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December']

export function formatLine(slug, fm) {
  const date = parseDate(fm.date)
  const title = String(fm.short_title || fm.title || slug).trim()
  let line = `- **${date.d} ${MONTHS[date.m - 1]}** · [[Podcasts/${slug}|${title}]]`
  const show = String(fm.show ?? '').trim()
  const host = String(fm.host ?? '').trim()
  if (show) line += ` · ${show}${host ? `, with ${host}` : ''}`
  const duration = String(fm.duration ?? '').trim()
  if (duration) line += ` *(${duration})*`
  return line
}

/** Add the given pages to the guest section. Pure. pages = [{slug, fm}] */
export function syncGuestList(text, pages) {
  const start = text.indexOf(`\n${SECTION}\n`)
  if (start < 0) throw new Error(`No "${SECTION}" heading in ${INDEX}`)
  const bodyStart = start + SECTION.length + 2
  const next = text.indexOf('\n## ', bodyStart)
  const end = next < 0 ? text.length : next + 1
  let section = text.slice(bodyStart, end)

  const added = []
  for (const { slug, fm } of pages) {
    if (section.includes(`[[Podcasts/${slug}|`) || section.includes(`[[Podcasts/${slug}]]`)) continue
    const date = parseDate(fm.date)
    if (!date) continue
    const line = formatLine(slug, fm)
    section = insertEntry(section, { ...date, line }, '###')
    added.push(line)
  }
  if (!added.length) return { text, added }
  section = section.replace(/\n*$/, next < 0 ? '\n' : '\n\n')
  return { text: text.slice(0, bodyStart) + section + text.slice(end), added }
}

function loadPages() {
  return fs.readdirSync(DIR)
    .filter((f) => f.endsWith('.md') && f !== 'index.md')
    .map((f) => ({ slug: f.replace(/\.md$/, ''), fm: matter(fs.readFileSync(path.join(DIR, f), 'utf8')).data }))
    .filter(({ fm }) => fm.draft === false && ROLES.has(String(fm.role ?? '').trim()))
}

function main() {
  const check = process.argv.includes('--check')
  const original = fs.readFileSync(INDEX, 'utf8')
  const pages = loadPages()
  for (const { slug, fm } of pages) {
    if (!parseDate(fm.date)) console.error(`::error file=${DIR}/${slug}.md::No usable date; not added to the guest list.`)
  }
  const { text, added } = syncGuestList(original, pages)
  if (!added.length) {
    console.log('Podcasts guest list: every published guest appearance is listed.')
    return
  }
  for (const line of added) console.log(`${check ? 'Missing' : 'Adding'}: ${line}`)
  if (check) process.exit(1)
  fs.writeFileSync(INDEX, text)
}

if (import.meta.url === `file://${process.argv[1]}`) main()
