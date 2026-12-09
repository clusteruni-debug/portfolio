import Link from 'next/link'

export default function StudioNotFound() {
  return (
    <section className="py-24 text-center">
      <h1 className="mb-4 text-6xl font-bold text-[var(--color-foreground-muted)]">404</h1>
      <p className="mb-6 text-lg text-[var(--color-foreground-muted)]">페이지를 찾을 수 없습니다</p>
      <Link href="/studio"
        className="inline-flex min-h-11 items-center rounded-full bg-[var(--color-foreground)] px-5 text-sm font-semibold text-[var(--color-background)] transition-colors hover:bg-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]">
        람쥐썬더 작품 보기
      </Link>
    </section>
  )
}
