"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { SERVICE_FAQS } from "@/data/services";
import { EDITORIAL_EASE } from "@/lib/motion";

export function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="border-t border-rule divide-y divide-rule">
      {SERVICE_FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
              aria-expanded={isOpen}
              className="w-full py-6 text-left flex items-start justify-between gap-6 cursor-pointer group"
            >
              <span className="font-serif text-2xl sm:text-[26px] text-ink leading-snug group-hover:text-accent transition-colors">
                {faq.question}
              </span>
              <span
                className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-rule-strong text-ink group-hover:border-ink"
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-[15px] text-ink-secondary leading-[1.7] max-w-2xl">
                    {faq.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
