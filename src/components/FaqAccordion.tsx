import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '../data/faqs';

interface FaqAccordionProps {
  items: { id?: string; category?: string; question: string; answer: string }[];
  showCategory?: boolean;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items,
  showCategory = false,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border border border-border rounded-xl bg-paper overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${(item as FAQItem).id ?? idx}`;
        const buttonId = `faq-btn-${(item as FAQItem).id ?? idx}`;

        return (
          <div key={panelId} className="transition-colors">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 hover:bg-ivory/60 transition-colors"
            >
              <div className="space-y-1">
                {showCategory && item.category && (
                  <span className="block font-mono text-[10.5px] uppercase tracking-wider text-brass">
                    {item.category}
                  </span>
                )}
                <span className="block text-[16px] font-medium text-navy leading-snug">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-slate shrink-0 mt-0.5 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-terracotta' : ''
                }`}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-6 pb-5 pt-0 text-[15px] leading-relaxed text-ink/85 max-w-reading"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
};
