"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { MobileDock } from "./MobileDock";
import { MotionController } from "./MotionController";
import { CurrencyProvider } from "./CurrencyContext";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStandalone = pathname === "/links";

  if (isStandalone) {
    return <main id="main">{children}</main>;
  }

  return (
    <CurrencyProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <MotionController />
      <main id="main">{children}</main>
      <SiteFooter />
      <MobileDock />
    </CurrencyProvider>
  );
}
