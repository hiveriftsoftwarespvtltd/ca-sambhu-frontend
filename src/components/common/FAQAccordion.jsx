import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/format';

export function FAQAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-[#CDD9F0] rounded-2xl border border-[#CDD9F0] bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const triggerId = `faq-trigger-${idx}`;
        return (
          <div key={item._id || item.question || idx}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-4 text-left text-[15px] md:text-base font-semibold text-[#0E2A5E] hover:bg-[#F8FBFF] transition-colors cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-[#667085] transition-transform duration-200',
                    isOpen && 'rotate-180 text-[#F4761C]',
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="px-5 pb-5 pt-0 text-[15px] leading-relaxed text-[#3D5080]"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
