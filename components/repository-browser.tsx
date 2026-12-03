'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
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
    <div className="relative mt-8 max-w-md">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Buscar informes y documentos por título o año…"
        aria-label="Buscar en el repositorio"
        className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary"
      />
    </div>
  )

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-text">
            Repositorio
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
            Repositorio institucional
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
            Informes de gestión, estatutos y convenios de la red, en acceso abierto.
          </p>
        </div>

        {searchBox}

        <div className="mt-14">
          <SectionHeading
            title="Informes de gestión"
            description="Rendición de cuentas anual de la red: actividades, publicaciones, alianzas y balances de cada año desde su fundación."
          />
        </div>

        {annualReports.length === 0 ? (
          <p className="mt-10 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
            Aún no hay informes publicados.
          </p>
        ) : reports.length === 0 ? (
          <p className="mt-10 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
            No se encontraron informes para «{query.trim()}».
          </p>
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
            <p className="mt-10 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
              Aún no hay documentos publicados.
            </p>
          ) : documents.length === 0 ? (
            <p className="mt-10 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
              No se encontraron documentos para «{query.trim()}».
            </p>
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
