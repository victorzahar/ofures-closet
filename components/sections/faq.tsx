import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'Do you have this in my size?',
    answer: 'Answer coming soon.',
  },
  {
    question: 'When is your new stock coming?',
    answer: 'Answer coming soon.',
  },
  {
    question: 'Can I return it if it does not fit?',
    answer: 'Answer coming soon.',
  },
  {
    question: 'Where is the shop?',
    answer: 'Answer coming soon.',
  },
  {
    question: 'How much is it?',
    answer: 'Answer coming soon.',
  },
  {
    question: 'How do I order?',
    answer: 'Answer coming soon.',
  },
  {
    question: 'Do you deliver, and how much is delivery?',
    answer: 'Answer coming soon.',
  },
  {
    question: 'Can I pay when it arrives?',
    answer: 'Answer coming soon.',
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-6xl px-4 pb-16 pt-4 sm:px-6"
    >
      <h2
        id="faq-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        Frequently asked questions
      </h2>

      <Accordion className="mt-6 gap-3 sm:max-w-2xl">
        {faqs.map((item) => (
          <AccordionItem
            key={item.question}
            value={item.question}
            className="rounded-2xl border-0 bg-neutral-100 px-5 not-last:border-b-0"
          >
            <AccordionTrigger className="items-center gap-4 border-0 py-4 text-base font-medium leading-snug text-foreground hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="pb-4 text-base leading-relaxed text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
