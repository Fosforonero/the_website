// Optional tail of an article: FAQ and sources from the frontmatter, so what the
// JSON-LD declares is always visible on the page.
import type { BlogPostMeta } from "@/lib/blog";
import type { Locale } from "@/lib/site";

export function PostExtras({ post, locale }: { post: BlogPostMeta; locale: Locale }) {
  const it = locale === "it";
  return (
    <>
      {post.faq?.length ? (
        <section>
          <h2 id="faq">{it ? "Domande frequenti" : "Frequently asked questions"}</h2>
          {post.faq.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>
      ) : null}
      {post.sources?.length ? (
        <section>
          <h2 id="fonti">{it ? "Fonti" : "Sources"}</h2>
          <ul>
            {post.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
