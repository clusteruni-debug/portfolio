import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import StudioHeader from '@/components/studio/StudioHeader'
import WorksGrid from '@/components/studio/WorksGrid'
import { asOfLabel, channelSlugs, formatViews, getChannelBySlug, getChannelCards, getChannels } from '@/lib/studio'

// Unknown slugs render on demand and call notFound(), so the 404 is served with the
// real /studio path (the prerendered global 404 would hydrate against the blog header).
export function generateStaticParams() {
  return channelSlugs.map((channel) => ({ channel }))
}

export async function generateMetadata({ params }: { params: Promise<{ channel: string }> }): Promise<Metadata> {
  const channel = getChannelBySlug((await params).channel)
  if (!channel) return {}
  return {
    title: `${channel.name} ${channel.handle} · 람쥐썬더 · AI 숏드라마`,
    description: `람쥐썬더의 ${channel.name} 채널 ${channel.handle}: 누적 조회 ${formatViews(channel.views)}, 이 채널에서 많이 본 작품.`,
  }
}

const num = { fontFamily: 'var(--font-inter), sans-serif' }
const panel = 'min-w-0 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6'

export default async function StudioChannelPage({ params }: { params: Promise<{ channel: string }> }) {
  const channel = getChannelBySlug((await params).channel)
  if (!channel) notFound()
  const works = getChannelCards(channel.code)

  return (
    <>
      <StudioHeader />

      <nav aria-label="채널" className="flex flex-wrap gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
        {getChannels().map((item) => {
          const active = item.slug === channel.slug
          return (
            <Link key={item.slug} href={`/studio/${item.slug}`} aria-current={active ? 'page' : undefined}
              className={`min-h-11 rounded-xl px-4 py-2.5 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)] sm:px-5 ${active ? 'bg-[var(--color-foreground)] font-bold text-[var(--color-background)]' : 'text-[var(--color-foreground-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-foreground)]'}`}>
              {item.name} <span className="text-[13px] tabular-nums">{formatViews(item.views)}</span>
            </Link>
          )
        })}
      </nav>

      <section aria-label={`${channel.name} 숫자`} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className={`${panel} flex flex-col gap-1.5`}>
          <span className="text-sm text-[var(--color-foreground-muted)]">{channel.handle}</span>
          <h1 className="text-[1.375rem] font-bold">{channel.name}</h1>
          <a href={channel.profileUrl} target="_blank" rel="noopener noreferrer"
            className="mt-1.5 inline-flex w-fit items-center gap-1 rounded text-sm text-[var(--color-accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]">
            채널 열기 <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (새 창)</span>
          </a>
        </div>
        <div className={panel}>
          <p className="mb-2 text-sm text-[var(--color-foreground-muted)]">누적 조회수</p>
          <p className="text-[2rem] font-bold leading-none tabular-nums sm:text-[2.75rem]" style={num}>{formatViews(channel.views)}</p>
        </div>
        <div className={panel}>
          <p className="mb-2 text-sm text-[var(--color-foreground-muted)]">{channel.followerLabel}</p>
          <p className="text-[2rem] font-bold leading-none tabular-nums sm:text-[2.75rem]" style={num}>
            {channel.followers !== null ? channel.followers.toLocaleString('en-US') : <><span aria-hidden="true">—</span><span className="sr-only">아직 확인하지 않음</span></>}
          </p>
        </div>
        <div className={panel}>
          <p className="mb-2 text-sm text-[var(--color-foreground-muted)]">게시한 작품</p>
          <p className="text-[2rem] font-bold leading-none tabular-nums sm:text-[2.75rem]" style={num}>{channel.workCount}<span className="text-[1.375rem]">편</span></p>
        </div>
      </section>

      <div className="flex flex-col gap-6">
        <h2 className="text-[1.375rem] font-semibold">{channel.name}에서 많이 본 작품</h2>
        <WorksGrid works={works} initial={12} viewsNote="이 채널 조회수" label={`${channel.name} 작품`} />
      </div>

      <p className="text-[13px] text-[var(--color-foreground-muted)]">{asOfLabel()}. 일부 숫자는 게시 48시간 값이라 실제보다 작아요.</p>
    </>
  )
}
