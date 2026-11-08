import Link from 'next/link'
import { Download, FileText } from 'lucide-react'

export type DocumentItem = {
  id: string
  title: string
  year: number
  fileSize: string
  downloadUrl?: string
}

export function DocumentCard({ document }: { document: DocumentItem }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
        <FileText className="size-6" />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 break-words font-medium text-foreground">
          {document.title}
        </h3>
        <p className="text-xs text-muted-foreground">
          {/* Sin tamaño ('—') ni año (0) en Notion, mejor no mostrarlos. */}
          {['PDF', document.fileSize !== '—' && document.fileSize, document.year > 0 && document.year]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </div>

      {document.downloadUrl ? (
        <Link
          href={document.downloadUrl}
          aria-label={`Descargar ${document.title}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
        >
          <Download className="size-4" />
          <span className="hidden sm:inline">Descargar</span>
        </Link>
      ) : (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted-foreground">
          <Download className="size-4" />
          <span className="hidden sm:inline">Próximamente</span>
        </span>
      )}
    </div>
  )
}
