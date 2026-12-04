import { contactReasons as reasons } from '../src/content/contact-reasons'
/**
 * Contact form rules (worker/contact.ts): validation and the email text, kept free of Workers-only
 * imports so they can be tested directly.
 */
export const owner = 'hello@sbelina.com'
export const sender = 'contact@producingcuriosity.com'
export const origins = new Set(['https://producingcuriosity.com', 'https://www.producingcuriosity.com'])
/** The reasons the server accepts: the same list the Contact form offers (src/content/contact-reasons.ts). */
export const contactReasons: Record<string, string> = Object.fromEntries(reasons.map(item => [item.value, item.label]))

export const reply = (status: number, body: Record<string, unknown>) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff' },
})
const clean = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max + 1) : ''
const headerSafe = (value: string) => !/[\r\n]/.test(value)
const emailPattern = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i
const base64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes))
/** RFC 2047: non-ASCII subjects as encoded words of at most 75 characters, never splitting a character. */
export const encodeHeader = (text: string) => {
  if (/^[\x20-\x7e]*$/.test(text)) return text
  const encoder = new TextEncoder(), words: string[] = []
  let chunk = ''
  for (const character of text) {
    if (encoder.encode(chunk + character).length > 45) { words.push(chunk); chunk = '' }
    chunk += character
  }
  if (chunk) words.push(chunk)
  return words.map(word => `=?UTF-8?B?${base64(encoder.encode(word))}?=`).join('\r\n ')
}

export type ContactSubmission = { reason: string; name: string; email: string; organization: string; message: string; pc_hold: string; elapsed: number; token: string }

/** Field and timing rules, separate from the network so they can be tested directly. */
export function validateSubmission(body: Record<string, unknown>): { ok: true; value: ContactSubmission } | { ok: false; error: string } {
  const value: ContactSubmission = {
    reason: clean(body.reason, 20), name: clean(body.name, 100), email: clean(body.email, 200), organization: clean(body.organization, 150),
    message: clean(body.message, 5000), pc_hold: clean(body.pc_hold, 200), elapsed: Number(body.elapsed), token: clean(body.token, 2048),
  }
  if (value.pc_hold) return { ok: false, error: 'rejected' }
  if (!Number.isFinite(value.elapsed) || value.elapsed < 3000 || value.elapsed > 86_400_000) return { ok: false, error: 'too-fast' }
  if (!(value.reason in contactReasons)) return { ok: false, error: 'reason' }
  if (!value.name || value.name.length > 100 || !headerSafe(value.name)) return { ok: false, error: 'name' }
  if (value.email.length > 200 || !emailPattern.test(value.email) || !headerSafe(value.email)) return { ok: false, error: 'email' }
  if (value.organization.length > 150 || !headerSafe(value.organization)) return { ok: false, error: 'organization' }
  if (value.message.length < 10 || value.message.length > 5000) return { ok: false, error: 'message' }
  if ((value.message.match(/https?:\/\/|www\./gi) ?? []).length > 3) return { ok: false, error: 'links' }
  if (!value.token) return { ok: false, error: 'challenge' }
  return { ok: true, value }
}

/** The email the owner receives: plain text, the visitor as Reply-To, nothing else attached. */
export function composeEmail(value: ContactSubmission, now = new Date()): string {
  const reason = contactReasons[value.reason]
  // Base64 keeps the body valid for any mail server: CRLF line ends and no line over 76 characters.
  const text = [`Reason: ${reason}`, `Name: ${value.name}`, `Email: ${value.email}`, `Organization: ${value.organization || '(not given)'}`, '', value.message, '', '— Sent from the Contact form on producingcuriosity.com. Reply to answer them directly.'].join('\n').replace(/\r\n?|\n/g, '\r\n')
  const body = base64(new TextEncoder().encode(text)).replace(/.{76}/g, '$&\r\n')
  return [
    `From: Producing Curiosity <${sender}>`, `To: <${owner}>`, `Reply-To: <${value.email}>`,
    `Subject: ${encodeHeader(`${reason}: ${value.name}`)}`, `Date: ${now.toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@producingcuriosity.com>`, 'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: base64', '', body,
  ].join('\r\n')
}

