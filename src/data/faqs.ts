export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const GENERAL_FAQS: FAQItem[] = [
  {
    id: 'what-does-helmsman-do',
    category: 'Practice',
    question: 'What does Helmsman do?',
    answer:
      'Business transformation and market intelligence: transformation diagnostics, go-to-market and customer-acquisition strategy, market selection and localization planning, competitive and customer research design, pricing and scenario analysis, and workshops with 30/60/90-day plans.',
  },
  {
    id: 'desk-review-verified',
    category: 'Evidence Discipline',
    question: 'Is a desk review verified market research?',
    answer:
      'No. Desk research is not verified market research. Primary research that has not been done is labeled as not done. Helmsman does not guarantee market success.',
  },
  {
    id: 'which-country-to-enter',
    category: 'Market Selection',
    question: 'Will you tell us which country to enter?',
    answer:
      'No. A file can mark one candidate for further validation. Entering a market is a decision the company makes later, with evidence this site does not invent.',
  },
  {
    id: 'free-audit-proposal',
    category: 'Engagement',
    question: 'Is there a free audit or a same-day proposal?',
    answer:
      'No. A first conversation is a conversation. A written plan follows only if both sides agree to do that work.',
  },
  {
    id: 'legal-operator',
    category: 'Company',
    question: 'Who is the legal operator?',
    answer:
      'Helmsman is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States. The company address on this site is not described as a visitor office.',
  },
  {
    id: 'how-to-start',
    category: 'Engagement',
    question: 'How do I start?',
    answer:
      'Use the contact page to discuss a strategic challenge. The form does not send email until an inbox is connected, and the page says so.',
  },
];

export const SERVICE_FAQS: FAQItem[] = [
  {
    id: 'install-operating-model',
    category: 'Transformation diagnostics',
    question: 'Do you install the new operating model?',
    answer:
      'No. The service diagnoses and documents. Implementation is a different agreement, and this website does not imply one exists.',
  },
  {
    id: 'headcount-reduction',
    category: 'Transformation diagnostics',
    question: 'Will you recommend how many people to remove?',
    answer:
      'No. Headcount reduction is not a deliverable. If a constraint is staffing, the memo says what was observed and stops there.',
  },
  {
    id: 'acquisition-mergers',
    category: 'Go-to-market & acquisition',
    question: 'Does acquisition mean mergers?',
    answer:
      'No. In this service, acquisition means acquiring customers. Helmsman does not advise on buying or selling a company.',
  },
  {
    id: 'predict-revenue',
    category: 'Go-to-market & acquisition',
    question: 'Will you predict revenue?',
    answer:
      'No. Missing tests stay missing. A scenario can show arithmetic you supply. It will not be labeled as the revenue you should expect.',
  },
  {
    id: 'visit-markets',
    category: 'Market selection',
    question: 'Do you visit the markets?',
    answer:
      'Not in the desk exercise. A visit would be primary research. If it has not happened, the file says it has not happened.',
  },
  {
    id: 'research-design-same',
    category: 'Research design',
    question: 'Is a research design the same as the research?',
    answer:
      'No. The design is the plan. Interviews, surveys, and visits count as primary research only after they happen, and the page must say whether they did.',
  },
  {
    id: 'publish-price',
    category: 'Pricing & scenarios',
    question: 'Do you publish a price for us?',
    answer:
      'No. We prepare scenarios from inputs you supply or from desk sources that are cited. The page will not invent a winning price.',
  },
  {
    id: 'financial-advice',
    category: 'Pricing & scenarios',
    question: 'Is this financial advice?',
    answer:
      'No. It is an operating scenario for a decision you name. It is not investment advice and not an audit.',
  },
  {
    id: 'ninety-day-promise',
    category: 'Workshops & 30/60/90-day plans',
    question: 'Is the 90-day plan a promise to enter a market?',
    answer:
      'No. It can be a plan to decide whether to commission primary research, or to stop. Market success is not guaranteed.',
  },
];
