/* Vercel: termin.endr-it.ch zeigt direkt das Terminformular, ohne Weiterleitung.
   Auf GitHub Pages (endr-it.ch) hat diese Datei keine Wirkung. */
import { next, rewrite } from '@vercel/functions';

export const config = { matcher: ['/', '/(.*\\.html)'] };

export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname !== 'termin.endr-it.ch') return next();
  if (url.pathname === '/') return rewrite(new URL('/termin/index.html', url));
  // Die übrigen Seiten gibt es nur auf der Hauptdomain, sonst findet Google sie doppelt
  return Response.redirect(`https://endr-it.ch${url.pathname}`, 308);
}
