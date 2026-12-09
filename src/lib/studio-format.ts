/** Client-safe helpers for /studio (no data import, so client bundles stay small). */

export type SortKey = 'popular' | 'latest'

export interface WorkCard {
  id: string
  /** Series and episode ("염력 소녀 실사 참교육 5화"), or "단편". */
  label: string
  episodeLabel: string | null
  title: string
  thumb: string | null
  tool: string | null
  /** Total over the five channels, or one channel's views on a channel page. */
  views: number | null
  /** Top two channels, e.g. "인스타 256.6만 · 틱톡 4,279". */
  split: string
  href: string
  hrefChannel: string
  date: string
}

/** 2,573,768 → "257.4만"; under 10,000 → "4,279"; unknown → "집계 전". */
export function formatViews(n: number | null): string {
  if (n === null) return '집계 전'
  if (n >= 10000) return `${(n / 10000).toFixed(1)}만`
  return n.toLocaleString('en-US')
}

/** Splits a formatted count into number and unit for large type ("257.4", "만"). */
export function formatViewsParts(n: number): { value: string; unit: string } {
  const text = formatViews(n)
  return text.endsWith('만') ? { value: text.slice(0, -1), unit: '만' } : { value: text, unit: '' }
}

const byViews = (a: { views: number | null }, b: { views: number | null }) => (b.views ?? -1) - (a.views ?? -1)

export function sortCards(cards: WorkCard[], sort: SortKey): WorkCard[] {
  return [...cards].sort(sort === 'latest'
    ? (a, b) => b.date.localeCompare(a.date) || byViews(a, b)
    : byViews)
}
