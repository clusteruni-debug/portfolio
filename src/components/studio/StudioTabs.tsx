import Link from 'next/link'

const TABS = [
  { href: '/studio', name: '작품' },
  { href: '/studio/series', name: '시리즈' },
  // 광고 작업 and 미디어킷 tabs return when they have content.
]

export default function StudioTabs({ current }: { current: '/studio' | '/studio/series' }) {
  return (
    <nav aria-label="보기" className="flex gap-7 border-b border-[var(--color-border)] text-base">
      {TABS.map((tab) => {
        const active = tab.href === current
        return (
          <Link key={tab.href} href={tab.href} aria-current={active ? 'page' : undefined}
            className={`-mb-px border-b-2 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)] ${active ? 'border-[var(--color-accent)] font-bold text-[var(--color-foreground)]' : 'border-transparent text-[var(--color-foreground-muted)] hover:text-[var(--color-foreground)]'}`}>
            {tab.name}
          </Link>
        )
      })}
    </nav>
  )
}
