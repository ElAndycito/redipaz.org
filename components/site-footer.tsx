import Image from 'next/image'
import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/social-icons'
import { navLinks, siteInfo } from '@/lib/site-data'
import {
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
} from '@/components/social-icons'

const socials = [
  { label: 'Twitter', href: siteInfo.social.twitter, Icon: TwitterIcon },
  { label: 'Facebook', href: siteInfo.social.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: siteInfo.social.instagram, Icon: InstagramIcon },
  { label: 'YouTube', href: siteInfo.social.youtube, Icon: YoutubeIcon },
].filter((social) => social.href)

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center rounded-md bg-background p-1.5">
              <Image
                src="/images/logo-redipaz.png"
                alt={siteInfo.fullName}
                width={250}
                height={187}
                className="h-14 w-auto"
              />
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
            {siteInfo.fullName}. {siteInfo.mission}
          </p>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-accent">
            Navegación
          </h3>
          {/* inline-block + py-1.5: cada enlace mide ~32 px de alto, más
              cómodo de tocar en el celular que la línea de texto sola. */}
          <ul className="mt-3 space-y-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block py-1.5 text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-accent">
            Contacto
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{siteInfo.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" />
              <a href={`mailto:${siteInfo.email}`} className="hover:text-primary-foreground">
                {siteInfo.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
              <a href={siteInfo.phoneHref} className="hover:text-primary-foreground">
                {siteInfo.phone}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-accent">
            Síguenos
          </h3>
          <div className="mt-4 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-md border border-primary-foreground/20 text-primary-foreground/80 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteInfo.name}. Todos los derechos reservados.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Sitio diseñado y desarrollado por{' '}
            <a
              href="https://www.linkedin.com/in/andr%C3%A9s-d%C3%ADaz-ab509423a"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-primary-foreground/80 transition-colors hover:text-accent"
            >
              <LinkedinIcon className="size-3.5" />
              Andrés Díaz
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://github.com/ElAndycito"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-primary-foreground"
            >
              <GithubIcon className="size-3.5" />
              GitHub
            </a>
          </p>
          <p>{siteInfo.fullName}</p>
        </div>
      </div>
    </footer>
  )
}
