import React from 'react';
import { SeoHead } from '../components/SeoHead';

export const PrivacyLegalPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Privacy and legal notice — Helmsman"
        description="Describes the Helmsman website as it is built today. Helmsman is a brand of Nxtfluencez LLC, registered in Delaware, United States."
      />

      <section className="bg-chart-grid border-b border-border py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
            LEGAL &amp; SITE NOTICE
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">
            Privacy and legal notice
          </h1>
          <p className="text-[16.5px] leading-relaxed text-ink/85 max-w-3xl">
            This page describes the Helmsman website as it is built today. It is not a complete privacy policy or a set of commercial terms, and it should be reviewed by counsel before the site is treated as the company’s legal notice.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-xl border border-border bg-ivory/50 p-7 space-y-3">
            <h2 className="font-serif text-2xl text-navy">What this website does</h2>
            <p className="text-[15.5px] leading-relaxed text-ink/90">
              The pages are static files. There is no account, no payment, and no analytics or advertising tag in this build. The contact form does not transmit what you type. It checks the fields in your browser and then tells you that nothing was sent.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-ivory/50 p-7 space-y-3">
            <h2 className="font-serif text-2xl text-navy">What is not published here</h2>
            <p className="text-[15.5px] leading-relaxed text-ink/90">
              Refund rules, fees, response-time promises, and contract terms are not stated on this website. Any engagement would need its own written agreement.
            </p>
          </div>

          <div className="rounded-xl border border-navy bg-navy text-ivory p-7 space-y-4">
            <h2 className="font-serif text-2xl text-paper">Legal operator</h2>
            <p className="text-[15.5px] leading-relaxed text-ivory/90">
              Helmsman is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.
            </p>
            <address className="not-italic text-[15px] leading-relaxed text-paper">
              8 The Green, STE A, Dover, DE 19901, United States.
            </address>
            <p className="text-[13.5px] text-slate">
              This is the company address supplied for the site, not a visitor office.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
