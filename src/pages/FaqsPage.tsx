import React from 'react';
import { SeoHead } from '../components/SeoHead';
import { FaqAccordion } from '../components/FaqAccordion';
import { ClosingCta } from '../components/ClosingCta';
import { GENERAL_FAQS, SERVICE_FAQS } from '../data/faqs';

export const FaqsPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="FAQs — Questions about working with Helmsman"
        description="Questions about working with Helmsman, evidence discipline, market selection, and legal operator details."
      />

      <section className="bg-chart-grid border-b border-border py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">
            Questions about working with Helmsman
          </h1>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-navy">
              General &amp; practice questions
            </h2>
            <FaqAccordion items={GENERAL_FAQS} showCategory />
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-navy">
              Service-specific questions
            </h2>
            <FaqAccordion items={SERVICE_FAQS} showCategory />
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
};
