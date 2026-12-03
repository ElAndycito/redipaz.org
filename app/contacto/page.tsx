import { Mail, MapPin, Phone } from 'lucide-react'
import { ContactForm } from '@/components/contact/contact-form'
import { siteInfo } from '@/lib/site-data'

export const metadata = {
  title: 'Contáctenos — REDIPAZ',
  description:
    'Escríbele a la Red Interuniversitaria por la Paz: alianzas, semilleros, prensa y participación de universidades.',
}

const contactChannels = [
  { icon: Mail, label: 'Correo', value: siteInfo.email, href: `mailto:${siteInfo.email}` },
  { icon: Phone, label: 'Teléfono', value: siteInfo.phone, href: siteInfo.phoneHref },
  { icon: MapPin, label: 'Ubicación', value: siteInfo.address, href: null },
]

export default function ContactoPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-text">
            Contáctenos
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
            Hablemos de paz y academia
          </h1>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground text-pretty">
            ¿Quieres vincular tu universidad, sumarte a un semillero o proponer
            una colaboración? Déjanos tu mensaje y te responderemos pronto.
          </p>

          <ul className="mt-10 flex flex-col gap-6">
            {contactChannels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}
