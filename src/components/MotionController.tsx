"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function MotionController() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  // Scroll progress bar + Scroll-to-top ring visibility
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      setShowTop(scrollTop > 320);

      // Subtle header shadow on scroll
      const header = document.getElementById("site-header");
      if (header) {
        header.classList.toggle("is-scrolled", scrollTop > 18);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Smooth scroll-reveal observer across route changes (with immediate fallback)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-animate]")
    );
    if (!nodes.length) return;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("in-view");
      } else {
        el.classList.remove("in-view");
        observer.observe(el);
      }
    });

    // Safety fallback so nothing ever stays hidden
    const fallback = setTimeout(() => {
      nodes.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight + 120) {
          el.classList.add("in-view");
        }
      });
    }, 900);

    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <>
      {/* Top hairline reading progress indicator */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Floating Scroll-to-Top Button with Live Circular Progress Ring */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        title="Back to top"
        className={`scroll-top-fab ${showTop ? "is-visible" : ""}`}
      >
        <svg className="stf-ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle
            className="stf-ring-bg"
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            strokeWidth="2.5"
          />
          <circle
            className="stf-ring-fill"
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
        <svg
          className="stf-arrow"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}
