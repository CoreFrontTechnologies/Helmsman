import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Minus } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { FaqAccordion } from '../components/FaqAccordion';
import { ClosingCta } from '../components/ClosingCta';
import { getServiceBySlug, SERVICES } from '../data/services';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <>
      <SeoHead
        title={`${service.title} — Helmsman`}
        description={service.shortDescription}
      />

      {/* Top Breadcrumb + Hero */}
      <section className="bg-chart-grid border-b border-border py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-slate mb-6">
            <Link to="/" className="hover:text-navy transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:text-navy transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-navy font-medium">{service.title}</span>
          </nav>

          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass mb-3">
            SERVICE {service.number} · {service.category}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy mb-5">
            {service.title}
          </h1>
          <p className="text-[18px] leading-relaxed text-ink/85 max-w-3xl">
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-paper border-b border-border py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Who it is for & Job to be done */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-ivory/60 p-7">
              <h2 className="font-mono text-[11px] uppercase tracking-wider text-brass mb-3">
                Who it is for
              </h2>
              <p className="text-[16px] leading-relaxed text-navy font-medium">
                {service.whoItIsFor}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-ivory/60 p-7">
              <h2 className="font-mono text-[11px] uppercase tracking-wider text-teal mb-3">
                The job to be done
              </h2>
              <p className="text-[15.5px] leading-relaxed text-ink/85">
                {service.jobToBeDone}
              </p>
            </div>
          </div>

          {/* Included vs Not Included */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-paper p-7">
              <h2 className="font-serif text-2xl text-navy mb-4 pb-3 border-b border-border">
                Included
              </h2>
              <ul className="space-y-3">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-ink/90">
                    <Check className="w-4 h-4 text-teal shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-navy bg-navy text-ivory p-7">
              <h2 className="font-serif text-2xl text-paper mb-4 pb-3 border-b border-white/15">
                Not included
              </h2>
              <ul className="space-y-3">
                {service.notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-ivory/85">
                    <Minus className="w-4 h-4 text-signal shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Deliverables & Client Supplies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-ivory/50 p-7">
              <h2 className="font-serif text-2xl text-navy mb-4">Deliverables</h2>
              <ul className="space-y-2.5">
                {service.deliverables.map((d, i) => (
                  <li key={d} className="flex items-center gap-3 text-[15px] text-ink">
                    <span className="font-mono text-[11px] text-brass">0{i + 1}</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-ivory/50 p-7">
              <h2 className="font-serif text-2xl text-navy mb-4">
                What the client needs to supply
              </h2>
              <ul className="space-y-2.5">
                {service.clientSupplies.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[15px] text-ink/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-navy shrink-0 mt-2" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* How the work is carried out */}
          <div className="rounded-xl border border-border bg-chart-grid-paper p-7 sm:p-9">
            <h2 className="font-serif text-2xl sm:text-3xl text-navy mb-6">
              How the work is carried out
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {service.howItIsCarriedOut.map((step, index) => (
                <div
                  key={step}
                  className="rounded-lg border border-border bg-paper p-5 flex flex-col justify-between"
                >
                  <span className="font-mono text-[11px] text-terracotta mb-3">
                    STEP 0{index + 1}
                  </span>
                  <p className="text-[14.5px] leading-relaxed text-navy font-medium">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How progress is measured */}
          <div className="rounded-xl border-l-4 border-brass bg-ivory p-7">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-brass mb-2">
              HOW PROGRESS IS MEASURED
            </h2>
            <p className="text-[16px] leading-relaxed text-navy">
              {service.howProgressIsMeasured}
            </p>
          </div>

          {/* Service FAQs */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-navy">
              Questions about this service
            </h2>
            <FaqAccordion items={service.faqs} />
          </div>

          {/* Related Services */}
          <div className="pt-6 border-t border-border">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-slate mb-4">
              RELATED SERVICES
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group rounded-xl border border-border bg-ivory/50 p-5 hover:border-navy/40 transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-[10.5px] text-brass block mb-1">
                      {rel.number} · {rel.category}
                    </span>
                    <span className="font-serif text-[19px] text-navy group-hover:text-terracotta transition-colors">
                      {rel.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate group-hover:text-terracotta shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
};
