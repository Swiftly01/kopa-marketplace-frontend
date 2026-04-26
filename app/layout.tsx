import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/theme-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", '700']
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"]
});

export const metadata: Metadata = {
  title: {
    template: "%s | Kopa Marketplace",
    default: "Welcome | Kopa Marketplace",
  },
  description:
    "Kopa Marketplace connects NYSC corpers to buy and sell products easily. Discover new or fairly used items, filter by location, and chat directly with sellers to make fast, secure deals within your community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning  
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex flex-col min-h-full">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        
        </body>
    </html>
  );
}
