/* Vercel: Auf Vercel läuft nur das Terminformular (z. B. termin.endr-it.ch), es erscheint ohne Weiterleitung unter «/».
   Auf GitHub Pages (endr-it.ch) hat diese Datei keine Wirkung. */
import { rewrite } from '@vercel/functions';

export const config = { matcher: ['/', '/(.*\\.html)'] };

export default function middleware(request) {
  const url = new URL(request.url);
  if (url.pathname === '/') return rewrite(new URL('/termin/index.html', url));
  // Alle anderen Seiten gibt es nur auf der Hauptdomain
  return Response.redirect(`https://endr-it.ch${url.pathname}`, 308);
}
