export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const host = url.hostname;

  // Interne ISO-Dateien nicht öffentlich ausliefern
  let path = url.pathname;
  try { path = decodeURIComponent(path); } catch { /* ungültige Kodierung: Pfad unverändert prüfen */ }
  if (/^\/+webpages\/+iso(\/|$)/i.test(path)) {
    return new Response("Nicht gefunden", { status: 404 });
  }

  if (host === "publish-lohr.com") {
    const targetBase = "/webpages/teaser/teaser-publish";

    if (url.pathname === "/" || url.pathname === "") {
      url.pathname = `${targetBase}/`;
    } else {
      url.pathname = `${targetBase}${url.pathname}`;
    }

    return fetch(new Request(url.toString(), request));
  }

  return next();
}
