import type { Metadata } from "next";
import "./globals.css";
import { IBM_Plex_Sans } from "next/font/google";
import { SignalProvider } from "@/context/SignalContext";

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GraphOne — The Intelligence Layer for the AI Economy",
  description: "Discover every AI startup, founder, investor, product, and funding round.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning style={{ overflowX: "hidden" }}>
      <body className={ibmPlex.className} suppressHydrationWarning style={{ overflowX: "hidden", maxWidth: "100vw" }}>
        <SignalProvider>
          {children}
        </SignalProvider>
      </body>
    </html>
  );
}


