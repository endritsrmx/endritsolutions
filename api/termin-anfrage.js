/* POST /api/termin-anfrage – Termin- und Anfrageformular unter /termin */
import { betreff } from '../lib/anfrage.js';
import { mailIntern, mailKunde } from '../lib/mail.js';
import { annahme, preflight } from '../lib/route.js';
import { anfrageSchema } from '../lib/schema.js';

export const OPTIONS = preflight;
export const POST = annahme({
  schema: anfrageSchema,
  mails: (a) => ({ intern: { subject: betreff(a), ...mailIntern(a) }, kunde: mailKunde(a) }),
});
