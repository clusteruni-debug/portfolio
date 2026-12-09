import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { formatViews, type WorkCard as WorkCardData } from '@/lib/studio-format'

interface Props {
  work: WorkCardData
  rank?: number
  /** Shelf card: episode + title, views only. */
  compact?: boolean
  /** Shown next to the count instead of the channel split (channel pages). */
  viewsNote?: string
}

export default function WorkCard({ work, rank, compact = false, viewsNote }: Props) {
  const heading = compact ? (work.episodeLabel ? `${work.episodeLabel} · ${work.title}` : work.title) : work.title
  const note = viewsNote ?? work.split
  return (
    <a href={work.href} target="_blank" rel="noopener noreferrer"
      aria-label={`${work.label} ${work.title}, 조회 ${formatViews(work.views)}. ${work.hrefChannel}에서 보기 (새 창)`}
      className="group flex flex-col gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus-ring)]">
      <div className="relative aspect-video overflow-hidden rounded-[10px] bg-black">
        {work.thumb ? (
          <Image src={work.thumb} alt={`${work.title} 장면`} fill sizes={compact ? '(max-width: 639px) 45vw, (max-width: 1023px) 30vw, 230px' : '(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 290px'} className="object-contain" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-1 px-4 text-center text-white/80">
            <span className="text-xs">{work.episodeLabel ?? work.label}</span>
            <span className={`line-clamp-2 break-keep font-semibold leading-snug text-white ${compact ? 'text-sm' : 'text-base'}`}>{work.title}</span>
          </div>
        )}
        {rank !== undefined && <span className="absolute left-2.5 top-2.5 rounded-md bg-black/75 px-2 py-0.5 text-[13px] font-bold tabular-nums text-white" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>{rank}</span>}
        {work.tool && !compact && <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/75 px-2 py-0.5 text-xs text-white/90">{work.tool}</span>}
      </div>
      {!compact && <span className="break-keep text-[13px] text-[var(--color-accent)]">{work.label}</span>}
      <h3 className={`flex items-start justify-between gap-2 break-keep font-semibold leading-snug tracking-tight transition-colors group-hover:text-[var(--color-accent)] ${compact ? 'text-[15px]' : 'text-[17px]'}`}>
        <span>{heading}</span>
        <ArrowUpRight size={compact ? 15 : 17} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--color-foreground-muted)] transition-colors group-hover:text-[var(--color-accent)]" />
      </h3>
      <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className={`font-bold tabular-nums ${compact ? 'text-[15px]' : 'text-xl'}`} style={{ fontFamily: 'var(--font-inter), sans-serif' }}>{formatViews(work.views)}</span>
        {!compact && note && <span className="text-[13px] text-[var(--color-foreground-muted)]">{note}</span>}
      </p>
    </a>
  )
}
