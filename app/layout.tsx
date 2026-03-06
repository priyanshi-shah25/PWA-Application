import type { Metadata, Viewport } from "next";
import "./globals.css";

// 1. Import your ThemeProvider (ensure path is correct)
import { ThemeProvider } from "@/components/provider/theme-provider"; 
// 2. Import the new I18nProvider
import { I18nProvider } from "@/components/provider/i18n-provider";
import { SidebarConfigProvider } from "@/contexts/sidebar-context";
import { inter } from "@/lib/fonts";
import QueryProvider from "@/components/provider/query-provider";
import PWARegister from "@/components/provider/pwa-register";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "A dashboard built with Next.js and shadcn/ui",
  applicationName: "Admin Dashboard",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon-192x192", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Admin Dashboard",
  },
};

export const viewport: Viewport = {
  themeColor: "#111827",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning is needed because i18n changes attributes
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body className={inter.className}>
        <PWARegister />
        <ThemeProvider defaultTheme="system" storageKey="nextjs-ui-theme">
          <I18nProvider>
             <QueryProvider>
            <SidebarConfigProvider>
              {children}
            </SidebarConfigProvider>
            </QueryProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
