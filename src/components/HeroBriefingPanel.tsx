import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { EvidenceBadge, type EvidenceGrade } from './EvidenceBadge';

type TabKey = 'matrix' | 'horizon' | 'questions';

const MATRIX_ROWS: {
  criterion: string;
  sourceType: 'Desk' | 'Primary';
  a: EvidenceGrade;
  b: EvidenceGrade;
  c: EvidenceGrade;
}[] = [
  { criterion: 'Published regulatory rules', sourceType: 'Desk', a: 'High', b: 'High', c: 'Medium' },
  { criterion: 'Competitor public pricing', sourceType: 'Desk', a: 'Medium', b: 'High', c: 'Low' },
  { criterion: 'Language & support scope', sourceType: 'Desk', a: 'Low', b: 'Medium', c: 'Missing' },
  { criterion: 'Buyer willingness to pay', sourceType: 'Primary', a: 'Missing', b: 'Missing', c: 'Missing' },
];

export const HeroBriefingPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('matrix');

  return (
    <div className="rounded-2xl bg-[#131D2B] text-ivory border border-ink shadow-2xl p-5 sm:p-6">
      {/* Top Document Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-brass">
            ILLUSTRATIVE WORKING FILE
          </p>
          <p className="text-[12.5px] text-ivory/70 mt-0.5">
            Sample market-selection briefing. Not client data.
          </p>
        </div>
        <span className="font-mono text-[10.5px] px-2.5 py-1 rounded-full border border-white/15 bg-white/5 text-ivory/80">
          STATUS: DESK ONLY
        </span>
      </div>

      {/* Interactive Tabs (Mailwright-style pill tabs) */}
      <div className="flex flex-wrap gap-2 mt-4" role="tablist" aria-label="Briefing sections">
        {(
          [
            { key: 'matrix', label: 'Desk Matrix' },
            { key: 'horizon', label: '30 / 60 / 90 Plan' },
            { key: 'questions', label: 'Unanswered' },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-colors ${
                active
                  ? 'bg-paper text-navy'
                  : 'border border-white/15 text-ivory/75 hover:text-paper hover:border-white/30'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Inner Panel */}
      <div className="mt-4 rounded-xl bg-[#0D1520] border border-white/10 p-4">
        {activeTab === 'matrix' && (
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate pb-2.5 border-b border-white/10">
              <span>Criterion (Example)</span>
              <div className="flex items-center gap-4 sm:gap-6 pr-1">
                <span>Mkt A</span>
                <span>Mkt B</span>
                <span>Mkt C</span>
              </div>
            </div>

            <div className="divide-y divide-white/10">
              {MATRIX_ROWS.map((row) => (
                <div
                  key={row.criterion}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-[13px] font-medium text-paper">
                      {row.criterion}
                    </div>
                    <div className="font-mono text-[10.5px] text-slate">
                      Source: {row.sourceType === 'Desk' ? 'Public desk source' : 'Primary (not yet run)'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <EvidenceBadge grade={row.a} dark />
                    <EvidenceBadge grade={row.b} dark />
                    <EvidenceBadge grade={row.c} dark />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-white/10 flex items-start gap-2.5 text-[12px] text-ivory/80">
              <AlertCircle className="w-4 h-4 text-signal shrink-0 mt-0.5" />
              <span>
                <strong className="text-paper font-medium">Triage note:</strong> Market B is flagged only for further validation. Zero markets are marked for launch.
              </span>
            </div>
          </div>
        )}

        {activeTab === 'horizon' && (
          <div className="space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-brass">
              Dated Decision Pathway (Example)
            </div>
            {[
              {
                day: 'DAY 30',
                decision: 'Approve or revise the 8 selection criteria and desk matrix.',
                gate: 'Desk sources cited; Missing cells left explicit.',
              },
              {
                day: 'DAY 60',
                decision: 'Decide whether to commission primary interviews for Market B.',
                gate: 'Research design approved; budget & owner assigned.',
              },
              {
                day: 'DAY 90',
                decision: 'Choose next step: proceed to localization scoping or stop.',
                gate: 'Primary evidence reviewed, or stop condition triggered.',
              },
            ].map((item) => (
              <div
                key={item.day}
                className="p-3 rounded-lg bg-white/[0.03] border border-white/10 flex items-start gap-3"
              >
                <span className="font-mono text-[11px] font-medium text-brass bg-brass/15 border border-brass/30 px-2 py-0.5 rounded shrink-0">
                  {item.day}
                </span>
                <div className="space-y-0.5">
                  <div className="text-[13px] font-medium text-paper">{item.decision}</div>
                  <div className="text-[12px] text-slate">Required evidence: {item.gate}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-signal">
              What Nobody Has Asked Yet
            </div>
            <p className="text-[13px] text-ivory/85 leading-relaxed">
              Public filings and competitor websites cannot answer these questions. They remain open until primary fieldwork is commissioned:
            </p>
            <ul className="space-y-2 text-[12.5px] text-ivory/80">
              <li className="p-2.5 rounded-lg border border-dashed border-white/20 bg-white/[0.02]">
                1. How do local buyers actually budget and approve this category?
              </li>
              <li className="p-2.5 rounded-lg border border-dashed border-white/20 bg-white/[0.02]">
                2. Which onboarding or support language requirement blocks adoption?
              </li>
              <li className="p-2.5 rounded-lg border border-dashed border-white/20 bg-white/[0.02]">
                3. What switching cost keeps buyers with incumbent providers?
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-slate">
          Grades describe sources, not odds of success.
        </span>
        <Link
          to="/work"
          className="inline-flex items-center gap-1.5 rounded-full bg-terracotta hover:bg-[#9F4620] text-paper text-[12.5px] font-medium px-4 py-2 transition-colors"
        >
          Inspect full example
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
