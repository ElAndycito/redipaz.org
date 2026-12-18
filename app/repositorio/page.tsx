import { RepositoryBrowser } from '@/components/repository-browser'
import { getRepositorio } from '@/lib/notion'

export const metadata = {
  title: 'Repositorio — REDIPAZ',
  description:
    'Informes de gestión, convenios marco, convenios específicos y otros documentos de la Red Interuniversitaria por la Paz, disponibles para descarga en acceso abierto.',
}

export default async function RepositorioPage() {
  const repository = await getRepositorio()
  return <RepositoryBrowser repository={repository} />
}
