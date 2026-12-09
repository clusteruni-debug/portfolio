import type { Metadata } from 'next'
import { ChevronDown } from 'lucide-react'
import StudioHeader from '@/components/studio/StudioHeader'
import StudioTabs from '@/components/studio/StudioTabs'
import WorkCard from '@/components/studio/WorkCard'
import { asOfLabel, formatViews, getSeriesShelves } from '@/lib/studio'

export const metadata: Metadata = {
  title: '시리즈 · 람쥐썬더 · AI 숏드라마',
  description: '람쥐썬더의 AI 숏드라마 시리즈: 염력 소녀 실사 참교육, 국밥집 알바, 저승사자 전학생, 수호천사와 그 밖의 시리즈를 시리즈별 누적 조회수와 함께 모았습니다.',
}

const SHOWN = 5
const grid = 'grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5'

export default function StudioSeriesPage() {
  const shelves = getSeriesShelves()
  return (
    <>
      <StudioHeader />
      <div className="flex flex-col gap-12">
        <StudioTabs current="/studio/series" />
        <h1 className="sr-only">시리즈</h1>
        {shelves.map((shelf) => (
          <section key={shelf.name} aria-label={shelf.name} className="flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                <h2 className="break-keep text-[1.5rem] font-bold sm:text-[1.625rem]">{shelf.name}</h2>
                <span className="text-sm text-[var(--color-foreground-muted)]">{shelf.tool ? `${shelf.tool} · ` : ''}{shelf.count}편</span>
              </div>
              <p className="flex items-baseline gap-2">
                <span className="text-[1.75rem] font-bold tabular-nums" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>{formatViews(shelf.total)}</span>
                <span className="text-sm text-[var(--color-foreground-muted)]">시리즈 누적</span>
              </p>
            </div>
            {shelf.pitch && <p className="-mt-2 break-keep text-[15px] text-[var(--color-foreground-muted)]">{shelf.pitch}</p>}
            <div className={grid}>
              {shelf.episodes.slice(0, SHOWN).map((work) => <WorkCard key={work.id} work={work} compact />)}
            </div>
            {shelf.episodes.length > SHOWN && (
              <details className="group/more">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-[var(--color-border)] px-5 text-sm transition-colors hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)] [&::-webkit-details-marker]:hidden">
                  나머지 {shelf.episodes.length - SHOWN}편 <ChevronDown size={15} aria-hidden="true" className="group-open/more:rotate-180" />
                </summary>
                <div className={`${grid} mt-6`}>
                  {shelf.episodes.slice(SHOWN).map((work) => <WorkCard key={work.id} work={work} compact />)}
                </div>
              </details>
            )}
          </section>
        ))}
        <p className="text-[13px] text-[var(--color-foreground-muted)]">{asOfLabel()}. 일부 숫자는 게시 48시간 값이라 실제보다 작아요.</p>
      </div>
    </>
  )
}
