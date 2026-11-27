import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'Do you have this in my size?',
    answer:
      'Our team checks the stock before confirming any size. Tap Enquire with the item and your size, and we will check and reply.',
  },
  {
    question: 'When is your new stock coming?',
    answer:
      'We add new pieces about every two weeks. Tap Enquire to ask what is coming next.',
  },
  {
    question: 'Can I return it if it does not fit?',
    answer:
      'You can bring the item to the shop within 3 days, unworn and with its tags, together with your receipt or order details. Our team looks at the item and then decides. Tap Enquire to start.',
  },
  {
    question: 'Where is the shop?',
    answer:
      "Ofure's Closet is on Akpakpava Road, Benin City. Open the map link in the Visit the shop section, or tap Enquire if you need directions.",
  },
  {
    question: 'How much is it?',
    answer:
      'Prices change with new stock. Tap Enquire, tell us the item, and our team will send you the price.',
  },
  {
    question: 'How do I order?',
    answer:
      'Tap Enquire, tell us the item and your size, and our team will check and reply.',
  },
  {
    question: 'Do you deliver, and how much is delivery?',
    answer:
      'Yes. Inside Benin City, a rider delivers, and for other cities we use a dispatch company. The fee depends on where you are, and our team will tell you the exact fee when they confirm your order.',
  },
  {
    question: 'Can I pay when it arrives?',
    answer:
      'For some orders in Benin City, yes. Our team decides when they confirm your order. Tap Enquire to ask.',
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-6xl px-3 pb-16 pt-4 sm:px-5"
    >
      <h2
        data-aos="fade-up"
        id="faq-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        Frequently asked questions
      </h2>

      <Accordion className="mt-8 border-t border-border sm:max-w-2xl">
        {faqs.map((item) => (
          <AccordionItem
            key={item.question}
            value={item.question}
            className="border-b border-border"
          >
            <AccordionTrigger className="items-center gap-6 py-6 text-lg font-medium leading-snug text-foreground hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="pb-6 pr-10 text-base leading-relaxed text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
