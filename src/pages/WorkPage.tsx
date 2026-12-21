import React, { useState } from 'react';
import { AlertTriangle, Calendar, CheckSquare, FileText, ShieldAlert } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EvidenceBadge, type EvidenceGrade } from '../components/EvidenceBadge';
import { ClosingCta } from '../components/ClosingCta';

interface MatrixCriterion {
  id: string;
  label: string;
  sourceType: 'Desk' | 'Primary (unfilled)';
  marketA: EvidenceGrade;
  marketB: EvidenceGrade;
  marketC: EvidenceGrade;
}

const MATRIX_CRITERIA: MatrixCriterion[] = [
  { id: 'C1', label: 'Criterion 1 — Public registration & filing rules', sourceType: 'Desk', marketA: 'High', marketB: 'High', marketC: 'Medium' },
  { id: 'C2', label: 'Criterion 2 — Published language & support requirements', sourceType: 'Desk', marketA: 'Medium', marketB: 'High', marketC: 'Low' },
  { id: 'C3', label: 'Criterion 3 — Public competitor pricing visibility', sourceType: 'Desk', marketA: 'Medium', marketB: 'High', marketC: 'Low' },
  { id: 'C4', label: 'Criterion 4 — Payment & invoicing documentation', sourceType: 'Desk', marketA: 'High', marketB: 'Medium', marketC: 'Missing' },
  { id: 'C5', label: 'Criterion 5 — Official sector statistics availability', sourceType: 'Desk', marketA: 'Low', marketB: 'Medium', marketC: 'Missing' },
  { id: 'C6', label: 'Criterion 6 — Partner / channel public directory', sourceType: 'Desk', marketA: 'Low', marketB: 'Medium', marketC: 'Low' },
  { id: 'C7', label: 'Criterion 7 — Localization & compliance open questions', sourceType: 'Desk', marketA: 'Medium', marketB: 'Medium', marketC: 'Missing' },
  { id: 'C8', label: 'Criterion 8 — Direct buyer preference & willingness to pay', sourceType: 'Primary (unfilled)', marketA: 'Missing', marketB: 'Missing', marketC: 'Missing' },
];

const SAMPLE_FIGURES = [
  {
    figure: 'Candidate markets in desk file',
    value: '3',
    meaning: 'Market A, Market B and Market C. Fictional labels, not a recommendation of a real region.',
  },
  {
    figure: 'Criteria',
    value: '8',
    meaning: 'Set before mock scoring.',
  },
  {
    figure: 'Cells in example matrix',
    value: '24',
    meaning: '3 multiplied by 8. Each cell is a desk note with a grade, or explicitly Missing.',
  },
  {
    figure: 'Markets marked only for further validation',
    value: '1',
    meaning: 'Market B in the mock file. This is triage for more work, not entry.',
  },
  {
    figure: 'Markets marked for launch',
    value: '0',
    meaning: 'The example does not select a market to enter.',
  },
  {
    figure: 'Primary research completed',
    value: 'None',
    meaning: 'No interviews, surveys or site visits.',
  },
];

