'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Download, ExternalLink } from 'lucide-react'
import { PublicationCard } from '@/components/cards/publication-card'
import { books, lectures, articles, type Lecture } from '@/lib/site-data'

type Tab = 'libros' | 'catedras' | 'articulos'

const tabs: { id: Tab; label: string }[] = [
  { id: 'libros', label: 'Libros' },
  { id: 'catedras', label: 'Cátedras y ponencias' },
  { id: 'articulos', label: 'Artículos y memorias' },
]

export function AcademicTabs() {
  const [active, setActive] = useState<Tab>('libros')

  return (
    <div>
      <div
        role="tablist"
        aria-label="Producción académica"
        className="flex flex-wrap gap-2 border-b border-border"
      >
        {tabs.map((tab) => {
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(tab.id)}
              className={`-mb-px border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                isActive
                  ? 'border-accent text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="pt-8">
        {active === 'libros' && <BooksPanel />}
        {active === 'catedras' && <LecturesPanel />}
        {active === 'articulos' && <ArticlesPanel />}
      </div>
    </div>
  )
}

function BooksPanel() {
  return (
    <div
      role="tabpanel"
      className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-3 lg:grid-cols-4"
    >
      {books.map((book) => (
        <PublicationCard key={book.id} book={book} />
      ))}
    </div>
  )
}

function LecturesPanel() {
  const years = useMemo(
    () => Array.from(new Set(lectures.map((l) => l.year))).sort((a, b) => b - a),
    [],
  )
  const [year, setYear] = useState<number | 'all'>('all')

  const filtered = useMemo(
    () => (year === 'all' ? lectures : lectures.filter((l) => l.year === year)),
    [year],
  )

  return (
    <div role="tabpanel">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-medium text-muted-foreground">Filtrar por año:</span>
        <YearPill label="Todos" active={year === 'all'} onClick={() => setYear('all')} />
        {years.map((y) => (
          <YearPill key={y} label={String(y)} active={year === y} onClick={() => setYear(y)} />
        ))}
      </div>

      <ul className="flex flex-col gap-3">
        {filtered.map((lecture) => (
          <LectureRow key={lecture.id} lecture={lecture} />
        ))}
      </ul>
    </div>
  )
}

function LectureRow({ lecture }: { lecture: Lecture }) {
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {lecture.year}
          </span>
          <span className="text-xs text-muted-foreground">· {lecture.event}</span>
        </div>
        <h3 className="mt-1 font-serif text-lg leading-snug text-foreground text-balance">
          {lecture.title}
        </h3>
        <p className="text-sm text-muted-foreground">{lecture.speaker}</p>
      </div>

      <Link
        href={lecture.downloadUrl}
        aria-label={`Descargar material de ${lecture.title}`}
        className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
      >
        <Download className="size-4" />
        Material ({lecture.fileSize})
      </Link>
    </li>
  )
}

function ArticlesPanel() {
  return (
    <div role="tabpanel">
      <ul className="divide-y divide-border border-y border-border">
        {articles.map((article) => (
          <li key={article.id} className="py-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div className="min-w-0">
                <h3 className="font-serif text-lg leading-snug text-foreground text-balance">
                  <Link
                    href={article.url}
                    className="inline-flex items-baseline gap-1.5 hover:text-accent"
                  >
                    {article.title}
                    <ExternalLink className="size-4 shrink-0 translate-y-0.5 text-muted-foreground" />
                  </Link>
                </h3>
                <p className="text-sm text-muted-foreground">{article.authors}</p>
                <p className="text-sm italic text-muted-foreground">{article.source}</p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-accent">{article.year}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function YearPill({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
        active
          ? 'border-accent bg-accent text-accent-foreground'
          : 'border-border text-muted-foreground hover:border-accent hover:text-foreground'
      }`}
    >
      {label}
    </button>
  )
}
