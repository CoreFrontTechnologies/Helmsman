import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ClosingCta } from '../components/ClosingCta';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="About Helmsman — Helmsman"
        description="Helmsman is the business transformation and market intelligence practice of Nxtfluencez LLC, registered in Delaware, United States."
      />

      <section className="bg-chart-grid border-b border-border py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
            PRACTICE PROFILE
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">About Helmsman</h1>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[17px] leading-[1.7] text-ink/90">
              Helmsman is the business transformation and market intelligence practice in this portfolio. The work covers diagnostics, go-to-market and customer-acquisition strategy, market selection and localization planning, research design, pricing scenarios, and workshops with 30/60/90-day plans.
            </p>
            <p className="text-[17px] leading-[1.7] text-ink/90">
              Desk research and primary research are different kinds of work. When primary research has not been done, Helmsman says so. Nothing on this site is offered as verified market research or as a guarantee of market success.
            </p>

            {/* Abstract Strategy Visual */}
            <div className="rounded-xl border border-border bg-ivory/60 p-6 sm:p-7 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal">
                OPERATING PRINCIPLE
              </p>
              <p className="font-serif text-2xl text-navy leading-snug">
                “A good strategy does not hide what is unknown. It makes the evidence, assumptions, gaps, and next decision visible.”
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/approach"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-terracotta hover:underline"
                >
                  Read our working approach
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-navy hover:underline"
                >
                  Inspect the illustrative scenario →
                </Link>
              </div>
            </div>
          </div>

          {/* Right Legal & Address Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-navy text-ivory p-7 border border-ink space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-brass mb-2">
                  LEGAL OPERATOR
                </p>
                <p className="text-[15px] leading-relaxed text-ivory/90">
                  Helmsman is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.
                </p>
              </div>

              <div className="pt-4 border-t border-white/15">
                <p className="font-mono text-[11px] uppercase tracking-wider text-brass mb-2">
                  COMPANY ADDRESS
                </p>
                <address className="not-italic text-[15px] leading-relaxed text-paper">
                  8 The Green
                  <br />
                  STE A
                  <br />
                  Dover, DE 19901
                  <br />
                  United States
                </address>
                <p className="mt-3 text-[13px] leading-relaxed text-slate">
                  This address is published as the company address supplied for the site. It is not described as a place to visit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
};
