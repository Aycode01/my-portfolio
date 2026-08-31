import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const ibmSans = IBM_Plex_Sans({
  variable: "--font-ibm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aycodes.com"), // Recommended to replace with final domain
  title: "Ayobami Omitogun | Software Developer — Backend, Blockchain & AI",
  description:
    "Portfolio of Ayobami Omitogun, a software developer focused on backend engineering, blockchain, Stellar/Soroban, AI applications, security, and open-source development.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Ayobami Omitogun | Software Developer — Backend, Blockchain & AI",
    description:
      "Portfolio of Ayobami Omitogun, a software developer focused on backend engineering, blockchain, Stellar/Soroban, AI applications, security, and open-source development.",
    siteName: "Ayobami Omitogun",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ayobami Omitogun - Portfolio Preview",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${ibmSans.variable} ${ibmMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.classList.remove("dark");else document.documentElement.classList.add("dark");}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full bg-bg font-sans text-fg">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
