import type { Metadata } from 'next'
import Link from 'next/link'
import StudioHeader from '@/components/studio/StudioHeader'
import StudioTabs from '@/components/studio/StudioTabs'
import WorksGrid from '@/components/studio/WorksGrid'
import { asOfLabel, formatViews, formatViewsParts, getChannels, getTotals, getWorkCards } from '@/lib/studio'

export const metadata: Metadata = {
  title: '람쥐썬더 · AI 숏드라마',
  description: 'AI 숏드라마를 만드는 크리에이터 람쥐썬더. 인스타그램, 유튜브, X, 스레드, 틱톡 다섯 채널의 조회수와 작품.',
}

const num = { fontFamily: 'var(--font-inter), sans-serif' }

function BigNumber({ label, n, unit, size }: { label: string; n: number | string; unit: string; size: 'xl' | 'lg' }) {
  const parts = typeof n === 'number' ? formatViewsParts(n) : { value: n, unit: '' }
  return (
    <div>
      <p className="mb-1.5 text-[15px] text-[var(--color-foreground-muted)]">{label}</p>
      <p className={`font-bold leading-none tabular-nums ${size === 'xl' ? 'text-[3.5rem] tracking-[-0.03em] sm:text-[4.5rem]' : 'text-[2.5rem]'}`} style={num}>
        {parts.value}<span className={size === 'xl' ? 'text-[2rem] sm:text-[2.5rem]' : 'text-[1.375rem]'}>{parts.unit || unit}</span>
      </p>
    </div>
  )
}

export default function StudioPage() {
  const totals = getTotals()
  const channels = getChannels()
  return (
    <>
      <StudioHeader isHome />

      <section aria-label="전체 숫자" className="flex flex-wrap items-end gap-x-12 gap-y-6">
        <BigNumber label="다섯 채널 누적 조회수" n={totals.totalViews} unit="" size="xl" />
        <BigNumber label="작품" n={String(totals.workCount)} unit="편" size="lg" />
        <BigNumber label="한 편 최고" n={totals.best.views} unit="" size="lg" />
        <p className="mb-1 min-w-0 flex-[1_1_260px] break-keep text-sm leading-relaxed text-[var(--color-foreground-muted)]">
          「{totals.best.title}」 한 편이 {totals.best.channel}에서 {formatViews(totals.best.channelViews)} 회. {asOfLabel()}, 일부 채널은 게시 48시간 값.
        </p>
      </section>

      <section aria-label="채널" className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {channels.map((channel) => (
          <Link key={channel.slug} href={`/studio/${channel.slug}`}
            className="flex flex-col gap-2.5 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors sm:p-5 hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]">
            <span className="flex flex-wrap items-baseline justify-between gap-x-2">
              <span className="text-base font-bold">{channel.name}</span>
              <span className="text-[13px] text-[var(--color-foreground-muted)]">{channel.handle}</span>
            </span>
            <span className="text-[1.625rem] font-bold leading-tight tabular-nums sm:text-[2rem]" style={num}>{formatViews(channel.views)}</span>
            <span className="text-[13px] text-[var(--color-foreground-muted)]">
              누적 조회{channel.followers !== null && ` · ${channel.followerLabel} ${channel.followers.toLocaleString('en-US')}`}
            </span>
            {channel.top && (
              <span className="mt-auto break-keep border-t border-[var(--color-border)] pt-2.5 text-[13px] text-[var(--color-foreground-muted)]">
                대표작 <span className="text-[var(--color-foreground)]">{channel.top.title}</span> {formatViews(channel.top.views)}
              </span>
            )}
          </Link>
        ))}
      </section>

      <div className="flex flex-col gap-6">
        <StudioTabs current="/studio" />
        <WorksGrid works={getWorkCards()} sortable label="작품" />
      </div>
    </>
  )
}
