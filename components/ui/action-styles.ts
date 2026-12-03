import { cva, type VariantProps } from 'class-variance-authority'

// Estilos de los botones y enlaces con forma de botón del sitio, en un solo
// lugar. Se usan con <Link>, <a> o <button>: devuelven solo clases.
// El foco visible viene de :focus-visible en globals.css, así que aquí no se
// toca el contorno.
export const actionVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold transition-colors disabled:pointer-events-none disabled:opacity-60',
  {
    variants: {
      variant: {
        // Acción principal: ámbar. Una por pantalla.
        cta: 'bg-accent text-accent-foreground hover:bg-accent/90',
        // Secundaria sobre el azul de la marca (hero, banners).
        'outline-inverse':
          'border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10',
        // Secundaria sobre fondo claro.
        outline: 'border border-border bg-card text-primary hover:border-accent',
      },
      size: {
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-6 text-base',
      },
    },
    defaultVariants: { variant: 'cta', size: 'lg' },
  },
)

export type ActionVariants = VariantProps<typeof actionVariants>
