export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  category: string;
  title: string;
  shortDescription: string;
  whoItIsFor: string;
  jobToBeDone: string;
  included: string[];
  notIncluded: string[];
  deliverables: string[];
  clientSupplies: string[];
  howItIsCarriedOut: string[];
  howProgressIsMeasured: string;
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'transformation-diagnostics',
    number: '01',
    category: 'OPERATING DIAGNOSTIC',
    title: 'Transformation diagnostics',
    shortDescription:
      'Describe how the organization decides and delivers today, and which constraint the strategic question actually sits on.',
    whoItIsFor:
      'Teams that have been handed a target operating model before anyone wrote down the current one.',
    jobToBeDone:
      'A future chart is easy to draw and hard to staff. The diagnostic asks who decides, what breaks, and which fact would change the plan.',
    included: [
      'A current-state narrative grounded in interviews made available inside the company.',
      'A decision-rights sketch.',
      'Constraints that are evidenced, kept apart from hunches.',
      'The question the diagnostic is meant to inform.',
    ],
    notIncluded: [
      'Implementing a new organisation.',
      'A guarantee that a transformation will succeed.',
      'A plan whose main output is a headcount cut.',
    ],
    deliverables: [
      'Diagnostic memo',
      'Decision-rights sketch',
      'Constraint list with sources',
      'Open questions',
    ],
    clientSupplies: [
      'The decision actually being faced.',
      'Access to people who run the work today.',
      'Documents they are willing to have cited internally.',
    ],
    howItIsCarriedOut: [
      'Write the decision in one sentence.',
      'Interview the operators who touch that decision.',
      'Separate what was observed from what was inferred.',
      'Review the memo before any future-state drawing begins.',
    ],
    howProgressIsMeasured:
      'The diagnostic is useful when the leadership group can point to the constraint and the source. It is not a measure of transformation success, because the transformation is not what this service delivers.',
    faqs: [
      {
        question: 'Do you install the new operating model?',
        answer:
          'No. The service diagnoses and documents. Implementation is a different agreement, and this website does not imply one exists.',
      },
      {
        question: 'Will you recommend how many people to remove?',
        answer:
          'No. Headcount reduction is not a deliverable. If a constraint is staffing, the memo says what was observed and stops there.',
      },
    ],
    relatedSlugs: [
      'workshops-and-30-60-90-day-plans',
      'competitive-and-customer-research-design',
    ],
  },
  {
    slug: 'go-to-market-and-acquisition-strategy',
    number: '02',
    category: 'COMMERCIAL & ACQUISITION',
    title: 'Go-to-market and acquisition strategy',
    shortDescription:
      'Sketch how the company would acquire customers for an offer, including channel hypotheses and the facts those hypotheses still need.',
    whoItIsFor:
      'Teams using the word acquisition to mean several different motions, from outbound to partnerships.',
    jobToBeDone:
      'A channel list is not a strategy. The work ties an offer to a buyer, a path, and the evidence that is still missing.',
    included: [
      'Offer and buyer notes in plain language.',
      'Acquisition paths, meaning how a customer would be reached.',
      'What desk sources support, and what they do not.',
      'A list of tests that have not been run.',
    ],
    notIncluded: [
      'Buying media or running campaigns.',
      'Advice on buying or selling a company.',
      'A revenue forecast presented as an expected outcome.',
    ],
    deliverables: [
      'Go-to-market sketch',
      'Acquisition-path notes',
      'Evidence gaps',
      'Tests not yet run',
    ],
    clientSupplies: [
      'The offer as it can be sold today.',
      'Channels already operated.',
      'Customer conversations that can be shared, clearly marked as primary material if they exist.',
    ],
    howItIsCarriedOut: [
      'Define the buyer and the offer.',
      'List paths the company could actually staff.',
      'Mark each path as desk-supported, internally observed, or untested.',
      'Choose what the next decision needs, which may be more research rather than a launch.',
    ],
    howProgressIsMeasured:
      'The sketch is ready when each path has an evidence label. Customer acquisition here is a plan for reaching customers. It is not a company purchase, and it is not a guarantee of demand.',
    faqs: [
      {
        question: 'Does acquisition mean mergers?',
        answer:
          'No. In this service, acquisition means acquiring customers. Helmsman does not advise on buying or selling a company.',
      },
      {
        question: 'Will you predict revenue?',
        answer:
          'No. Missing tests stay missing. A scenario can show arithmetic you supply. It will not be labeled as the revenue you should expect.',
      },
    ],
    relatedSlugs: [
      'pricing-and-scenario-analysis',
      'market-selection-and-localization-planning',
    ],
  },
  {
    slug: 'market-selection-and-localization-planning',
    number: '03',
    category: 'REGIONAL EVALUATION',
    title: 'Market selection and localization planning',
    shortDescription:
      'Compare candidate markets from desk sources and list the localization questions that primary research or counsel would still have to answer.',
    whoItIsFor:
      'Teams choosing where to look next, not teams ready to open a local operation on the strength of a slide.',
    jobToBeDone:
      'Country names feel like decisions. Until language, support, payments, and local rules are separated into sourced notes and open questions, the choice is a preference.',
    included: [
      'Selection criteria written before the reading starts.',
      'Desk notes on each candidate market.',
      'Evidence and confidence grades.',
      'Localization questions left open on purpose.',
    ],
    notIncluded: [
      'Primary research presented as complete when it was not done.',
      'A guarantee of market success.',
      'Legal advice or a filing strategy.',
    ],
    deliverables: [
      'Criteria sheet',
      'Desk matrix',
      'Localization question list',
      'Validation shortlist, if the evidence supports one',
    ],
    clientSupplies: [
      'Why a new region is a question.',
      'Markets to include or exclude, and why.',
      'Constraints such as existing language skills.',
    ],
    howItIsCarriedOut: [
      'Lock the criteria before scoring.',
      'Fill cells from desk sources and grade each cell.',
      'Leave a cell empty rather than invent a fact.',
      'Mark a candidate only for further validation. Do not mark a launch.',
    ],
    howProgressIsMeasured:
      'A market file is in good shape when every score points at a source and a grade, and when localization work not yet done is still visible. Selection for validation is not a forecast of success.',
    faqs: [
      {
        question: 'Do you visit the markets?',
        answer:
          'Not in the desk exercise. A visit would be primary research. If it has not happened, the file says it has not happened.',
      },
      {
        question: 'Can the matrix tell us to enter?',
        answer:
          'No. It can nominate a market for further validation. It is not a guarantee of market success.',
      },
    ],
    relatedSlugs: [
      'competitive-and-customer-research-design',
      'workshops-and-30-60-90-day-plans',
    ],
  },
  {
    slug: 'competitive-and-customer-research-design',
    number: '04',
    category: 'EVIDENCE ARCHITECTURE',
    title: 'Competitive and customer research design',
    shortDescription:
      'Design the research: questions, sources, and the line between desk work and primary work that has not been done.',
    whoItIsFor:
      'Teams about to commission interviews or a survey and at risk of skipping the questions.',
    jobToBeDone:
      'A vendor can field a study that does not match the decision. The design writes the decision, the method, and what desk research must not be asked to prove.',
    included: [
      'Decision questions.',
      'A desk-source plan and competitor-matrix template.',
      'A primary-research design marked as not yet fielded, unless it has already been fielded.',
      'A rule for evidence and confidence grades.',
    ],
    notIncluded: [
      'Pretending interviews or surveys happened.',
      'Scraping private data or misrepresenting the researcher.',
      'A claim that the design is a finished view of the market.',
    ],
    deliverables: [
      'Question list',
      'Source plan',
      'Primary-research design with a not-yet-run status',
      'Grading rule',
    ],
    clientSupplies: [
      'The decision the research would change.',
      'Customers or internal experts actually available.',
      'Competitors already named, plus permission to add from public sources.',
    ],
    howItIsCarriedOut: [
      'Write the decision questions.',
      'Sort each question into desk research or primary research.',
      'Design the primary instruments and leave them unfilled if they were not used.',
      'Review the design before any fieldwork is commissioned.',
    ],
    howProgressIsMeasured:
      'The design works when a reader can see which questions are answered from desks and which are waiting on people. An empty primary section is a correct result when the fieldwork was not done.',
    faqs: [
      {
        question: 'Is a research design the same as the research?',
        answer:
          'No. The design is the plan. Interviews, surveys, and visits count as primary research only after they happen, and the page must say whether they did.',
      },
      {
        question: 'Will you name a winner among competitors?',
        answer:
          'The matrix can arrange public facts. It does not crown a competitor or promise a share of the market.',
      },
    ],
    relatedSlugs: [
      'market-selection-and-localization-planning',
      'go-to-market-and-acquisition-strategy',
    ],
  },
  {
    slug: 'pricing-and-scenario-analysis',
    number: '05',
    category: 'COMMERCIAL MODELING',
    title: 'Pricing and scenario analysis',
    shortDescription:
      'Build a small set of pricing scenarios and show the assumptions. The scenarios are not a promise of what buyers will pay.',
    whoItIsFor: 'Teams with a price argument and no shared list of assumptions.',
    jobToBeDone:
      'One recommended price hides the case that breaks it. Scenario work keeps the cases visible and refuses to promote an assumption into a forecast.',
    included: [
      'A base, low, and high case.',
      'Assumptions written next to each case.',
      'A sensitivity note for the one or two inputs that move the case.',
      'A list of inputs this website will not invent.',
    ],
    notIncluded: [
      'A price promised to win the market.',
      'Investment advice.',
      'Audited figures Helmsman does not have.',
    ],
    deliverables: [
      'Scenario sheet',
      'Assumption log',
      'Sensitivity note',
      'Inputs still missing',
    ],
    clientSupplies: [
      'Current price and what it includes.',
      'Cost or margin inputs they are willing to share, if needed.',
      'The decision the scenarios should inform.',
    ],
    howItIsCarriedOut: [
      'State the decision the price has to serve.',
      'Collect only the inputs that can be sourced.',
      'Calculate the cases from those inputs and show the arithmetic.',
      'Label the result as a scenario. Do not relabel it as expected revenue.',
    ],
    howProgressIsMeasured:
      'A scenario is fit to use when a reader can redo the arithmetic from the assumption log. Agreement about the math is not evidence that customers will pay the price.',
    faqs: [
      {
        question: 'Do you publish a price for us?',
        answer:
          'No. We prepare scenarios from inputs you supply or from desk sources that are cited. The page will not invent a winning price.',
      },
      {
        question: 'Is this financial advice?',
        answer:
          'No. It is an operating scenario for a decision you name. It is not investment advice and not an audit.',
      },
    ],
    relatedSlugs: [
      'go-to-market-and-acquisition-strategy',
      'workshops-and-30-60-90-day-plans',
    ],
  },
  {
    slug: 'workshops-and-30-60-90-day-plans',
    number: '06',
    category: 'DECISION GOVERNANCE',
    title: 'Workshops and 30/60/90-day plans',
    shortDescription:
      'Facilitate a decision workshop and leave a 30/60/90-day plan with owners, including the option to stop.',
    whoItIsFor: 'Teams that leave a strategy meeting with notes and no dated decision.',
    jobToBeDone:
      'A workshop can feel aligned and still produce no owner. The plan names the decision at each horizon and the evidence required before it.',
    included: [
      'An agenda tied to one strategic question.',
      'Decision notes from the session.',
      'A 30/60/90-day plan.',
      'A stop condition, so the plan can end without a launch.',
    ],
    notIncluded: [
      'A standing facilitation retainer unless separately agreed.',
      'Assigning work to people who were not consulted and not told.',
      'A guarantee that the plan will be executed or will succeed.',
    ],
    deliverables: ['Agenda', 'Decision notes', '30/60/90-day plan', 'Stop condition'],
    clientSupplies: [
      'The people who can actually decide.',
      'Pre-reading, including any desk file already prepared.',
      'Time boxes that match the agenda.',
    ],
    howItIsCarriedOut: [
      'Write the question the workshop is allowed to decide.',
      'Send the pre-reading, with desk and primary work labeled.',
      'Facilitate the session and record decisions, not vibes.',
      'Issue the 30/60/90-day plan with owners and a way to stop.',
    ],
    howProgressIsMeasured:
      'The plan is concrete when day 30, day 60, and day 90 each have a decision, an owner, and the evidence that decision needs. Helmsman does not report those days as done from this website.',
    faqs: [
      {
        question: 'Is the 90-day plan a promise to enter a market?',
        answer:
          'No. It can be a plan to decide whether to commission primary research, or to stop. Market success is not guaranteed.',
      },
      {
        question: 'Do you stay to run the 90 days?',
        answer:
          'Only if a later agreement says so. The default deliverable is the plan, not a resident team.',
      },
    ],
    relatedSlugs: [
      'transformation-diagnostics',
      'market-selection-and-localization-planning',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
