import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ClosingCta } from '../components/ClosingCta';
import { calculateReadingMinutes, getInsightBySlug } from '../data/insights';

export const InsightArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getInsightBySlug(slug) : undefined;

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const related = getInsightBySlug(article.relatedSlug);
  const readingMinutes = calculateReadingMinutes(article);

  return (
    <>
      <SeoHead
        title={`${article.title} — Insights — Helmsman`}
        description={article.summary}
      />

      {/* Article Header */}
      <section className="bg-chart-grid border-b border-border py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-slate mb-6">
            <Link to="/" className="hover:text-navy transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/insights" className="hover:text-navy transition-colors">
              Insights
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-navy font-medium">{article.code}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-brass mb-4">
            <span>{article.code}</span>
            <span>·</span>
            <span>{article.category}</span>
            <span>·</span>
            <span className="text-slate">{readingMinutes} min read</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl text-navy leading-[1.1] mb-5">
            {article.title}
          </h1>
          <p className="text-[18px] leading-relaxed text-ink/85">{article.summary}</p>
        </div>
      </section>

      {/* Editorial Body */}
      <article className="bg-paper py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-[28px] text-navy">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-[16.5px] leading-[1.72] text-ink/90">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pl-1 pt-1">
                  {section.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-[15.5px] leading-relaxed text-ink/85"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0 mt-2.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.pullQuote && (
                <blockquote className="my-6 rounded-r-xl border-l-4 border-brass bg-ivory px-6 py-5 font-serif text-xl sm:text-[22px] leading-snug text-navy">
                  “{section.pullQuote}”
                </blockquote>
              )}
            </section>
          ))}

          {/* Related Note */}
          {related && (
            <div className="pt-10 border-t border-border">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate mb-3">
                NEXT NOTE
              </p>
              <Link
                to={`/insights/${related.slug}`}
                className="group rounded-xl border border-border bg-ivory/60 p-6 hover:border-navy/40 transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-[11px] text-brass block mb-1">
                    {related.code} · {related.category}
                  </span>
                  <span className="font-serif text-xl text-navy group-hover:text-terracotta transition-colors">
                    {related.title}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-slate group-hover:text-terracotta shrink-0" />
              </Link>
            </div>
          )}
        </div>
      </article>

      <ClosingCta />
    </>
  );
};
