import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  FileText,
  GitBranch,
  Layers,
  MapPin,
  Scale,
  Sliders,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HeroBriefingPanel } from '../components/HeroBriefingPanel';
import { ClosingCta } from '../components/ClosingCta';
import { SERVICES } from '../data/services';
import { INSIGHTS, calculateReadingMinutes } from '../data/insights';

const SERVICE_ICONS = [Layers, GitBranch, Compass, FileText, Sliders, Scale];

export const HomePage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Helmsman — Business Transformation & Market Intelligence"
        description="Strategy that says what was read, and what nobody has asked yet. Helmsman helps teams diagnose change, sketch acquisition, compare markets from desk sources, and leave a 30/60/90-day plan."
      />

      {/* SECTION 1: HERO (Split editorial layout on Mailwright-style warm graph-paper grid) */}
      <section className="bg-chart-grid border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper border border-border text-[11px] font-mono uppercase tracking-[0.14em] text-ink">
                <span className="w-1.5 h-1.5 rounded-full bg-brass" />
                BUSINESS TRANSFORMATION &amp; MARKET INTELLIGENCE
              </div>

              <h1 className="font-serif text-[38px] sm:text-[48px] lg:text-[54px] leading-[1.06] text-navy">
                Strategy that says what was read, and what nobody has asked yet.
              </h1>

              <p className="text-[16.5px] sm:text-[17.5px] leading-[1.6] text-ink/85 max-w-[54ch]">
                Helmsman helps teams diagnose a change, sketch customer acquisition, compare markets from desk sources, and leave a 30/60/90-day decision plan. Desk research is labeled as desk research. Primary research that has not been done is not written up as if it had.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta hover:bg-[#9F4620] text-paper text-[14.5px] font-medium px-6 py-3 transition-colors shadow-sm"
                >
                  Discuss a strategic challenge
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-full bg-paper hover:bg-ivory text-navy border border-border text-[14.5px] font-medium px-6 py-3 transition-colors"
                >
                  See an illustrative scenario
                </Link>
              </div>

              <p className="font-mono text-[12px] text-slate pt-1">
                Evidence first. Assumptions visible. Decisions dated.
              </p>
            </div>

            {/* Right Briefing Panel */}
            <div className="lg:col-span-6">
              <HeroBriefingPanel />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHO IT IS FOR */}
      <section className="bg-paper border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass mb-3">
              AUDIENCE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">
              The buyers this work is built around.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                code: '01 · OPERATING CHANGE',
                title: 'Leadership teams facing an operating change',
                body: 'You need a diagnosis of how decisions are made today before anyone draws a future organisation. The diagnosis is not the change itself.',
              },
              {
                code: '02 · REGIONAL EVALUATION',
                title: 'Operators considering a new region',
                body: 'You have three places in mind and a stack of links. You need a file that grades the links and says which questions still require people to be asked.',
              },
              {
                code: '03 · OFFER & PRICING',
                title: 'Product leaders weighing price',
                body: 'You can describe a low case and a high case. You need the assumptions written beside them, not a single number presented as what will happen.',
              },
              {
                code: '04 · BOARD BRIEFING',
                title: 'Strategy leads who must brief a board',
                body: 'The brief has to show source, confidence, and the decision at 30, 60, and 90 days. A smooth story without those labels is the problem.',
              },
            ].map((card) => (
              <div
                key={card.code}
                className="rounded-xl border border-border bg-ivory/60 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-teal block mb-3">
                    {card.code}
                  </span>
                  <h3 className="font-serif text-[22px] text-navy mb-3">{card.title}</h3>
                  <p className="text-[15px] leading-relaxed text-ink/85">{card.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES */}
      <section className="bg-chart-grid-paper border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass mb-3">
                PRACTICE AREAS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy">
                What the engagement can include.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-terracotta hover:underline"
            >
              View full services directory
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group rounded-xl border border-border bg-paper p-6 sm:p-7 hover:border-navy/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate">
                        {service.number} · {service.category}
                      </span>
                      <span className="w-8 h-8 rounded-lg border border-border bg-ivory flex items-center justify-center text-navy group-hover:border-terracotta/40 group-hover:text-terracotta transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-serif text-[21px] text-navy group-hover:text-terracotta transition-colors mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-ink/80">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/70 flex items-center justify-between text-[13.5px] font-medium text-navy group-hover:text-terracotta">
                    <span>Read service scope</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE PROBLEM */}
      <section className="bg-paper border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal mb-3">
              THE EVIDENCE BOUNDARY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-4">
              Desk reading is being narrated as market knowledge.
            </h2>
            <p className="text-[16px] leading-relaxed text-ink/85">
              Public pages, reports, and competitor sites are real inputs. They are not interviews, surveys, or a trip to the market. When those are blended, a company can think it has chosen a region when it has only chosen a reading list.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Desk Research */}
            <div className="rounded-xl border border-border bg-ivory p-7 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
                <h3 className="font-serif text-[22px] text-navy">
                  What desk research can show
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-teal/10 text-teal border border-teal/25">
                  PUBLIC &amp; CITED
                </span>
              </div>
              <ul className="space-y-3">
                {[
                  'Published reports',
                  'Public statistics',
                  'Competitor websites',
                  'Official filings',
                  'Published pricing',
                  'Public documentation',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15px] text-ink">
                    <CheckCircle2 className="w-4 h-4 text-teal shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary Research */}
            <div className="rounded-xl border border-navy bg-navy text-ivory p-7 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/15">
                <h3 className="font-serif text-[22px] text-paper">
                  What still requires primary research
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-signal/20 text-[#F1AA89] border border-signal/40">
                  UNFILLED UNTIL RUN
                </span>
              </div>
              <ul className="space-y-3">
                {[
                  'Interviews',
                  'Surveys',
                  'Customer conversations',
                  'Site visits',
                  'Direct observation',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15px] text-ivory/90">
                    <HelpCircle className="w-4 h-4 text-brass shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: APPROACH PREVIEW */}
      <section className="bg-ivory border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass mb-3">
              METHODOLOGY
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy mb-4">
              Grade the source, then name the decision.
            </h2>
            <p className="text-[16px] leading-relaxed text-ink/85">
              We separate desk research from primary research. Primary research that has not been done stays on the list of work not done. A market can be marked for further validation without being marked for entry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {[
              { step: '01', title: 'Name the decision', note: 'Start from the choice in front of the team, not a template.' },
              { step: '02', title: 'Separate the sources', note: 'Keep cited desk reading apart from primary fieldwork.' },
              { step: '03', title: 'Grade the evidence', note: 'High, Medium, Low, or Missing describe sources, not odds.' },
              { step: '04', title: 'Leave a dated choice', note: '30/60/90-day horizons with owners and a stop condition.' },
            ].map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-border bg-paper p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[12px] font-medium text-terracotta">
                      STAGE {stage.step}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-brass" />
                  </div>
                  <h3 className="font-serif text-[20px] text-navy mb-2">{stage.title}</h3>
                  <p className="text-[14px] leading-relaxed text-ink/80">{stage.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/approach"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-navy hover:text-terracotta transition-colors"
            >
              Read the full working method
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: DELIVERABLES */}
      <section className="bg-paper border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
                TANGIBLE OUTPUTS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy">
                A file a skeptic can audit.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-ink/85">
                Every deliverable is structured so a board member or operator can trace a conclusion back to its source, inspect the assumptions, and see what remains unanswered.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-border bg-ivory/70 divide-y divide-border overflow-hidden">
                {[
                  { id: 'DOC-01', name: 'Diagnostic memo', tag: 'Current-state narrative & decision rights' },
                  { id: 'DOC-02', name: 'Research design', tag: 'Decision questions & unfilled primary instruments' },
                  { id: 'DOC-03', name: 'Scored desk matrix with evidence grades', tag: 'High / Medium / Low / Missing per cell' },
                  { id: 'DOC-04', name: 'Competitor matrix', tag: 'Publicly described rivals with citations' },
                  { id: 'DOC-05', name: 'Risk register', tag: 'Evidenced constraints & open localization questions' },
                  { id: 'DOC-06', name: 'Scenarios with assumptions', tag: 'Base, low, and high cases with arithmetic' },
                  { id: 'DOC-07', name: '30/60/90-day plan', tag: 'Dated decisions, owners, and a stop condition' },
                ].map((doc) => (
                  <div
                    key={doc.id}
                    className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-paper/70 hover:bg-paper transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-brass">{doc.id}</span>
                      <span className="text-[15px] font-medium text-navy">{doc.name}</span>
                    </div>
                    <span className="text-[13px] text-slate">{doc.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: ILLUSTRATIVE WORK */}
      <section className="bg-navy text-ivory border-b border-ink py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-[#16273B] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-signal/40 bg-signal/15 text-[#F1AA89] font-mono text-[11px] uppercase tracking-wider">
                FICTIONAL EXAMPLE · NOT CLIENT RESULTS
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-paper">
                Representative work, not a scoreboard.
              </h2>
              <p className="text-[16px] leading-relaxed text-ivory/85">
                There are no published client counts, revenue figures, or testimonials on this site. The work page shows one labelled example of how a project could be structured. It is not a completed Helmsman engagement.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta hover:bg-[#9F4620] text-paper text-[14.5px] font-medium px-6 py-3.5 transition-colors"
              >
                Explore the illustrative scenario
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: INDUSTRIES AND USE CASES */}
      <section className="bg-chart-grid-paper border-b border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass mb-3">
                INTENDED SITUATIONS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy">
                Situations the offer is designed for.
              </h2>
            </div>
            <span className="font-mono text-[11.5px] text-slate">
              Designed use cases — not proof of completed projects.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Companies considering a new region',
                desc: 'Desk comparison of candidate markets and a roadmap for what to validate.',
              },
              {
                title: 'Operating-model questions',
                desc: 'A diagnostic of how work and decisions move today.',
              },
              {
                title: 'Offer and pricing choices',
                desc: 'Scenarios with assumptions on the page, kept separate from forecasts.',
              },
              {
                title: 'Research before fieldwork',
                desc: 'Competitive and customer research design that keeps unfilled instruments empty.',
              },
            ].map((item) => (
              <Link
                key={item.title}
                to="/industries"
                className="rounded-xl border border-border bg-paper p-6 hover:border-navy/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <MapPin className="w-4 h-4 text-brass mb-3" />
                  <h3 className="font-serif text-[19px] text-navy mb-2">{item.title}</h3>
                  <p className="text-[14px] leading-relaxed text-ink/80">{item.desc}</p>
                </div>
                <span className="mt-4 text-[13px] font-medium text-terracotta">
                  See use case →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: INSIGHTS */}
      <section className="bg-paper py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass mb-3">
                INSIGHTS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy">
                Practical notes from the way we would run the work.
              </h2>
            </div>
            <Link
              to="/insights"
              className="text-[14px] font-medium text-terracotta hover:underline"
            >
              View insights overview →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSIGHTS.map((article) => {
              const minutes = calculateReadingMinutes(article);
              return (
                <Link
                  key={article.slug}
                  to={`/insights/${article.slug}`}
                  className="group rounded-xl border border-border bg-ivory/60 p-7 sm:p-8 hover:border-navy/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate mb-4">
                      <span>
                        {article.code} · {article.category}
                      </span>
                      <span>{minutes} min read</span>
                    </div>
                    <h3 className="font-serif text-[24px] text-navy group-hover:text-terracotta transition-colors mb-3">
                      {article.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-ink/85">{article.summary}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border text-[13.5px] font-medium text-navy group-hover:text-terracotta flex items-center gap-1.5">
                    <span>Read note</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: CLOSING CTA */}
      <ClosingCta />
    </>
  );
};
