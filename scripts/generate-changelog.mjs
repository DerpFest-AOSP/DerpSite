import fs from 'node:fs'
import path from 'node:path'

const ORG = 'DerpFest-AOSP'
const MANIFEST_URL =
  'https://raw.githubusercontent.com/DerpFest-AOSP/android_manifest/17/snippets/derp.xml'
const DEFAULT_BRANCH = '17'
const TIME_ZONE = 'Europe/Berlin'
const ROOT = path.resolve(import.meta.dirname, '..')
const MANUAL_PATH = path.join(ROOT, 'src/data/changelog.js')
const OUT_PATH = path.join(ROOT, 'src/data/changelog.generated.json')
const SITEMAP_PATH = path.join(ROOT, 'public/sitemap.xml')

const token = process.env.GITHUB_TOKEN || ''
const includeToday = process.env.INCLUDE_TODAY === '1' || process.argv.includes('--today')

function berlinDate(date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

function addDays(isoDate, days) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10)
}

function berlinStart(isoDate) {
  const guess = new Date(`${isoDate}T00:00:00Z`)
  for (let hour = -14; hour <= 14; hour += 1) {
    const instant = new Date(guess.getTime() + hour * 60 * 60 * 1000)
    const previous = new Date(instant.getTime() - 1000)
    if (berlinDate(instant) === isoDate && berlinDate(previous) !== isoDate) return instant
  }
  return guess
}

function manualDates() {
  const source = fs.readFileSync(MANUAL_PATH, 'utf8')
  return [...source.matchAll(/date: '(\d{4}-\d{2}-\d{2})'/g)].map((match) => match[1])
}

function labelFor(project) {
  const app = project.name.match(/^android_packages_apps_(.+)$/)
  if (app) return app[1]
  const other = project.name.match(/^android_packages_(?:providers|services|modules)_(.+)$/)
  if (other) return other[1]
  return project.path
}

function projectsFromManifest(xml) {
  const projects = []
  for (const match of xml.matchAll(/<project\b([^>]*)>/g)) {
    const tag = match[1]
    const attr = (name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? null
    if (attr('remote') !== 'derp') continue
    const name = attr('name')
    const projectPath = attr('path')
    if (!name || !projectPath) continue
    projects.push({
      name,
      path: projectPath,
      branch: attr('revision') || DEFAULT_BRANCH,
      label: labelFor({ name, path: projectPath }),
    })
  }
  return projects
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function github(url, attempt = 0) {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'derpfest-changelog',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
  if (response.status === 404) return []
  if ([403, 429, 500, 502, 503, 504].includes(response.status) && attempt < 6) {
    const retryAfter = Number(response.headers.get('retry-after'))
    const wait = Number.isFinite(retryAfter) && retryAfter > 0
      ? Math.min(retryAfter, 90) * 1000
      : Math.min(2000 * 2 ** attempt, 60000)
    console.log(`GitHub returned ${response.status}, retrying in ${Math.round(wait / 1000)}s`)
    await sleep(wait)
    return github(url, attempt + 1)
  }
  if (!response.ok) {
    const body = await response.text()
    throw new Error(`${response.status} ${url}\n${body.slice(0, 300)}`)
  }
  const data = await response.json()
  if (!Array.isArray(data)) {
    const message = data?.message || JSON.stringify(data)
    throw new Error(`Unexpected response from ${url}: ${String(message).slice(0, 300)}`)
  }
  const next = (response.headers.get('link') || '').match(/<([^>]+)>;\s*rel="next"/)?.[1]
  if (!next) return data
  await sleep(300)
  return data.concat(await github(next))
}

function isMerge(commit) {
  if ((commit.parents || []).length > 1) return true
  return /^Merge (pull request|branch|tag|remote-tracking)\b/i.test(commit.commit.message)
}

function changeLine(project, subject) {
  const clean = subject.replace(/\s+/g, ' ').trim()
  if (!clean) return null
  if (/^[A-Za-z][\w/-]*:\s+\S/.test(clean)) return clean
  return `${project.label}: ${clean}`
}

function updateSitemap(newest) {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8')
  const updated = xml.replace(
    /(<loc>https:\/\/derpfest\.org\/changelog<\/loc>\s*<lastmod>)[^<]+(<\/lastmod>)/,
    `$1${newest}$2`,
  )
  if (updated === xml) throw new Error('Could not find the changelog entry in public/sitemap.xml')
  fs.writeFileSync(SITEMAP_PATH, updated)
}

async function main() {
  const written = manualDates()
  if (written.length === 0) throw new Error('No hand-written changelog dates found')
  const latestManual = [...written].sort().at(-1)
  const sinceDate = addDays(latestManual, 1)
  const today = berlinDate(new Date())
  const until = includeToday ? null : berlinStart(today)
  const since = berlinStart(sinceDate)

  if (!includeToday && since >= until) {
    console.log(`Nothing to collect. Hand-written changelog already covers ${latestManual}.`)
    return
  }

  console.log(
    `Collecting ${ORG} commits from ${since.toISOString()} until ${until ? until.toISOString() : 'now'}`,
  )

  const xml = await (await fetch(MANIFEST_URL)).text()
  const projects = projectsFromManifest(xml)
  console.log(`${projects.length} tracked repositories`)

  const byDate = new Map()
  for (const project of projects) {
    const untilQuery = until ? `&until=${encodeURIComponent(until.toISOString())}` : ''
    const url =
      `https://api.github.com/repos/${ORG}/${project.name}/commits` +
      `?sha=${encodeURIComponent(project.branch)}` +
      `&since=${encodeURIComponent(since.toISOString())}${untilQuery}&per_page=100`
    const commits = await github(url)
    await sleep(250)
    let kept = 0
    for (const commit of commits) {
      if (!commit?.commit || isMerge(commit)) continue
      const when = new Date(commit.commit.committer?.date || commit.commit.author?.date)
      if (Number.isNaN(when.getTime())) continue
      if (when < since || (until && when >= until)) continue
      const line = changeLine(project, commit.commit.message.split('\n')[0])
      if (!line) continue
      const date = berlinDate(when)
      if (written.includes(date)) continue
      if (!byDate.has(date)) byDate.set(date, [])
      byDate.get(date).push({ line, time: when.getTime() })
      kept += 1
    }
    if (kept > 0) console.log(`  ${project.name}: ${kept}`)
  }

  const days = [...byDate.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([date, entries]) => {
      const seen = new Set()
      const changes = entries
        .sort((a, b) => b.time - a.time)
        .map((entry) => entry.line)
        .filter((line) => (seen.has(line) ? false : seen.add(line)))
      return { date, source: 'commits', changes }
    })

  const previous = fs.existsSync(OUT_PATH) ? JSON.parse(fs.readFileSync(OUT_PATH, 'utf8')) : {}
  if (JSON.stringify(previous.days || []) === JSON.stringify(days)) {
    console.log('No changelog changes.')
    return
  }

  fs.writeFileSync(
    OUT_PATH,
    `${JSON.stringify({ since: sinceDate, generatedAt: new Date().toISOString(), days }, null, 2)}\n`,
  )
  console.log(`Wrote ${days.length} day(s) to ${path.relative(ROOT, OUT_PATH)}`)

  const newest = days[0]?.date
  if (newest && newest > latestManual) updateSitemap(newest)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
