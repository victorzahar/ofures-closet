import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { faqs } from '@/lib/faq'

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
