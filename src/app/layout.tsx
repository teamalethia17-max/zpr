import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StreamPay XRPL — Programmable Payroll & Milestone Escrow",
  description: "Institutional-grade programmable payroll and milestone escrow on the XRP Ledger Testnet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
