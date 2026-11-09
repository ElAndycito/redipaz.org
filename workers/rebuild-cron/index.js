// Reconstruye redipaz.org de forma periódica para publicar lo nuevo de Notion.
// DEPLOY_HOOK_URL es un secreto: quien tenga esa URL puede lanzar builds.

export default {
  async scheduled(_controller, env) {
    const response = await fetch(env.DEPLOY_HOOK_URL, { method: 'POST' })
    if (!response.ok) {
      // Al lanzar el error, la ejecución queda marcada como fallida en Cloudflare.
      throw new Error(`El deploy hook respondió ${response.status}`)
    }
  },
}
