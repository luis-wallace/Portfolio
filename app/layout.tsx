// app/layout.tsx
import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Luis Wallace Portfolio",
  description: "Showcasing my work in Data Science and AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="navbar">
          <nav className="nav-container reduced-gap">
            <h1 className="logo">Luis Wallace</h1>
            <ul className="nav-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/projects">Projects</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </header>
        <main className="main-content">{children}</main>
        <footer className="footer">
          <p>© {new Date().getFullYear()} Luis Wallace. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
