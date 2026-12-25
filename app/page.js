import Link from "next/link";
import { articles, categoryName, formatDate } from "@/lib/articles";

function ArticleCard({ a }) {
  return (
    <article className="card">
      <Link href={`/artikel/${a.slug}`}>
        <div className="card-visual" style={{ background: a.gradient }}>
          <span className="badge">{categoryName(a.category)}</span>
        </div>
      </Link>
      <div className="card-body">
        <h3><Link href={`/artikel/${a.slug}`}>{a.title}</Link></h3>
        <p>{a.excerpt}</p>
        <div className="meta">{formatDate(a.date)} · {a.readTime} menit baca</div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const [hero, ...rest] = articles;
  const popular = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);
  return (
    <div className="layout">
      <div>
        <Link href={`/artikel/${hero.slug}`}>
          <section className="hero" style={{ background: hero.gradient }}>
            <div className="hero-body">
              <span className="badge">{categoryName(hero.category)}</span>
              <h1>{hero.title}</h1>
              <p>{hero.excerpt}</p>
              <div className="meta">{formatDate(hero.date)} · {hero.readTime} menit baca</div>
            </div>
          </section>
        </Link>
        <h2 className="section-title">Berita Terbaru</h2>
        <div className="grid">
          {rest.map((a) => <ArticleCard key={a.slug} a={a} />)}
        </div>
      </div>
      <aside>
        <div className="sidebar-box">
          <h2>Terpopuler</h2>
          <ol className="popular">
            {popular.map((a, i) => (
              <li key={a.slug}>
                <span className="num">{i + 1}</span>
                <div>
                  <Link href={`/artikel/${a.slug}`}>{a.title}</Link>
                  <div className="meta">{categoryName(a.category)} · {formatDate(a.date)}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="sidebar-box">
          <h2>Tentang Kios Info</h2>
          <p style={{ fontSize: 14, color: "#555" }}>
            Berita viral, olahraga, kejadian unik, fenomena alam, politik, dan
            konflik militer — singkat, jelas, dan faktual, setiap hari.
          </p>
        </div>
      </aside>
    </div>
  );
}
