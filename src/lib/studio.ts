/**
 * Data for the /studio brand storefront.
 *
 * Source: src/data/studio-works.json, built by scripts/build-studio-data.py from
 * docs/storefront-mockups/data/works.json (ai-video-hustle POSTING-LEDGER, the
 * Domo views table and a read of the YouTube channel). The SNS pane refreshes
 * those numbers; rerun the script to update this page. Views are per-post reads
 * at different dates, not one snapshot. Pure functions, no network.
 */
import raw from '@/data/studio-works.json'
import { formatViews, sortCards, type WorkCard } from '@/lib/studio-format'

export { formatViews, formatViewsParts, sortCards, type SortKey, type WorkCard } from '@/lib/studio-format'

type ChannelCode = 'RZ-IG' | 'YT' | 'X' | 'TH' | 'TT'

interface RawPost { ch: string; url: string; views: number | null }
interface RawWork {
  id: string
  title: string
  series: string | null
  episode: number | null
  tool: string
  date: string
  total: number | null
  thumb: string | null
  posts: RawPost[]
}
interface RawChannel { account: string; views: number; followers: number | null }
interface StudioData { generated: string; channels: Record<ChannelCode, RawChannel>; works: RawWork[] }

const data = raw as unknown as StudioData

/** 광고 문의 mail (user 2026-12-09: "문의메일응 clusteruni@gmail.com"); change here only. */
export const CONTACT_EMAIL = 'clusteruni@gmail.com'
export const CONTACT_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('[광고 문의] 람쥐썬더 협업 제안')}`

export const STUDIO_NAME = '람쥐썬더'
export const STUDIO_TAGLINE = 'AI 숏드라마를 만드는 크리에이터'

const CHANNEL_META: Record<ChannelCode, { slug: string; name: string; short: string; profileUrl: string; followerLabel: string }> = {
  'RZ-IG': { slug: 'instagram', name: '인스타그램', short: '인스타', profileUrl: 'https://www.instagram.com/ramz_td.ai/', followerLabel: '팔로워' },
  YT: { slug: 'youtube', name: '유튜브', short: '유튜브', profileUrl: 'https://www.youtube.com/@ramz_ai_short', followerLabel: '구독자' },
  X: { slug: 'x', name: 'X', short: 'X', profileUrl: 'https://x.com/ramztd', followerLabel: '팔로워' },
  TH: { slug: 'threads', name: '스레드', short: '스레드', profileUrl: 'https://www.threads.com/@ramg_td', followerLabel: '팔로워' },
  TT: { slug: 'tiktok', name: '틱톡', short: '틱톡', profileUrl: 'https://www.tiktok.com/@ramgtd_', followerLabel: '팔로워' },
}
const CHANNEL_CODES = Object.keys(CHANNEL_META) as ChannelCode[]

const TOOL_NAMES: Record<string, string> = {
  Domo: 'DomoAI', Pollo: 'Pollo AI', Cuddler: 'Cuddler', Newtake: 'Newtake', Dreamina: 'Dreamina',
}

/** One-line series descriptions, only where the approved mock-up has one. */
const SERIES_PITCH: Record<string, string> = {
  '염력 소녀 실사 참교육': '갑질하는 사람을 염력으로 혼내 주는 소녀. 영화관, 지하철, 시장, 미용실까지.',
  '국밥집 알바': '국밥집 알바생에게 숨겨진 정체. 유튜브 숏츠에서 두 편이 25만 회를 넘었어요.',
  '저승사자 전학생': '저승사자가 고등학교에 전학을 왔다.',
  '수호천사': '위험한 순간마다 나타나는 수호천사.',
}

export interface ChannelSummary {
  code: ChannelCode
  slug: string
  name: string
  handle: string
  profileUrl: string
  views: number
  followers: number | null
  followerLabel: string
  workCount: number
  top: { title: string; views: number } | null
}

export function asOfLabel(): string {
  const [y, m, d] = data.generated.split('-').map(Number)
  return `${y}년 ${m}월 ${d}일 기준`
}

/** "염력 소녀 … 5화 「영화관 민폐」" → "영화관 민폐"; "5화 벌레" → "벌레"; "저승사자 전학생 1화" → "저승사자 전학생". */
function shortTitle(title: string): string {
  const quoted = title.match(/「(.+?)」/)
  if (quoted) return quoted[1]
  const stripped = title.replace(/^\d+화\s+/, '').replace(/\s+\d+화$/, '').trim()
  return stripped || title
}

function channelViews(work: RawWork) {
  const byChannel = new Map<ChannelCode, { views: number | null; url: string; best: number }>()
  for (const post of work.posts) {
    const code = post.ch as ChannelCode
    if (!CHANNEL_META[code]) continue
    const entry = byChannel.get(code) ?? { views: null, url: post.url, best: -1 }
    if (post.views !== null) {
      entry.views = (entry.views ?? 0) + post.views
      if (post.views > entry.best) { entry.best = post.views; entry.url = post.url }
    }
    byChannel.set(code, entry)
  }
  return [...byChannel.entries()]
    .map(([code, entry]) => ({ code, views: entry.views, url: entry.url }))
    .sort((a, b) => (b.views ?? -1) - (a.views ?? -1))
}

function toCard(work: RawWork, channel?: ChannelCode): WorkCard {
  const split = channelViews(work)
  const link = (channel ? split.find((item) => item.code === channel) : split[0]) ?? split[0]
  const episodeLabel = work.episode ? `${work.episode}화` : null
  return {
    id: work.id,
    label: work.series ? `${work.series}${episodeLabel ? ` ${episodeLabel}` : ''}` : '단편',
    episodeLabel,
    title: shortTitle(work.title),
    thumb: work.thumb,
    tool: TOOL_NAMES[work.tool] ?? null,
    views: channel ? link.views : work.total,
    split: split.filter((item) => item.views !== null).slice(0, 2)
      .map((item) => `${CHANNEL_META[item.code].short} ${formatViews(item.views)}`).join(' · '),
    href: link.url,
    hrefChannel: CHANNEL_META[link.code].name,
    date: work.date,
  }
}

/** All works, by total views across the five channels. */
export function getWorkCards(): WorkCard[] {
  return sortCards(data.works.map((work) => toCard(work)), 'popular')
}

export function getChannels(): ChannelSummary[] {
  return CHANNEL_CODES.map((code) => {
    const meta = CHANNEL_META[code]
    const cards = getChannelCards(code)
    const top = cards.find((card) => card.views !== null)
    return {
      code, slug: meta.slug, name: meta.name, handle: data.channels[code].account, profileUrl: meta.profileUrl,
      views: data.channels[code].views, followers: data.channels[code].followers, followerLabel: meta.followerLabel,
      workCount: cards.length, top: top && top.views !== null ? { title: top.title, views: top.views } : null,
    }
  }).sort((a, b) => b.views - a.views)
}

export function getChannelBySlug(slug: string): ChannelSummary | undefined {
  return getChannels().find((channel) => channel.slug === slug)
}

export const channelSlugs = CHANNEL_CODES.map((code) => CHANNEL_META[code].slug)

/** One channel's works, by that channel's views. */
export function getChannelCards(code: ChannelCode): WorkCard[] {
  return sortCards(data.works.filter((work) => work.posts.some((post) => post.ch === code)).map((work) => toCard(work, code)), 'popular')
}

export function getTotals() {
  const cards = getWorkCards()
  const best = cards[0]
  const bestChannel = channelViews(data.works.find((work) => work.id === best.id)!)[0]
  return {
    totalViews: CHANNEL_CODES.reduce((sum, code) => sum + data.channels[code].views, 0),
    workCount: data.works.length,
    best: { title: best.title, views: best.views ?? 0, channel: CHANNEL_META[bestChannel.code].name, channelViews: bestChannel.views ?? 0 },
  }
}

export interface SeriesShelf {
  name: string
  tool: string | null
  count: number
  total: number
  pitch: string | null
  episodes: WorkCard[]
}

/** Series with at least two videos, by series total. */
export function getSeriesShelves(): SeriesShelf[] {
  const groups = new Map<string, RawWork[]>()
  for (const work of data.works) {
    if (!work.series) continue
    groups.set(work.series, [...(groups.get(work.series) ?? []), work])
  }
  return [...groups.entries()]
    .filter(([, works]) => works.length >= 2)
    .map(([name, works]) => {
      const toolCounts = new Map<string, number>()
      for (const work of works) {
        const tool = TOOL_NAMES[work.tool]
        if (tool) toolCounts.set(tool, (toolCounts.get(tool) ?? 0) + 1)
      }
      const tool = [...toolCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null
      return {
        name, tool, count: works.length,
        total: works.reduce((sum, work) => sum + (work.total ?? 0), 0),
        pitch: SERIES_PITCH[name] ?? null,
        episodes: sortCards(works.map((work) => toCard(work)), 'popular'),
      }
    })
    .sort((a, b) => b.total - a.total)
}
