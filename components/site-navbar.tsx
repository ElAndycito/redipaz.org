'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { navLinks, siteInfo } from '@/lib/site-data'
import { cn } from '@/lib/utils'

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteInfo.name}: inicio`}>
      <Image
        src="/images/logo-redipaz.png"
        alt=""
        width={250}
        height={187}
        className="h-14 w-auto"
        priority
      />
      {/* El nombre en texto: el del logo es pequeño y en cursiva, y en el
          celular casi no se lee. Entre lg y xl (1024–1279 px) el menú completo
          ocupa casi todo el ancho, así que ahí queda solo el logo; desde xl, el
          logo y «REDIPAZ», sin el nombre largo. */}
      <span aria-hidden="true" className="flex flex-col leading-tight lg:hidden xl:flex">
        <span className="font-serif text-lg font-bold tracking-wide text-primary">
          {siteInfo.name}
        </span>
        <span className="hidden whitespace-nowrap text-[11px] font-medium text-muted-foreground sm:block lg:hidden">
          {siteInfo.fullName}
        </span>
      </span>
    </Link>
  )
}

export function SiteNavbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Esc cierra el menú y devuelve el foco al botón que lo abrió.
  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary',
                  isActive(link.href)
                    ? 'text-primary'
                    : 'text-muted-foreground',
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-muted lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Menú móvil. Cerrado queda `inert`: invisible y fuera del orden del
          teclado y de los lectores de pantalla. */}
      <div
        id="menu-movil"
        inert={!open}
        className={cn(
          'fixed inset-x-0 top-20 z-40 origin-top border-b border-border bg-background transition-all lg:hidden',
          open
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0',
        )}
      >
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'block rounded-md px-3 py-3 text-base font-medium transition-colors',
                  isActive(link.href)
                    ? 'bg-secondary text-primary'
                    : 'text-foreground hover:bg-muted',
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
