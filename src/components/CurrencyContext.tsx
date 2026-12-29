"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { trackEvent } from "./AnalyticsScripts";

export type Currency = "NPR" | "USD";

interface CurrencyCtx {
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

const CurrencyContext = createContext<CurrencyCtx>({
  currency: "NPR",
  setCurrency: () => {},
});

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("NPR");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("webaagan_currency");
      if (saved === "NPR" || saved === "USD") {
        setCurrencyState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setCurrency = (next: Currency) => {
    setCurrencyState(next);
    trackEvent("switch_currency", { currency: next });
    try {
      window.localStorage.setItem("webaagan_currency", next);
    } catch {
      // ignore
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
      <DraggableCurrencyMenu currency={currency} setCurrency={setCurrency} />
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

function DraggableCurrencyMenu({
  currency,
  setCurrency,
}: {
  currency: Currency;
  setCurrency: (c: Currency) => void;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Keep dragged widget inside viewport on resize
  useEffect(() => {
    const onResize = () => {
      setPos((prev) => {
        if (!prev || !wrapRef.current) return prev;
        const rect = wrapRef.current.getBoundingClientRect();
        return {
          x: Math.min(Math.max(12, prev.x), Math.max(12, window.innerWidth - rect.width - 12)),
          y: Math.min(Math.max(12, prev.y), Math.max(12, window.innerHeight - rect.height - 12)),
        };
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: rect.left,
      originY: rect.top,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (!st.moved && Math.hypot(dx, dy) < 6) return;

    if (!st.moved) {
      st.moved = true;
      setDragging(true);
      setOpen(false);
    }

    const el = wrapRef.current;
    const w = el ? el.offsetWidth : 88;
    const h = el ? el.offsetHeight : 38;
    const nextX = Math.min(Math.max(12, st.originX + dx), Math.max(12, window.innerWidth - w - 12));
    const nextY = Math.min(Math.max(12, st.originY + dy), Math.max(12, window.innerHeight - h - 12));
    setPos({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const wasDrag = st.moved;
    dragRef.current = null;
    setDragging(false);
    if (!wasDrag) {
      setOpen((prev) => !prev);
    }
  };

  const openBelow = pos !== null && pos.y < 140;
  const alignRight =
    pos === null || (typeof window !== "undefined" && pos.x > window.innerWidth - 190);

  return (
    <div
      ref={wrapRef}
      className={`currency-float-wrap notranslate ${dragging ? "is-dragging" : ""}`}
      style={
        pos
          ? {
              left: `${pos.x}px`,
              top: `${pos.y}px`,
              right: "auto",
              bottom: "auto",
              transform: "none",
            }
          : undefined
      }
    >
      {open && (
        <div
          className={`currency-dropdown ${openBelow ? "open-below" : ""} ${alignRight ? "align-right" : ""}`}
          role="menu"
          aria-label="Select currency"
        >
          <button
            type="button"
            role="menuitemradio"
            aria-checked={currency === "NPR"}
            className={`cdrop-item ${currency === "NPR" ? "is-active" : ""}`}
            onClick={() => {
              setCurrency("NPR");
              setOpen(false);
            }}
          >
            <span className="cdrop-code">NPR</span>
            <span className="cdrop-label">Nepal (Rs.)</span>
          </button>
          <button
            type="button"
            role="menuitemradio"
            aria-checked={currency === "USD"}
            className={`cdrop-item ${currency === "USD" ? "is-active" : ""}`}
            onClick={() => {
              setCurrency("USD");
              setOpen(false);
            }}
          >
            <span className="cdrop-code">USD</span>
            <span className="cdrop-label">International ($)</span>
          </button>
        </div>
      )}

      <button
        type="button"
        className="currency-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Pricing currency: ${currency}. Click to change or drag to move.`}
        title="Click to switch NPR / USD · Drag to move"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <svg className="ctrig-grip" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="9" cy="6" r="2" />
          <circle cx="15" cy="6" r="2" />
          <circle cx="9" cy="12" r="2" />
          <circle cx="15" cy="12" r="2" />
          <circle cx="9" cy="18" r="2" />
          <circle cx="15" cy="18" r="2" />
        </svg>
        <span className="ctrig-code">{currency}</span>
        <svg
          className={`ctrig-chev ${open ? "is-open" : ""}`}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}
