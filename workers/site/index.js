// Worker del sitio: atiende el formulario de contacto y, para todo lo demás,
// entrega los archivos estáticos de `out/`.

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })

async function handleContact(request, env) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405)

  // Solo se aceptan envíos hechos desde el propio sitio.
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return json({ error: 'origin' }, 403)
  }

  const ip = request.headers.get('cf-connecting-ip') ?? 'desconocida'
  const { success } = await env.CONTACT_LIMITER.limit({ key: ip })
  if (!success) return json({ error: 'rate' }, 429)

  let data
  try {
    data = await request.json()
  } catch {
    return json({ error: 'body' }, 400)
  }

  // Campo oculto: solo lo llenan los bots. Se responde bien y no se envía nada.
  if (data?.website) return json({ ok: true })

  const clean = (value) => (typeof value === 'string' ? value.trim() : '')
  const name = clean(data?.name).replace(/\s+/g, ' ')
  const email = clean(data?.email)
  const message = clean(data?.message)

  if (
    name.length < 2 ||
    name.length > 200 ||
    email.length > 254 ||
    !emailPattern.test(email) ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return json({ error: 'invalid' }, 400)
  }

  try {
    await env.CONTACT_EMAIL.send({
      from: { email: 'formulario@redipaz.org', name: 'Formulario REDIPAZ' },
      to: 'redipazcolombia@gmail.com',
      replyTo: { email, name },
      subject: `Mensaje de ${name} desde redipaz.org`,
      text: `Nombre: ${name}\nCorreo: ${email}\n\n${message}\n`,
    })
  } catch (error) {
    console.error('No se pudo enviar el correo', error?.code, error?.message)
    return json({ error: 'send' }, 502)
  }

  return json({ ok: true })
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/contacto') return handleContact(request, env)
    if (pathname.startsWith('/api/')) return json({ error: 'not_found' }, 404)
    return env.ASSETS.fetch(request)
  },
}
