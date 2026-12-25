import "./globals.css";
import Link from "next/link";
import { categories } from "@/lib/articles";

export const metadata = {
  title: {
    default: "Kios Info — Berita Viral, Olahraga, Fenomena Alam & Konflik Militer",
    template: "%s | Kios Info",
  },
  description:
    "Kios Info membahas berita viral terbaru, olahraga, kejadian unik, fenomena alam, gejolak politik dalam dan luar negeri, serta konflik militer — singkat, jelas, dan faktual.",
  keywords: [
    "berita viral", "berita terbaru", "olahraga", "kejadian unik",
    "fenomena alam", "politik indonesia", "konflik militer", "info viral",
  ],
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
  return (
    <html lang="id">
      <body>
        <header className="topbar">
          <div className="container topbar-inner">
            <div>
              <Link href="/" className="logo">KIOS <span>INFO</span></Link>
              <div className="tagline">Berita viral &amp; kejadian penting hari ini</div>
            </div>
            <div className="topbar-date">{today}</div>
          </div>
          <nav className="nav">
            <div className="container nav-inner">
              <Link href="/">Beranda</Link>
              {categories.map((c) => (
                <Link key={c.slug} href={`/kategori/${c.slug}`}>{c.name}</Link>
              ))}
            </div>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer>
          <div className="container footer-inner">
            <div className="logo">KIOS <span>INFO</span></div>
            <p>
              Portal berita Kios Info: berita viral, olahraga, kejadian unik,
              fenomena alam, politik, dan konflik militer — dijelaskan singkat,
              jelas, dan faktual.
            </p>
            <div className="footer-nav">
              {categories.map((c) => (
                <Link key={c.slug} href={`/kategori/${c.slug}`}>{c.name}</Link>
              ))}
            </div>
            <div className="copyright">
              © {new Date().getFullYear()} Kios Info. Seluruh hak cipta dilindungi.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
