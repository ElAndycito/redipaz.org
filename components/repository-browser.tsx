'use client'

import { useState } from 'react'
import { EmptyState } from '@/components/empty-state'
import { PageHeading } from '@/components/page-heading'
import { SearchInput } from '@/components/search-input'
import { DocumentCard } from '@/components/cards/document-card'
import { SectionHeading } from '@/components/section-heading'
import { repositorySections, type Report, type Repository } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export function RepositoryBrowser({ repository }: { repository: Repository }) {
  const [query, setQuery] = useState('')

  const q = normalize(query.trim())
  const matches = (doc: Report) => !q || normalize(`${doc.title} ${doc.year}`).includes(q)

  // Solo se muestran las secciones que tienen documentos (y, al buscar, las que
  // tienen resultados): una categoría nueva aparece cuando se le asigna el primero.
  const sections = repositorySections
    .map((section) => ({ ...section, documents: repository[section.key].filter(matches) }))
    .filter((section) => section.documents.length > 0)

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-20 pb-12 sm:px-6 lg:px-8">
        <PageHeading
          eyebrow="Repositorio"
          title="Repositorio institucional"
          description="Informes de gestión, convenios y documentos de la red, en acceso abierto."
        />

        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Buscar informes y documentos por título o año…"
          label="Buscar en el repositorio"
          className="mt-8 max-w-md"
        />

        {sections.length > 1 && (
          <nav aria-label="Secciones del repositorio" className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {sections.map((section) => (
                <li key={section.key}>
                  <a
                    href={`#${section.key}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {section.title}
                    <span className="text-muted-foreground">{section.documents.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {sections.length === 0 && (
          <EmptyState>
            {q
              ? `No se encontraron documentos para «${query.trim()}».`
              : 'Aún no hay documentos publicados.'}
          </EmptyState>
        )}
      </section>

      {sections.map((section, i) => (
        <section
          key={section.key}
          id={section.key}
          aria-labelledby={`${section.key}-titulo`}
          className={cn(i % 2 === 0 && 'bg-muted/40')}
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <SectionHeading
              id={`${section.key}-titulo`}
              title={section.title}
              description={section.description}
            />
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {section.documents.map((document) => (
                <DocumentCard key={document.id} document={document} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
