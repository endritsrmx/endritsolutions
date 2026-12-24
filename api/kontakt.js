/* POST /api/kontakt – Kontaktformular auf der Startseite */
import { kontaktIntern, kontaktKunde } from '../lib/mail.js';
import { annahme, preflight } from '../lib/route.js';
import { kontaktSchema } from '../lib/schema.js';

export const OPTIONS = preflight;
export const POST = annahme({
  schema: kontaktSchema,
  mails: (a) => ({ intern: kontaktIntern(a), kunde: kontaktKunde(a) }),
});
