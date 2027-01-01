export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  // Interne ISO-Dateien nicht öffentlich ausliefern
  let path = url.pathname;
  try { path = decodeURIComponent(path); } catch { /* ungültige Kodierung: Pfad unverändert prüfen */ }
  if (/^\/+webpages\/+iso(\/|$)/i.test(path)) {
    return new Response("Nicht gefunden", { status: 404 });
  }

  return next();
}