export const WorkPage: React.FC = () => {
  const [selectedMarket, setSelectedMarket] = useState<'ALL' | 'A' | 'B' | 'C'>('ALL');

  return (
    <>
      <SeoHead
        title="Illustrative Scenario — Work — Helmsman"
        description="Illustrative scenario — not a real client engagement or reported result. A desk review of three fictional markets for an example company considering a new region."
      />

      {/* Prominent Fictional Disclaimer Banner */}
      <div className="bg-navy text-ivory border-b border-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-3">
          <AlertTriangle className="w-4 h-4 text-signal shrink-0" />
          <p className="font-mono text-[12px] tracking-wide text-paper">
            Illustrative scenario — not a real client engagement or reported result.
          </p>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-chart-grid border-b border-border py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal/15 border border-signal/35 text-[#9F4920] font-mono text-[11px] uppercase tracking-wider">
            FICTIONAL EXAMPLE · DESK EXERCISE ONLY
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-navy leading-[1.1]">
            A desk review of three markets for an example company considering a new region.
          </h1>
          <p className="text-[16.5px] sm:text-[17.5px] leading-relaxed text-ink/85 max-w-3xl">
            Example company considering a new region, not a client. The example is a fictional company deciding whether to study a new region. Three candidate markets are compared from public sources. No interviews, no survey, and no site visit are included, because that primary research has not been done. This is a layout for the method, not a Helmsman engagement and not verified market research.
          </p>
        </div>
      </section>

      {/* Challenge, Starting Assumptions, Strategy */}
      <section className="bg-paper border-b border-border py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-xl border border-border bg-ivory/60 p-7 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-brass">
                01 · CHALLENGE
              </p>
              <h2 className="font-serif text-2xl text-navy">
                A folder of links treated as a choice
              </h2>
              <p className="text-[15px] leading-relaxed text-ink/85">
                The fictional team had three favorite markets and a folder of links. They were about to brief the links as a choice to enter. They had no criteria, no confidence grades, no competitor matrix, no risk register, and no date on which they would decide what to do next.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-border bg-ivory/60 p-7 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal">
                02 · STARTING ASSUMPTIONS
              </p>
              <h2 className="font-serif text-2xl text-navy">
                Rules locked before scoring
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14px] text-ink/85 pt-1">
                {[
                  'Three candidate markets: Market A, Market B, and Market C.',
                  'Eight criteria are set before scoring.',
                  'The mock matrix has one cell per market per criterion.',
                  'Evidence grades are High, Medium, Low, or Missing.',
                  'A grade describes the source, not the chance of commercial success.',
                  'Primary research is out of scope because it has not been done.',
                  'One market may be marked only for further validation. None may be marked for launch.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brass shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-navy bg-navy text-ivory p-7 sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-wider text-brass mb-2">
              03 · STRATEGY
            </p>
            <p className="text-[16.5px] leading-relaxed text-ivory/90 max-w-4xl">
              Agree the eight criteria, fill a desk matrix from public sources, grade every cell, and build a competitor matrix and a risk register from the same kind of sources. Use the grades to mark one market only for further validation, then write a 90-day decision roadmap whose job is to decide whether primary research should be commissioned.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 24-Cell Mock Market Comparison Matrix */}
      <section className="bg-chart-grid-paper border-b border-border py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-brass mb-2">
                ILLUSTRATIVE 24-CELL MATRIX (3 MARKETS × 8 CRITERIA)
              </p>
              <h2 className="font-serif text-3xl text-navy">
                Mock market comparison matrix
              </h2>
              <p className="text-[14.5px] text-ink/80 mt-1">
                Illustrative scenario — neutral placeholder criteria showing source grades and explicit Missing states.
              </p>
            </div>

            {/* Filter by market */}
            <div className="flex flex-wrap items-center gap-1.5 bg-paper border border-border rounded-full p-1 self-start shrink-0">
              {(['ALL', 'A', 'B', 'C'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedMarket(m)}
                  className={`whitespace-nowrap px-3.5 py-1 rounded-full text-[12px] font-mono transition-colors ${
                    selectedMarket === m
                      ? 'bg-navy text-paper'
                      : 'text-ink/75 hover:text-navy'
                  }`}
                >
                  {m === 'ALL' ? 'All Markets' : `Market ${m}`}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-paper overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-border bg-ivory/70 text-[11px] font-mono uppercase tracking-wider text-slate">
                  <th className="py-3.5 px-5">Criterion (Placeholder)</th>
                  <th className="py-3.5 px-4">Source Type</th>
                  {(selectedMarket === 'ALL' || selectedMarket === 'A') && (
                    <th className="py-3.5 px-4">Market A</th>
                  )}
                  {(selectedMarket === 'ALL' || selectedMarket === 'B') && (
                    <th className="py-3.5 px-4 bg-teal/5 text-teal">
                      Market B (Validation Triage)
                    </th>
                  )}
                  {(selectedMarket === 'ALL' || selectedMarket === 'C') && (
                    <th className="py-3.5 px-4">Market C</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[14px]">
                {MATRIX_CRITERIA.map((row) => (
                  <tr key={row.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-3.5 px-5 font-medium text-navy">{row.label}</td>
                    <td className="py-3.5 px-4 font-mono text-[11.5px] text-slate">
                      {row.sourceType}
                    </td>
                    {(selectedMarket === 'ALL' || selectedMarket === 'A') && (
                      <td className="py-3.5 px-4">
                        <EvidenceBadge grade={row.marketA} />
                      </td>
                    )}
                    {(selectedMarket === 'ALL' || selectedMarket === 'B') && (
                      <td className="py-3.5 px-4 bg-teal/[0.03]">
                        <EvidenceBadge grade={row.marketB} />
                      </td>
                    )}
                    {(selectedMarket === 'ALL' || selectedMarket === 'C') && (
                      <td className="py-3.5 px-4">
                        <EvidenceBadge grade={row.marketC} />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-lg border border-border bg-paper px-5 py-3.5 text-[13px] text-ink/85 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-navy">Outcome of triage:</strong> Market B is flagged only for further validation. Markets A and C remain unresolved. Zero markets are marked for launch.
            </span>
            <span className="font-mono text-[11px] text-slate">
              24 cells = 3 markets × 8 criteria
            </span>
          </div>
        </div>
      </section>

      {/* Scope, Timeline (4 weeks), and 90-Day Roadmap */}
      <section className="bg-paper border-b border-border py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Scope & Deliverables + What would be measured */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-ivory/50 p-7">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-4 h-4 text-brass" />
                <h2 className="font-serif text-2xl text-navy">Scope and deliverables</h2>
              </div>
              <ul className="space-y-2.5 text-[15px] text-ink/85">
                {[
                  'Desk research on 3 candidate markets.',
                  'A matrix of 3 markets scored against 8 criteria.',
                  'Evidence and confidence grades on the cells.',
                  'A competitor matrix and a risk register.',
                  'A 90-day decision roadmap.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-navy shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-ivory/50 p-7">
              <div className="flex items-center gap-2 mb-4">
                <CheckSquare className="w-4 h-4 text-teal" />
                <h2 className="font-serif text-2xl text-navy">What would be measured</h2>
              </div>
              <ul className="space-y-2.5 text-[15px] text-ink/85">
                {[
                  'Whether each of the 24 cells has a source note or is marked Missing.',
                  'Whether confidence grades follow the written rule.',
                  'Whether the competitor matrix cites public sources and avoids a market-share claim.',
                  'Whether the roadmap’s day-90 decision can still be a stop.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4-Week Timeline */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-brass mb-1">
                  FOUR WEEKS IN THE EXAMPLE
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-navy">
                  Desk exercise timeline
                </h2>
              </div>
              <span className="font-mono text-[12px] text-signal bg-signal/10 border border-signal/30 px-3 py-1 rounded-full self-start">
                No fieldwork week · Primary research not done
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { week: 'WEEK 1', text: 'Lock the eight criteria and grading rule.' },
                { week: 'WEEK 2', text: 'Fill the matrix from desk sources.' },
                { week: 'WEEK 3', text: 'Draft the competitor matrix and risk register.' },
                { week: 'WEEK 4', text: 'Write the 90-day decision roadmap.' },
              ].map((w) => (
                <div key={w.week} className="rounded-xl border border-border bg-ivory/60 p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-terracotta mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{w.week}</span>
                  </div>
                  <p className="text-[14.5px] font-medium text-navy leading-relaxed">
                    {w.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 90-Day Decision Roadmap */}
          <div className="rounded-2xl bg-navy text-ivory p-7 sm:p-9 border border-ink space-y-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-brass mb-1">
                90-DAY DECISION ROADMAP (ILLUSTRATIVE)
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-paper">
                Deciding whether to commission primary research
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  horizon: 'DAY 30',
                  title: 'Review desk file & grading',
                  detail: 'Confirm Market B as the sole validation candidate or revise criteria.',
                },
                {
                  horizon: 'DAY 60',
                  title: 'Commission or hold fieldwork',
                  detail: 'Approve primary research instruments for Market B, or defer.',
                },
                {
                  horizon: 'DAY 90',
                  title: 'Proceed to scoping or stop',
                  detail: 'Review primary findings if run, or trigger the stop condition.',
                },
              ].map((step) => (
                <div key={step.horizon} className="rounded-xl bg-white/[0.04] border border-white/10 p-5">
                  <span className="font-mono text-[11px] text-brass block mb-2">
                    {step.horizon}
                  </span>
                  <h3 className="font-serif text-[19px] text-paper mb-1.5">{step.title}</h3>
                  <p className="text-[13.5px] text-ivory/80 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sample Figures Table & Arithmetic */}
      <section className="bg-ivory border-b border-border py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-brass">
              SAMPLE FIGURES
            </p>
            <h2 className="font-serif text-3xl text-navy">
              Illustrative counts and what they mean
            </h2>
          </div>

          <div className="rounded-xl border border-border bg-paper overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border bg-ivory/70 text-[11px] font-mono uppercase tracking-wider text-slate">
                  <th className="py-3.5 px-5">Sample figure</th>
                  <th className="py-3.5 px-5">Value</th>
                  <th className="py-3.5 px-5">What it means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[14.5px]">
                {SAMPLE_FIGURES.map((row) => (
                  <tr key={row.figure}>
                    <td className="py-3.5 px-5 font-medium text-navy">{row.figure}</td>
                    <td className="py-3.5 px-5 font-mono font-medium text-terracotta">
                      {row.value}
                    </td>
                    <td className="py-3.5 px-5 text-ink/85">{row.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-border bg-paper p-7 space-y-4">
            <h3 className="font-serif text-2xl text-navy">
              How the sample numbers are calculated
            </h3>
            <p className="text-[15.5px] leading-relaxed text-ink/85">
              Three candidate markets are scored against eight criteria in the example matrix. 3 × 8 = 24 cells. Each of the 24 cells is a desk-research note with an evidence grade, or it is marked Missing. The grades are High, Medium, Low, and Missing. They describe the source in front of the reader. They are not a probability of market success.
            </p>
            <p className="text-[15.5px] leading-relaxed text-ink/85">
              In the mock output, one market, Market B, is selected only for further validation. Markets A and C stay unresolved.
            </p>
            <p className="text-[15.5px] leading-relaxed text-ink/85">
              1 market flagged out of 3 reviewed is a triage count, not a win rate. The competitor matrix is a separate table of publicly described rivals and is not added into the 24. The 90-day roadmap decides whether to commission primary research. It does not decide to launch.
            </p>
          </div>
        </div>
      </section>

      {/* Limitations, Lessons, Evidence Required */}
      <section className="bg-paper py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-xl border border-border bg-ivory/50 p-7 space-y-3">
            <div className="flex items-center gap-2 text-signal">
              <ShieldAlert className="w-4 h-4" />
              <h2 className="font-mono text-[11px] uppercase tracking-wider">Limitations</h2>
            </div>
            <ul className="space-y-2.5 text-[14px] leading-relaxed text-ink/85">
              <li>• The company and the three markets are fictional.</li>
              <li>• The matrix is desk research. It is not verified market research.</li>
              <li>• Primary research has not been done.</li>
              <li>• Empty interview and survey instruments would be honest. Filled ones would be fiction.</li>
              <li>• Selecting Market B for further validation is not a decision to enter.</li>
              <li>• Confidence grades are judgments about sources in the example. They are not odds.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-ivory/50 p-7 space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-brass">
              Lessons
            </h2>
            <ul className="space-y-2.5 text-[14px] leading-relaxed text-ink/85">
              <li>• Lock the criteria before reading.</li>
              <li>• A Missing cell is a result.</li>
              <li>• Do not fill gaps with plausible-sounding invention.</li>
              <li>• The next decision can be to commission primary research or stop.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-ivory/50 p-7 space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-teal">
              Evidence required for a real case study
            </h2>
            <ul className="space-y-2.5 text-[14px] leading-relaxed text-ink/85">
              <li>• Public sources behind each of the 24 cells, with dates.</li>
              <li>• The agreed grading rule.</li>
              <li>• Competitor matrix and risk register with sources.</li>
              <li>• If primary research is later completed, its instruments, sample and dates.</li>
            </ul>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
};
