import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Toaster } from "sonner";
import { cn } from "@/lib/utils";
import { BackupReminderDialog } from "@/components/BackupReminderDialog";
import { getProducts, getSettings } from "@/lib/db";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "TexCompliance Manager",
  description: "Compliance management for Tex Automation products",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getProducts();
  const settings = await getSettings();

  return (
    <html lang="en" className="dark">
      <body className={cn(inter.variable, "antialiased min-h-screen bg-background flex flex-col md:flex-row")}>
        <Sidebar products={products} settings={settings} />
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto p-4 md:p-8 max-w-7xl">
            {children}
          </div>
        </main>
        <Toaster />
        <BackupReminderDialog />
      </body>
    </html>
  );
}
