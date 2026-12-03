'use client'

import { useState } from 'react'
import { EmptyState } from '@/components/empty-state'
import { PageHeading } from '@/components/page-heading'
import { SearchInput } from '@/components/search-input'
import { DocumentCard } from '@/components/cards/document-card'
import { SectionHeading } from '@/components/section-heading'
import type { Report } from '@/lib/site-data'

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export function RepositoryBrowser({
  annualReports,
  baseDocuments,
}: {
  annualReports: Report[]
  baseDocuments: Report[]
}) {
  const [query, setQuery] = useState('')

  const q = normalize(query.trim())
  const matches = (doc: Report) =>
    !q || normalize(`${doc.title} ${doc.year}`).includes(q)

  const reports = annualReports.filter(matches)
  const documents = baseDocuments.filter(matches)

  const searchBox = (
    <SearchInput
      value={query}
      onChange={setQuery}
      placeholder="Buscar informes y documentos por título o año…"
      label="Buscar en el repositorio"
      className="mt-8 max-w-md"
    />
  )

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <PageHeading
          eyebrow="Repositorio"
          title="Repositorio institucional"
          description="Informes de gestión, estatutos y convenios de la red, en acceso abierto."
        />

        {searchBox}

        <div className="mt-14">
          <SectionHeading
            title="Informes de gestión"
            description="Rendición de cuentas anual de la red: actividades, publicaciones, alianzas y balances de cada año desde su fundación."
          />
        </div>

        {annualReports.length === 0 ? (
          <EmptyState>Aún no hay informes publicados.</EmptyState>
        ) : reports.length === 0 ? (
          <EmptyState>No se encontraron informes para «{query.trim()}».</EmptyState>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {reports.map((report) => (
              <DocumentCard key={report.id} document={report} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Marco institucional"
            title="Documentos base y convenios"
            description="Los acuerdos fundacionales, estatutos y políticas que regulan el trabajo colaborativo de las universidades de la red."
          />

          {baseDocuments.length === 0 ? (
            <EmptyState>Aún no hay documentos publicados.</EmptyState>
          ) : documents.length === 0 ? (
            <EmptyState>No se encontraron documentos para «{query.trim()}».</EmptyState>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {documents.map((document) => (
                <DocumentCard key={document.id} document={document} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
