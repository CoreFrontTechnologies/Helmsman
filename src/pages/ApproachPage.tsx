import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { ClosingCta } from '../components/ClosingCta';

const STAGES = [
  {
    number: '01',
    title: 'Name the decision',
    body: 'The engagement starts from the choice in front of the team, not from a document type.',
  },
  {
    number: '02',
    title: 'Separate the sources',
    body: 'Desk research is reading you can cite. Primary research is interviews, surveys, or visits. Work that has not been done stays marked as not done.',
  },
  {
    number: '03',
    title: 'Grade the evidence',
    body: 'Each important cell gets a confidence grade that describes the source. The grade is not a probability of success.',
  },
  {
    number: '04',
    title: 'Leave a dated choice',
    body: 'A 30/60/90-day plan names the next decision, including the decision to validate further or to stop. It does not guarantee market success.',
  },
];

export const ApproachPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Our approach — Helmsman"
        description="We separate desk research from primary research. Primary research that has not been done stays on the list of work not done."
      />

      {/* Hero */}
      <section className="bg-chart-grid border-b border-border py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
            WORKING METHOD
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">Our approach</h1>
          <p className="text-[17.5px] leading-relaxed text-ink/85 max-w-3xl">
            We separate desk research from primary research. Primary research that has not been done stays on the list of work not done. A market can be marked for further validation without being marked for entry.
          </p>
        </div>
      </section>

      {/* Four-Stage Framework */}
      <section className="bg-paper border-b border-border py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STAGES.map((stage) => (
              <div
                key={stage.number}
                className="rounded-xl border border-border bg-ivory/50 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[12px] font-medium text-terracotta">
                      STAGE {stage.number}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full border border-navy bg-brass" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-[26px] text-navy mb-3">
                    {stage.number} — {stage.title}
                  </h2>
                  <p className="text-[15.5px] leading-relaxed text-ink/85">
                    {stage.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Operating Rules + Grading Key */}
      <section className="bg-ivory border-b border-border py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-border bg-paper p-7">
              <h3 className="font-serif text-2xl text-navy mb-2">
                Desk research stays labeled
              </h3>
              <p className="text-[15.5px] leading-relaxed text-ink/85">
                Public sources are cited as public sources. Interviews that did not happen are not summarized.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-paper p-7">
              <h3 className="font-serif text-2xl text-navy mb-2">
                A grade is not a probability
              </h3>
              <p className="text-[15.5px] leading-relaxed text-ink/85">
                Confidence describes the evidence in the cell. It does not describe the chance of success.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-paper p-7">
              <h3 className="font-serif text-2xl text-navy mb-2">
                Validation is not entry
              </h3>
              <p className="text-[15.5px] leading-relaxed text-ink/85">
                One market can be selected only for further validation. That is not a launch and not a guarantee.
              </p>
            </div>
          </div>

          {/* Evidence Grading Scale Card */}
          <div className="lg:col-span-5 rounded-2xl bg-navy text-ivory p-7 border border-ink space-y-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-brass mb-1">
                EVIDENCE GRADING SCALE
              </p>
              <h3 className="font-serif text-2xl text-paper">
                How cells are graded
              </h3>
            </div>
            <div className="space-y-4 text-[14px]">
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                <EvidenceBadge grade="High" dark />
                <p className="text-ivory/80 text-right">
                  Direct, recent, verifiable public or internal record.
                </p>
              </div>
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                <EvidenceBadge grade="Medium" dark />
                <p className="text-ivory/80 text-right">
                  Partial or indirect source requiring cross-checking.
                </p>
              </div>
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                <EvidenceBadge grade="Low" dark />
                <p className="text-ivory/80 text-right">
                  Thin, dated, or inferred from secondary commentary.
                </p>
              </div>
              <div className="flex items-start justify-between gap-4">
                <EvidenceBadge grade="Missing" dark />
                <p className="text-ivory/80 text-right">
                  No verified source or primary research not yet run.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10">
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-brass hover:underline"
              >
                See this scale applied in the illustrative scenario
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
};
