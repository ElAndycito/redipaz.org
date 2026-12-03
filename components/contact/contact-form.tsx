'use client'

import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Send } from 'lucide-react'
import { siteInfo } from '@/lib/site-data'
import { cn } from '@/lib/utils'

type Errors = {
  name?: string
  email?: string
  message?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: { name: string; email: string; message: string }): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'Ingresa tu nombre completo.'
  }
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'El mensaje debe tener al menos 10 caracteres.'
  }
  return errors
}

// text-base en móvil: con menos de 16 px, Safari de iPhone hace zoom al
// enfocar el campo.
const inputClass =
  'w-full rounded-lg border border-border bg-background px-3 py-2.5 text-base text-foreground sm:text-sm placeholder:text-muted-foreground focus:border-primary'

export function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstInvalid = (['name', 'email', 'message'] as const).find((key) => nextErrors[key])
    if (firstInvalid) {
      // Lleva el foco al primer campo con error: así quien usa teclado o lector
      // de pantalla llega directo al mensaje que explica qué corregir.
      const field = e.currentTarget.elements.namedItem(firstInvalid)
      if (field instanceof HTMLElement) field.focus()
      return
    }

    const website = new FormData(e.currentTarget).get('website')
    setStatus('sending')
    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...values, website }),
      })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-10 text-center">
        <CheckCircle2 className="size-10 text-accent" />
        <h2 className="font-serif text-2xl font-bold text-foreground">
          ¡Mensaje enviado!
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Gracias por escribirnos, {values.name.split(' ')[0]}. Te responderemos
          a <span className="font-medium text-foreground">{values.email}</span> en
          el menor tiempo posible, como máximo en 5 días hábiles.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues({ name: '', email: '', message: '' })
            setStatus('idle')
          }}
          className="mt-2 inline-flex h-11 items-center justify-center rounded-lg border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      {/* Campo trampa para bots: las personas no lo ven. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Sitio web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-foreground">
          Nombre completo
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Tu nombre"
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={cn(inputClass, errors.name && 'border-destructive')}
        />
        {errors.name && (
          <p id="name-error" className="flex items-center gap-1.5 text-sm text-destructive">
            <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="tu@correo.edu.co"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={cn(inputClass, errors.email && 'border-destructive')}
        />
        {errors.email && (
          <p id="email-error" className="flex items-center gap-1.5 text-sm text-destructive">
            <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Cuéntanos en qué podemos ayudarte…"
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={cn(inputClass, 'resize-y', errors.message && 'border-destructive')}
        />
        {errors.message && (
          <p id="message-error" className="flex items-center gap-1.5 text-sm text-destructive">
            <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
            {errors.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm text-destructive">
          No pudimos enviar tu mensaje. Inténtalo de nuevo en un momento o
          escríbenos a{' '}
          <a href={`mailto:${siteInfo.email}`} className="font-medium underline">
            {siteInfo.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-accent/90 disabled:pointer-events-none disabled:opacity-60"
      >
        <Send className="size-4" />
        {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
      </button>

      <p className="text-center text-sm text-muted-foreground">
        Te responderemos en el menor tiempo posible, como máximo en 5 días hábiles.
      </p>
    </form>
  )
}
