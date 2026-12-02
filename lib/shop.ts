/**
 * One WhatsApp number for every "talk to a person" path on the site.
 * The number is the same one the Enquire section already used.
 */
export const WHATSAPP_NUMBER = '2348144280571'

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/**
 * The message the team receives. Item names and sizes are written by the
 * customer, never by the site, so nothing here can claim a size is available.
 */
export function enquiryText(lines: string[]): string {
  return [
    "Hello Ofure's Closet, I would like to ask about:",
    '',
    ...lines,
    '',
    'My name: ',
  ].join('\n')
}
