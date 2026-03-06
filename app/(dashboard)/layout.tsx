"use client";

import React from "react";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { SiteHeader } from "@/components/navbar/site-header";
import { SiteFooter } from "@/components/sidebar/site-footer";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useSidebarConfig } from "@/contexts/sidebar-context";
import { useTranslation } from "react-i18next";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { config } = useSidebarConfig();
  const { i18n } = useTranslation();
    const isRTL = i18n.language?.startsWith("ar") || i18n.language?.startsWith("he");
  return (

      <SidebarProvider
        style={{
          "--sidebar-width": "16rem",
          "--sidebar-width-icon": "3rem",
          "--header-height": "calc(var(--spacing) * 14)",
        } as React.CSSProperties}
        className={config.collapsible === "none" ? "sidebar-none-mode" : ""}
      >
        <AppSidebar
          variant={config.variant}
          collapsible={config.collapsible}
           side={isRTL ? "right" : "left"}
        />
        <SidebarInset>
          <SiteHeader />
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 bg-[#f7ccec30]">
                {children}
              </div>
            </div>
          </div>
          <SiteFooter />
        </SidebarInset>
      </SidebarProvider>
  );
}