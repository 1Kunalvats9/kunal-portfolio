import { Outfit, Space_Grotesk } from "next/font/google";
import "./globals.css";
import 'remixicon/fonts/remixicon.css'

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata = {
  title: "Kunal Vats | Full Stack & AI Engineer",
  description: "Portfolio of Kunal Vats, a Full Stack Developer and AI Engineer specializing in Next.js, Golang, and AI integration.",
  keywords: ["Kunal Vats", "Full Stack Developer", "AI Engineer", "Next.js", "Golang", "React", "Portfolio"],
  icons: {
    icon: '/profile.jpeg',
  },
  openGraph: {
    title: "Kunal Vats | Full Stack & AI Engineer",
    description: "Showcasing projects and skills in Full Stack Development and AI.",
    url: "https://kunalvats.dev",
    siteName: "Kunal Vats Portfolio",
    images: [
      {
        url: '/profile.jpeg',
        width: 800,
        height: 600,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${spaceGrotesk.variable} antialiased bg-black text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
