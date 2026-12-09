'use client'

import { useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { sortCards, type SortKey, type WorkCard as WorkCardData } from '@/lib/studio-format'
import WorkCard from './WorkCard'

const SORTS: { id: SortKey; name: string }[] = [
  { id: 'popular', name: '인기순' },
  { id: 'latest', name: '최신순' },
]

interface Props {
  works: WorkCardData[]
  /** Shows the 인기순 / 최신순 chips. */
  sortable?: boolean
  /** Count shown before 더 보기. */
  initial?: number
  viewsNote?: string
  label: string
}

export default function WorksGrid({ works, sortable = false, initial = 16, viewsNote, label }: Props) {
  const [sort, setSort] = useState<SortKey>('popular')
  const [showAll, setShowAll] = useState(false)
  const sorted = sortable ? sortCards(works, sort) : works
  const visible = showAll ? sorted : sorted.slice(0, initial)

  return (
    <section aria-label={label}>
      {sortable && (
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="정렬">
          {SORTS.map((item) => (
            <button key={item.id} type="button" aria-pressed={sort === item.id}
              onClick={() => { setSort(item.id); setShowAll(false) }}
              className={`min-h-10 rounded-full px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)] ${sort === item.id ? 'bg-[var(--color-foreground)] font-bold text-[var(--color-background)]' : 'border border-[var(--color-border)] text-[var(--color-foreground-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-foreground)]'}`}>
              {item.name}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" data-testid="studio-works">
        {visible.map((work, index) => (
          <WorkCard key={work.id} work={work} viewsNote={viewsNote} rank={sortable && sort === 'popular' ? index + 1 : undefined} />
        ))}
      </div>
      {!showAll && sorted.length > initial && (
        <div className="mt-12 border-t border-[var(--color-border)] pt-8 text-center">
          <button type="button" onClick={() => setShowAll(true)}
            className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[var(--color-border)] px-7 py-3 text-sm transition-colors hover:border-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]">
            {sorted.length}편 모두 보기 <span className="text-[var(--color-foreground-muted)]">{initial} / {sorted.length}</span><ArrowDown size={15} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  )
}
