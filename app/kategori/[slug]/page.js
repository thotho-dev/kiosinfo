import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getByCategory, categoryName, formatDate } from "@/lib/articles";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  params = await params;
  return {
    title: categoryName(params.slug),
    description: `Berita ${categoryName(params.slug)} terbaru di Kios Info.`,
  };
}

export default async function CategoryPage({ params }) {
  params = await params;
  const cat = categories.find((c) => c.slug === params.slug);
  if (!cat) notFound();
  const list = getByCategory(params.slug);
  return (
    <div style={{ padding: "24px 0 40px" }}>
      <h1 className="section-title" style={{ marginTop: 0 }}>{cat.name}</h1>
      {list.length === 0 ? (
        <p>Belum ada artikel di kategori ini.</p>
      ) : (
        <div className="grid">
          {list.map((a) => (
            <article className="card" key={a.slug}>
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
          ))}
        </div>
      )}
    </div>
  );
}
