"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/webaagan";

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="faq-acc-grid">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className={`faq-acc-item ${isOpen ? "is-open" : ""}`}>
            <button
              type="button"
              className="faq-acc-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
            >
              <span>{item.q}</span>
              <svg
                className="faq-acc-chevron"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {isOpen && <p className="faq-acc-body">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
