export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  pullQuote?: string;
}

export interface InsightArticle {
  slug: string;
  code: string;
  category: string;
  title: string;
  summary: string;
  sections: InsightSection[];
  relatedSlug: string;
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'call-desk-research-by-its-name',
    code: 'NOTE 01',
    category: 'EVIDENCE DISCIPLINE',
    title: 'Call desk research by its name',
    summary:
      'Reading public sources is real work. It is not an interview, a survey, or a visit.',
    relatedSlug: 'further-validation-is-not-market-entry',
    sections: [
      {
        heading: 'What desk research actually is',
        paragraphs: [
          'Reading public sources is real work. It is not an interview, a survey, or a visit.',
          'Desk research has a clear boundary. It gathers what is already published and verifiable on the public record, or inside documents a team already holds.',
        ],
        bullets: [
          'Published filings and statutory registries.',
          'Help pages, technical documentation, and onboarding guides.',
          'Public price lists and packaging tables.',
          'Official statistics and trade body summaries.',
          'Published reports and industry reporting.',
        ],
      },
      {
        heading: 'What belongs in primary research',
        paragraphs: [
          'Primary research requires direct contact with the market or with the people who run the work. Until that contact happens, the column stays empty.',
        ],
        bullets: [
          'Structured interviews with buyers, operators, or partners.',
          'Surveys fielded to a defined sample.',
          'Site visits and direct observation.',
        ],
        pullQuote:
          'A memo should say that public websites imply something, rather than claim that customers said it when no customers were asked.',
      },
      {
        heading: 'A research plan is not completed research',
        paragraphs: [
          'Writing an interview guide or a survey instrument is preparation. It is useful because it forces a team to name the decision before spending money on fieldwork.',
          'An unfilled instrument is not a failure. In a disciplined file, an empty primary-research section is the honest record that fieldwork has not been run yet.',
        ],
      },
      {
        heading: 'Why Helmsman keeps the categories separate',
        paragraphs: [
          'When desk reading is narrated as market knowledge, a leadership team can mistake a well-formatted reading list for verified demand. Keeping the two categories visibly separate protects the decision from quiet overclaiming.',
          'Every cell in a Helmsman desk file carries its source type and a confidence grade. What nobody has asked yet remains on the list of work not done.',
        ],
      },
    ],
  },
  {
    slug: 'further-validation-is-not-market-entry',
    code: 'NOTE 02',
    category: 'MARKET SELECTION',
    title: 'Further validation is not market entry',
    summary:
      'A matrix can single out a row. The row is a candidate for more questions, not a launch.',
    relatedSlug: 'call-desk-research-by-its-name',
    sections: [
      {
        heading: 'Scoring markets is not verifying them',
        paragraphs: [
          'A matrix can single out a row. The row is a candidate for more questions, not a launch.',
          'When teams compare three or four candidate regions from desk sources, the temptation is to treat the highest-scoring row as the place to open an operation. That leap skips the work that actually tests whether buyers want the offer.',
        ],
      },
      {
        heading: 'What confidence grades describe',
        paragraphs: [
          'In a Helmsman matrix, every cell receives a grade: High, Medium, Low, or Missing.',
          'Those grades describe the source in front of the reader—how direct, recent, and verifiable it is. Evidence grades are not probabilities of commercial success.',
        ],
        pullQuote:
          'A High grade on a regulatory filing means the rule is clearly documented. It does not mean customers will buy.',
      },
      {
        heading: 'Keep competitor facts separate from customer preference',
        paragraphs: [
          'Public competitor websites, pricing pages, and positioning statements belong in a competitor matrix. They tell you how rivals describe themselves in public.',
          'They do not tell you why a buyer chooses one provider over another, or where a buyer is dissatisfied. Competitor information must remain distinct from customer preference until customers are actually asked.',
        ],
      },
      {
        heading: 'What a validation shortlist is for',
        paragraphs: [
          'A validation shortlist narrows where to spend primary research effort. It nominates one candidate for further validation rather than spreading thin fieldwork across three regions at once.',
          'At the end of a 30/60/90-day plan, the evidence may justify commissioning interviews—or it may justify stopping. Both outcomes are valid results of disciplined navigation.',
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}

export function calculateReadingMinutes(article: InsightArticle): number {
  const words = article.sections
    .flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? []), s.pullQuote ?? ''])
    .join(' ')
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
