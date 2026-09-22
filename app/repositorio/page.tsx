import { DocumentCard } from '@/components/cards/document-card'
import { SectionHeading } from '@/components/section-heading'
import { annualReports, baseDocuments } from '@/lib/site-data'

export const metadata = {
  title: 'Repositorio — REDIPAZ',
  description:
    'Informes de gestión anuales y documentos base de la Red Interuniversitaria por la Paz, disponibles para descarga en acceso abierto.',
}

export default function RepositorioPage() {
  const reports = [...annualReports].sort((a, b) => b.year - a.year)

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Repositorio"
          title="Informes de gestión"
          description="Rendición de cuentas anual de la red: actividades, publicaciones, alianzas y balances de cada año desde su fundación."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {reports.map((report) => (
            <DocumentCard key={report.id} document={report} />
          ))}
        </div>
      </section>

      <section className="bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Marco institucional"
            title="Documentos base y convenios"
            description="Los acuerdos fundacionales, estatutos y políticas que regulan el trabajo colaborativo de las universidades de la red."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {baseDocuments.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
