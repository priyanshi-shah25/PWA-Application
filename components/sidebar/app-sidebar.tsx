"use client"

import * as React from "react"
import {
  LayoutPanelLeft,
  Users,
} from "lucide-react"
import Link from "next/link"
import { useTranslation } from "react-i18next";
import { Logo } from "@/components/logo"

 import { NavMain } from "@/components/navbar/nav-main"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { t } = useTranslation();

  const data = {
    navGroups: [
      {
        label: t("sidebar.dashboards"),
        items: [
          {
          title: t("sidebar.dashboard"),
            url: "/dashboard",
            icon: LayoutPanelLeft,
          },
        ],
      },
      {
        label: t("sidebar.pages"),
        items: [
          {
            title: t("sidebar.users"),
            url: "/users",
            icon: Users,
          },
        ],
      },
    ],
  };

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Logo size={24} className="text-current" />
                </div>
                {/* CHANGED: text-left to text-start for RTL compatibility */}
                <div className="grid flex-1 text-start text-sm leading-tight">
                  <span className="truncate text-xs">Admin Dashboard</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {data.navGroups.map((group) => (
          <NavMain key={group.label} label={group.label} items={group.items} />
        ))}
      </SidebarContent>
      <SidebarFooter>
        {/* <NavUser user={data.user} /> */}
      </SidebarFooter>
    </Sidebar>
  )
}