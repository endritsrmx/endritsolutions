/* Serverseitige Prüfung mit Zod */
import { z } from 'zod';
import { BUDGETS, LEISTUNGEN, ZIELE } from './booking-config.js';
import { freieZeiten } from './anfrage.js';

const auswahl = (liste) => z.array(z.enum(liste.map((x) => x.id))).min(1).max(liste.length);
const zeile = (max) => z.string().trim().max(max).transform((s) => s.replace(/[\p{Cc}\s]+/gu, ' '));

export const anfrageSchema = z.object({
  leistungen: auswahl(LEISTUNGEN),
  ziele: auswahl(ZIELE),
  budget: z.number().refine((b) => BUDGETS.includes(b)).nullable(),
  modus: z.enum(['termin', 'anfrage']),
  datum: z.iso.date().nullish(),
  zeit: z.string().regex(/^\d\d:\d\d$/).nullish(),
  name: zeile(100).pipe(z.string().min(2)),
  email: z.string().trim().max(200).pipe(z.email()),
  telefon: zeile(40).default(''),
  website: zeile(200).default(''),
  beschreibung: z.string().trim().max(3000).default(''),
}).superRefine((a, ctx) => {
  if (a.modus === 'termin' && !(a.datum && a.zeit && freieZeiten(a.datum).includes(a.zeit)))
    ctx.addIssue({ code: 'custom', path: ['termin'], message: 'Termin nicht verfügbar' });
});

/* Kontaktformular der Startseite */
export const THEMEN = { it: 'IT-Support', web: 'Website', social: 'Social Media', other: 'Etwas anderes' };
export const kontaktSchema = z.object({
  thema: z.enum(Object.keys(THEMEN)),
  name: zeile(100).pipe(z.string().min(1)),
  email: z.string().trim().max(200).pipe(z.email()),
  nachricht: z.string().trim().min(1).max(5000),
  sprache: z.enum(['de', 'en']).default('de'),
});
