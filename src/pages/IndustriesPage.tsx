import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Sliders, FileText } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ClosingCta } from '../components/ClosingCta';

const USE_CASES = [
  {
    code: 'SITUATION 01',
    icon: Compass,
    title: 'Companies considering a new region',
    description:
      'Desk comparison of candidate markets, a competitor matrix, and a roadmap for what to validate. The work page is this situation, and the company there is fictional.',
    relatedService: {
      label: 'Market selection and localization planning',
      to: '/services/market-selection-and-localization-planning',
    },
    extraLink: {
      label: 'Inspect the illustrative scenario',
      to: '/work',
    },
  },
  {
    code: 'SITUATION 02',
    icon: Layers,
    title: 'Operating-model questions',
    description:
      'A diagnostic of how work and decisions move today. Helmsman does not claim to have already transformed an organization.',
    relatedService: {
      label: 'Transformation diagnostics',
      to: '/services/transformation-diagnostics',
    },
  },
  {
    code: 'SITUATION 03',
    icon: Sliders,
    title: 'Offer and pricing choices',
    description:
      'Scenarios with assumptions on the page. Useful when the argument is about price or packaging, and not a substitute for customer research you have not run.',
    relatedService: {
      label: 'Pricing and scenario analysis',
      to: '/services/pricing-and-scenario-analysis',
    },
  },
  {
    code: 'SITUATION 04',
    icon: FileText,
    title: 'Research before fieldwork',
    description:
      'A design for competitive and customer research that keeps unfilled instruments empty. Commissioning the fieldwork is a later decision.',
    relatedService: {
      label: 'Competitive and customer research design',
      to: '/services/competitive-and-customer-research-design',
    },
  },
];

export const IndustriesPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Industries and use cases — Helmsman"
        description="Situations the Helmsman offer is designed for. They are not a claim that Helmsman has already completed a project in each one."
      />

      <section className="bg-chart-grid border-b border-border py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
              INTENDED APPLICATIONS
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy">
              Industries and use cases
            </h1>
            <p className="text-[17px] leading-relaxed text-ink/85">
              These are situations the offer is designed for. They are not a claim that Helmsman has already completed a project in each one.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="rounded-xl border border-border bg-ivory/50 p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-teal">
                      {item.code} · DESIGNED USE CASE
                    </span>
                    <Icon className="w-5 h-5 text-brass" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-[26px] text-navy mb-3">
                    {item.title}
                  </h2>
                  <p className="text-[15.5px] leading-relaxed text-ink/85">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={item.relatedService.to}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-navy hover:text-terracotta transition-colors"
                  >
                    <span>{item.relatedService.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {item.extraLink && (
                    <Link
                      to={item.extraLink.to}
                      className="text-[13px] font-medium text-terracotta hover:underline"
                    >
                      {item.extraLink.label} →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ClosingCta />
    </>
  );
};
