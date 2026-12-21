import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ClosingCta } from '../components/ClosingCta';
import { SERVICES } from '../data/services';

export const ServicesOverviewPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Services — Helmsman"
        description="Each Helmsman service names who it is for, what is included, what is not, and how progress is judged. Nothing here promises a predetermined result."
      />

      {/* Header */}
      <section className="bg-chart-grid border-b border-border py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
              ADVISORY DIRECTORY
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-navy">Services</h1>
            <p className="text-[17px] leading-relaxed text-ink/85">
              Each service below names who it is for, what is included, what is not, and how progress is judged. Nothing here promises a predetermined result.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Service Directory */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="rounded-xl border border-border bg-ivory/45 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Summary */}
              <div className="lg:col-span-5 space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-brass">
                  {service.number} · {service.category}
                </div>
                <h2 className="font-serif text-2xl sm:text-[28px] text-navy leading-tight">
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-terracotta transition-colors"
                  >
                    {service.title}
                  </Link>
                </h2>
                <p className="text-[15.5px] leading-relaxed text-ink/85">
                  {service.shortDescription}
                </p>
                <div className="pt-2">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-slate mb-1">
                    WHO IT IS FOR
                  </p>
                  <p className="text-[14px] text-ink/80 leading-relaxed">
                    {service.whoItIsFor}
                  </p>
                </div>
                <div className="pt-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-navy hover:bg-ink text-paper text-[13.5px] font-medium px-5 py-2.5 transition-colors"
                  >
                    Full service specification
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Scope Comparison */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-lg border border-border bg-paper p-5">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-teal mb-3">
                    Included
                  </h3>
                  <ul className="space-y-2.5 text-[13.5px] text-ink/85">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-border bg-paper p-5">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-signal mb-3">
                    Not included
                  </h3>
                  <ul className="space-y-2.5 text-[13.5px] text-ink/80">
                    {service.notIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Minus className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCta
        secondaryLink={{ label: 'Explore the illustrative scenario', to: '/work' }}
      />
    </>
  );
};
