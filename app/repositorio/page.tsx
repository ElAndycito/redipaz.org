import { RepositoryBrowser } from '@/components/repository-browser'
import { getRepositorio } from '@/lib/notion'

export const metadata = {
  title: 'Repositorio — REDIPAZ',
  description:
    'Informes de gestión anuales y documentos base de la Red Interuniversitaria por la Paz, disponibles para descarga en acceso abierto.',
}

export default async function RepositorioPage() {
  const { annualReports, baseDocuments } = await getRepositorio()
  return <RepositoryBrowser annualReports={annualReports} baseDocuments={baseDocuments} />
}
