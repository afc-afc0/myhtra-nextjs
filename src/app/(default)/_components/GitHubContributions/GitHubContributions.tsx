import { Card } from '@components/ui/Card/Card'
import { FlexContainer } from '@components/ui/Layout/FlexContainer/FlexContainer'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@components/ui/Tabs/Tabs'
import { Text, TextType } from '@components/ui/Text/Text'
import { RichText } from '@components/ui/Text/RichText'
import { githubSinceYear, githubUsername, links } from '../../_content/profile'
import { ExternalLink } from '../ExternalLink/ExternalLink'
import { Section } from '../Section/Section'

import styles from './GitHubContributions.module.css'

interface Day {
  date: string
  level: number
  weekday: number
  week: number
  label: string
}

interface Calendar {
  key: string
  // "the last year" or "2024", as GitHub words it
  period: string
  total: number
  days: Day[]
}

const LAST_YEAR = 'last'

// GitHub's public contribution calendar (the same HTML its profile page loads), cached for an hour.
// No query gives the last 12 months; `from`/`to` give one calendar year.
// Day ids are `contribution-day-component-<weekday>-<week>`; each has a matching <tool-tip> with the count.
// Attributes are read one by one, so a change in GitHub's attribute order doesn't empty the graph.
const getCalendar = async (key: string): Promise<Calendar | null> => {
  const query = key === LAST_YEAR ? '' : `?from=${key}-01-01&to=${key}-12-31`
  try {
    const res = await fetch(`https://github.com/users/${githubUsername}/contributions${query}`, { next: { revalidate: 3600 } })
    if (!res.ok) return null
    const html = await res.text()

    const labels = new Map(
      Array.from(html.matchAll(/for="(contribution-day-component-\d+-\d+)"[^>]*>([^<]*)<\/tool-tip>/g), (m) => [m[1], m[2].trim()])
    )
    const days = Array.from(html.matchAll(/<td\b[^>]*\bdata-date="[^"]*"[^>]*>/g), ([tag]) => toDay(tag, labels)).filter(
      (d): d is Day => d !== null
    )
    const heading = html.match(/([\d,]+)\s+contributions?\s+in\s+(the last year|\d{4})/)
    if (days.length === 0 || !heading) return null
    return { days, key, period: heading[2], total: Number(heading[1].replace(/,/g, '')) }
  } catch {
    return null
  }
}

const toDay = (tag: string, labels: Map<string, string>): Day | null => {
  const date = tag.match(/\bdata-date="([\d-]+)"/)?.[1]
  const id = tag.match(/\bid="(contribution-day-component-(\d+)-(\d+))"/)
  const level = tag.match(/\bdata-level="(\d)"/)?.[1]
  if (!date || !id || !level) return null
  return { date, label: labels.get(id[1]) ?? date, level: Number(level), week: Number(id[3]), weekday: Number(id[2]) }
}

const format = (n: number) => n.toLocaleString('en-US')

const Grid = ({ calendar }: { calendar: Calendar }) => (
  <div className={styles.scroll}>
    <div
      className={styles.grid}
      role="img"
      aria-label={`GitHub contributions in ${calendar.period}: ${format(calendar.total)}`}
    >
      {calendar.days.map((d) => (
        <span
          key={d.date}
          className={styles.day}
          data-level={d.level}
          style={{ gridColumn: d.week + 1, gridRow: d.weekday + 1 }}
          title={d.label}
        />
      ))}
    </div>
  </div>
)

// Renders nothing (heading included) when GitHub can't be reached.
export const GitHubContributions = async () => {
  const thisYear = new Date().getFullYear()
  const years = Array.from({ length: thisYear - githubSinceYear + 1 }, (_, i) => String(thisYear - i))
  const [lastYear, ...yearly] = await Promise.all([LAST_YEAR, ...years].map(getCalendar))
  if (!lastYear) return null

  // Years GitHub couldn't serve, or with no contributions, get no tab.
  const activeYears = yearly.filter((c): c is Calendar => c !== null && c.total > 0)
  const allTime = activeYears.reduce((sum, c) => sum + c.total, 0)
  const firstYear = activeYears.at(-1)?.key
  const calendars = [lastYear, ...activeYears]

  return (
    <Section id="github" title="GitHub contributions">
      <Card>
        {firstYear && <RichText text={`**${format(allTime)}** contributions since ${firstYear}`} />}
        <Tabs defaultValue={LAST_YEAR} className={styles.tabs}>
          <TabsList aria-label="Contribution period">
            {calendars.map((c) => (
              <TabsTrigger key={c.key} value={c.key}>
                {c.key === LAST_YEAR ? 'Last year' : c.key}
              </TabsTrigger>
            ))}
          </TabsList>
          {calendars.map((c) => (
            <TabsContent key={c.key} value={c.key} className={styles.panel}>
              <RichText text={`**${format(c.total)}** contributions in ${c.period}`} />
              <Grid calendar={c} />
            </TabsContent>
          ))}
        </Tabs>
        <FlexContainer flexDirection="row" width="100%" justifyContent="space-between" alignItems="center">
          <ExternalLink href={links.github} tapTarget>
            <Text type={TextType.LINK} text={`github.com/${githubUsername}`} fontSize="s" />
          </ExternalLink>
          <div className={styles.legend} aria-hidden>
            <Text text="Less" fontSize="xs" fontWeight="light" />
            {[0, 1, 2, 3, 4].map((l) => (
              <span key={l} className={styles.day} data-level={l} />
            ))}
            <Text text="More" fontSize="xs" fontWeight="light" />
          </div>
        </FlexContainer>
      </Card>
    </Section>
  )
}
