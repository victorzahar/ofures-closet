export type Faq = {
  question: string
  answer: string
}

/**
 * The eight questions Miss Ofure says customers ask most, with the answers she approved.
 * The FAQ section and the chatbot both read from here, so they can never drift apart.
 */
export const faqs: Faq[] = [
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
      'Please speak to Miss Ofure or our team. We look at the item and then decide. Tap Enquire to start.',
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
