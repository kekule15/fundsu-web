import type { Metadata, Viewport } from "next";
import { AuthProvider } from "@/context/AuthContext";
import "../styles/globals.css";
import AppLayout from "./appLayout";
import { WalletGenerationProvider } from "@/context/WalletGenerationContext";
import { SidebarProvider } from "@/context/SidebarContext";
import { ToastProvider } from "@/context/ToastContext";

export const metadata: Metadata = {
  title: {
    default: "FundsU — Solana Crowdfunding",
    template: "%s | FundsU",
  },
  description:
    "FundsU is a Solana crowdfunding platform. Browse campaigns as a guest, contribute SOL, and funds stay locked on-chain until each goal is reached.",
  applicationName: "FundsU",
  openGraph: {
    title: "FundsU — Solana Crowdfunding",
    description:
      "Transparent campaign creation, contribution and withdrawal on Solana, with funds locked until the goal is met.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "FundsU — Solana Crowdfunding",
    description: "Transparent crowdfunding on Solana. Funds stay locked until the goal is reached.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070812",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ToastProvider>
        <SidebarProvider>
          <WalletGenerationProvider>
            <AuthProvider>
              <AppLayout>{children}</AppLayout>
            </AuthProvider>
          </WalletGenerationProvider>
        </SidebarProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
