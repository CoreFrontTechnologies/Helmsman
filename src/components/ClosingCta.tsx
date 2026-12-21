import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ClosingCtaProps {
  headline?: string;
  body?: string;
  buttonLabel?: string;
  secondaryLink?: { label: string; to: string };
}

export const ClosingCta: React.FC<ClosingCtaProps> = ({
  headline = 'Bring us the decision you are trying to make.',
  body = 'Tell us what is in front of your team, what you have already read, and whether anyone has been interviewed. We will start with the question, not a predetermined document.',
  buttonLabel = 'Discuss a strategic challenge',
  secondaryLink,
}) => {
  return (
    <section className="bg-navy-grid border-t border-ink py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass mb-4">
          DECISION BRIEFING
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-paper mb-5">
          {headline}
        </h2>
        <p className="text-[16px] sm:text-[17px] leading-relaxed text-ivory/80 max-w-2xl mx-auto mb-8">
          {body}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta hover:bg-[#9F4620] text-paper text-[14.5px] font-medium px-6 py-3 transition-colors shadow-sm"
          >
            {buttonLabel}
            <ArrowRight className="w-4 h-4" />
          </Link>
          {secondaryLink && (
            <Link
              to={secondaryLink.to}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 hover:bg-white/10 text-paper text-[14.5px] font-medium px-6 py-3 transition-colors"
            >
              {secondaryLink.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
