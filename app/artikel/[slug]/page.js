import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle, categoryName, formatDate } from "@/lib/articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  params = await params;
  const a = getArticle(params.slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt };
}

export default async function ArticlePage({ params }) {
  params = await params;
  const a = getArticle(params.slug);
  if (!a) notFound();
  const related = articles
    .filter((x) => x.category === a.category && x.slug !== a.slug)
    .slice(0, 3);
  const popular = [...articles].sort((x, y) => y.views - x.views).slice(0, 5);
  return (
    <div className="layout">
      <article className="article">
        <div className="article-visual" style={{ background: a.gradient }}>
          <span className="badge">{categoryName(a.category)}</span>
        </div>
        <h1>{a.title}</h1>
        <div className="meta">
          Kios Info · {formatDate(a.date)} · {a.readTime} menit baca
        </div>
        <p className="lead">{a.excerpt}</p>
        {a.body.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        {related.length > 0 && (
          <>
            <h2 className="section-title">Baca Juga</h2>
            <div className="grid">
              {related.map((r) => (
                <article className="card" key={r.slug}>
                  <Link href={`/artikel/${r.slug}`}>
                    <div className="card-visual" style={{ background: r.gradient }}>
                      <span className="badge">{categoryName(r.category)}</span>
                    </div>
                  </Link>
                  <div className="card-body">
                    <h3><Link href={`/artikel/${r.slug}`}>{r.title}</Link></h3>
                    <div className="meta">{formatDate(r.date)}</div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </article>
      <aside>
        <div className="sidebar-box">
          <h2>Terpopuler</h2>
          <ol className="popular">
            {popular.map((p, i) => (
              <li key={p.slug}>
                <span className="num">{i + 1}</span>
                <div>
                  <Link href={`/artikel/${p.slug}`}>{p.title}</Link>
                  <div className="meta">{categoryName(p.category)} · {formatDate(p.date)}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}
