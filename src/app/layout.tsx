import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/providers/QueryProvider";
import { ToastProvider } from "@/providers/ToastProvider";
import { WorkspaceProvider } from "@/providers/WorkspaceProvider";
import { cookies } from "next/headers";
import { I18nProvider } from "@/i18n";
import TourProvider from "@/providers/TourProvider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "STARMS AI",
  description: "STARMS AI",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const store = cookies();
  const brand = (await store).get("brand-accent")?.value ?? "indigo";
  const scheme = (await store).get("color-scheme")?.value ?? "light";

  return (
    <html
      lang="en"
      data-brand={brand}
      className={scheme === "dark" ? "dark" : ""}
      suppressHydrationWarning
    >
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <QueryProvider>
          <I18nProvider>
            <ToastProvider />
            <TourProvider>
              <WorkspaceProvider>{children}</WorkspaceProvider>
            </TourProvider>
          </I18nProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
