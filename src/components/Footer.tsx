import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SERVICES } from '../data/services';
import { INSIGHTS } from '../data/insights';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-ivory border-t border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Positioning */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="w-7 h-7" dark />
              <span className="font-serif text-[24px] text-paper tracking-tight">
                Helmsman
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed text-ivory/80 max-w-sm">
              Business transformation and market intelligence. Evidence first. Decisions made visible.
            </p>
            <div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta hover:bg-[#9F4620] text-paper text-[13.5px] font-medium px-5 py-2.5 transition-colors"
              >
                Discuss a strategic challenge
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-brass">
              Services
            </h3>
            <ul className="space-y-2 text-[13.5px] text-ivory/80">
              <li>
                <Link to="/services" className="hover:text-paper transition-colors font-medium text-paper">
                  Services overview
                </Link>
              </li>
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-paper transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice & Insights */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-brass">
                Practice
              </h3>
              <ul className="space-y-2 text-[13.5px] text-ivory/80">
                <li>
                  <Link to="/industries" className="hover:text-paper transition-colors">
                    Industries &amp; use cases
                  </Link>
                </li>
                <li>
                  <Link to="/approach" className="hover:text-paper transition-colors">
                    Our approach
                  </Link>
                </li>
                <li>
                  <Link to="/work" className="hover:text-paper transition-colors">
                    Work (illustrative)
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-paper transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/faqs" className="hover:text-paper transition-colors">
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-brass">
                Insights
              </h3>
              <ul className="space-y-2 text-[13.5px] text-ivory/80">
                <li>
                  <Link to="/insights" className="hover:text-paper transition-colors">
                    All notes
                  </Link>
                </li>
                {INSIGHTS.map((article) => (
                  <li key={article.slug}>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="hover:text-paper transition-colors"
                    >
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Legal & Registered Address */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-brass">
              Legal Operator
            </h3>
            <p className="text-[13px] leading-relaxed text-ivory/80">
              Helmsman is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.
            </p>
            <address className="not-italic text-[13px] leading-relaxed text-ivory/75">
              8 The Green
              <br />
              STE A
              <br />
              Dover, DE 19901
              <br />
              United States
            </address>
            <p className="text-[12px] text-slate leading-relaxed">
              This is a company address supplied for the site, not a visitor office.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-ivory/70">
          <p>
            Helmsman — Nxtfluencez LLC. Desk research is labeled as desk research; primary research not conducted is marked as not done.
          </p>
          <div className="flex items-center gap-6 shrink-0">
            <Link to="/privacy-and-legal" className="hover:text-paper transition-colors underline underline-offset-4">
              Privacy and legal notice
            </Link>
            <Link to="/contact" className="hover:text-paper transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
