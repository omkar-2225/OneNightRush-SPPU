import { Bricolage_Grotesque, Atkinson_Hyperlegible } from "next/font/google";
import Link from "next/link";
import MobileNav from "../components/MobileNav";
import ThemeToggle from "../components/ThemeToggle";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from '@vercel/speed-insights/next';

const heading = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
});

const body = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
});

export const metadata = {
  title: "OneNightRush — SPPU study desk",
  description: "Find SPPU 2024 pattern engineering notes, previous-year papers and practicals for First Year and Computer Engineering.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <div className="sheet">
          <header className="top">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">ON</span>
              <span className="brand-copy">
                <span>OneNightRush</span>
                <span className="brand-subtitle">sppu study desk</span>
              </span>
            </Link>
            <nav className="main-nav" aria-label="Primary navigation">
              <Link className="nav-link" href="/">Home</Link>
              <Link className="nav-link" href="/browse">Browse subjects</Link>
              <a
                className="nav-link"
                href="https://forms.gle/xeuP8LWLWy1KVddF9"
                target="_blank"
                rel="noopener noreferrer"
              >
                Feedback
              </a>
              <Link className="nav-link nav-cta" href="/browse">
                Get started
              </Link>
              <ThemeToggle />
            </nav>
            <MobileNav />
            <span className="top-note">Made for the late study hours</span>
          </header>
          <main className="page">{children}</main>
          <footer className="foot">
            <div className="foot-copy">
              <p>
                &copy; {new Date().getFullYear()} OneNightRush-SPPU. Free study
                resources for SPPU engineering students.
              </p>
              <p>For educational purposes only.</p>
            </div>
            <p className="foot-disclaimer">
              Independent student resource. Not affiliated with Savitribai
              Phule Pune University.
            </p>
            <nav className="foot-links" aria-label="Footer links">
              <a
                href="https://forms.gle/xeuP8LWLWy1KVddF9"
                target="_blank"
                rel="noopener noreferrer"
              >
                Feedback &amp; corrections
              </a>
              <a href="mailto:onenightrush@gmail.com">Contact</a>
              <a
                href="https://www.instagram.com/onenightrush.sppu?gwpx=aGtpZGY4MnM2eWQ2"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://whatsapp.com/channel/0029VbEXKvu2UPBKuwNVSP0F"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp updates
              </a>
            </nav>
          </footer>
        </div>
        <Analytics/>
        <SpeedInsights/>
      </body>
    </html>
  );
}
