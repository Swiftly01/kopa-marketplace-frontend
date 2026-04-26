import React from "react";
import { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import ThemeProvider from "../components/theme-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Kopa Marketplace",
    default: "Welcome | Kopa Marketplace",
  },
  description:
    "Kopa Marketplace connects NYSC corpers to buy and sell products easily. Discover new or fairly used items, filter by location, and chat directly with sellers to make fast, secure deals within your community.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      
       <ThemeProvider>{children}</ThemeProvider> 
    </div>
  );
}
