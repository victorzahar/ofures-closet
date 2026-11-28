import { EnquireButton } from '@/components/enquire-button'

const WHATSAPP_ENQUIRY_URL =
  'https://wa.me/2348144280571?text=Hello%20Ofure%27s%20Closet%2C%20I%20would%20like%20to%20ask%20about%3A%0A%0AItem%3A%20%0ASize%3A%20%0AMy%20name%3A%20'

const contacts = [
  {
    label: 'Call',
    detail: '+234 814 505 4225',
    href: 'tel:+2348145054225',
    external: false,
  },
  {
    label: 'Email',
    detail: 'Zaharinc64@gmail.com',
    href: 'mailto:Zaharinc64@gmail.com',
    external: false,
  },
]

export function Enquire() {
  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-3 pb-16 pt-4 sm:px-5"
    >
      <h2
        data-aos="fade-up"
        id="enquire-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        Enquire
      </h2>
      <p
        data-aos="fade-up"
        data-aos-delay="100"
        className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground"
      >
        Tell us the item and your size. Our team will check and reply with the
        price and the delivery fee.
      </p>

      <div className="mt-8 flex flex-col gap-4">
        <EnquireButton
          href={WHATSAPP_ENQUIRY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="h-14 w-full px-9 text-lg sm:w-fit"
        >
          Enquire on WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </EnquireButton>

        <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {contacts.map((contact) => (
            <li key={contact.label} className="sm:w-fit">
              <EnquireButton
                variant="outline"
                href={contact.href}
                {...(contact.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="w-full gap-2 sm:w-fit"
              >
                <span>{contact.label}</span>
                <span className="font-normal text-muted-foreground">
                  {contact.detail}
                </span>
                {contact.external ? (
                  <span className="sr-only"> (opens in a new tab)</span>
                ) : null}
              </EnquireButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
