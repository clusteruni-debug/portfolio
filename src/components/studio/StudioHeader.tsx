import Link from 'next/link'
import { CONTACT_URL, STUDIO_NAME, STUDIO_TAGLINE } from '@/lib/studio'

/** Brand header for /studio. On the main page the name is the h1; elsewhere it links back. */
export default function StudioHeader({ isHome = false }: { isHome?: boolean }) {
  const name = <span className="text-[1.6rem] font-bold leading-tight tracking-[-0.01em] sm:text-[1.75rem]" style={{ fontFamily: 'var(--font-inter), var(--font-noto-sans-kr), sans-serif' }}>{STUDIO_NAME}</span>
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-6">
      <div className="flex min-w-0 items-center gap-4">
        <div aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[22px] font-bold text-[var(--color-accent)]">람</div>
        <div className="min-w-0">
          {isHome ? <h1>{name}</h1> : (
            <Link href="/studio" className="rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)] hover:text-[var(--color-accent)]">{name}</Link>
          )}
          <p className="mt-1 break-keep text-[15px] leading-snug text-[var(--color-foreground-muted)]">{STUDIO_TAGLINE}</p>
        </div>
      </div>
      <nav aria-label="문의" className="flex gap-2.5">
        {/* 미디어킷 button returns when the kit has content. */}
        <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-full bg-[var(--color-accent)] px-5 text-[15px] font-bold text-[var(--color-background)] transition-colors hover:bg-[var(--color-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]">
          광고 문의<span className="sr-only"> (X 프로필, 새 창)</span>
        </a>
      </nav>
    </header>
  )
}
