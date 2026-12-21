import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ClosingCta } from '../components/ClosingCta';
import { INSIGHTS, calculateReadingMinutes } from '../data/insights';

export const InsightsOverviewPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Insights — Helmsman"
        description="Notes on the work, not a library of claimed results. Practical essays on desk research, primary research, and evidence grading."
      />

      <section className="bg-chart-grid border-b border-border py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
            INSIGHTS
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy">
            Notes on the work, not a library of claimed results.
          </h1>
          <p className="text-[17px] leading-relaxed text-ink/85 max-w-2xl">
            Two practical notes explaining why Helmsman separates desk sources from primary fieldwork, and why a validation shortlist is not a market-entry decision.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {INSIGHTS.map((article) => {
            const minutes = calculateReadingMinutes(article);
            return (
              <Link
                key={article.slug}
                to={`/insights/${article.slug}`}
                className="group rounded-xl border border-border bg-ivory/50 p-8 hover:border-navy/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate mb-5">
                    <span>
                      {article.code} · {article.category}
                    </span>
                    <span>{minutes} min read</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-[28px] text-navy group-hover:text-terracotta transition-colors mb-3">
                    {article.title}
                  </h2>
                  <p className="text-[15.5px] leading-relaxed text-ink/85">
                    {article.summary}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-border flex items-center justify-between text-[14px] font-medium text-navy group-hover:text-terracotta">
                  <span>Read note</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <ClosingCta />
    </>
  );
};
