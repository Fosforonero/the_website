// Landing page for one app. Server Component: no client JS.
import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/parts/nav";
import { Footer } from "@/components/parts/footer";
import { Pill } from "@/components/parts/pill";
import { AppFigure } from "@/components/apps/figures";
import { appPath, apps, euro, isLive, type AppId, type AppInfo } from "@/lib/apps";
import { getPost } from "@/lib/blog";
import { appLd } from "@/lib/jsonld";
import { getLocalePath, site, type Locale } from "@/lib/site";

const T = {
  it: {
    soon: "In arrivo", live: "Disponibile", answer: "In breve", features: "Cosa fa", shots: "Schermate", shotsNote: "Schermate reali dell'app con stanze, eventi e modelli dimostrativi.",
    how: "Come funziona", limits: "Cosa non fa", specs: "Requisiti", price: "Prezzo", once: "una volta sola", free: "Gratis da provare", later: (v: string) => `Si scarica gratis. Questo è il prezzo di lancio della versione completa, poi ${v}. Nessun abbonamento, nessuna pubblicità.`,
    notYet: "L'app non è ancora sugli store. Il prezzo è quello previsto per il lancio.", privacy: "I tuoi dati", more: "Informativa completa", studies: "Studi e fonti", faq: "Domande frequenti", posts: "Dal blog",
    links: { privacy: "Privacy", terms: "Termini d'uso", support: "Assistenza" }, apple: "Scarica su App Store", google: "Scarica su Google Play", updated: "Aggiornata il", other: "L'altra app",
  },
  en: {
    soon: "Coming soon", live: "Available", answer: "In short", features: "What it does", shots: "Screens", shotsNote: "Real app screens with demo rooms, events and models.",
    how: "How it works", limits: "What it does not do", specs: "Requirements", price: "Price", once: "paid once", free: "Free to try", later: (v: string) => `Free to download. This is the launch price of the full version, then ${v}. No subscription, no ads.`,
    notYet: "The app is not on the stores yet. This is the price planned for launch.", privacy: "Your data", more: "Full privacy policy", studies: "Studies and sources", faq: "Frequently asked questions", posts: "From the blog",
    links: { privacy: "Privacy", terms: "Terms of use", support: "Support" }, apple: "Download on the App Store", google: "Get it on Google Play", updated: "Updated on", other: "The other app",
  },
} as const;

export function appMetadata(id: AppId, locale: Locale): Metadata {
  const a = apps[id];
  const c = a.copy[locale];
  const path = appPath(id, locale);
  const og = `/apps/${id}/og-${locale}.jpg`;
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: path, languages: { it: appPath(id, "it"), en: appPath(id, "en"), "x-default": appPath(id, "it") } },
    openGraph: { type: "website", title: c.title, description: c.description, url: path, locale: locale === "it" ? "it_IT" : "en_US", images: [{ url: og, width: 1200, height: 630, alt: `${a.name}: ${c.h1}` }] },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: [og] },
    robots: { index: true, follow: true },
  };
}

const h2: React.CSSProperties = { fontSize: "clamp(28px, 4.4vw, 42px)", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.08, margin: "0 0 clamp(18px, 3vw, 28px)", color: "var(--color-ink)" };
const card: React.CSSProperties = { background: "var(--color-card, #fff)", border: "1px solid var(--color-rule)", borderRadius: 14, padding: "clamp(18px, 2.6vw, 26px)" };
const body: React.CSSProperties = { margin: 0, color: "var(--color-ink-2)", lineHeight: 1.6, fontSize: 16.5 };
const link: React.CSSProperties = { color: "var(--color-accent)", textDecoration: "underline", textUnderlineOffset: 3 };

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} style={{ marginTop: "clamp(56px, 9vw, 104px)", scrollMarginTop: 110 }}>
      <h2 id={`${id}-t`} style={h2}>{title}</h2>
      {children}
    </section>
  );
}

function Phone({ a, file, alt, locale, eager }: { a: AppInfo; file: string; alt: string; locale: Locale; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/apps/${a.id}/${locale}-${file}.webp`} alt={alt} width={618} height={1373} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
      style={{ width: "100%", height: "auto", display: "block", borderRadius: "clamp(18px, 3vw, 30px)", border: "6px solid #0b0f18", background: "#0b0f18", boxShadow: "0 24px 60px rgba(10,10,10,0.18)" }} />
  );
}

export async function AppPage({ id, locale }: { id: AppId; locale: Locale }) {
  const a = apps[id];
  const c = a.copy[locale];
  const t = T[locale];
  const live = isLive(a);
  const other = apps[id === "ghostlidar" ? "forma3d" : "ghostlidar"];
  // getPost hides drafts in production, so the list never links to a missing article
  const posts = (await Promise.all(c.posts.map((s) => getPost(locale, s)))).filter((p) => p !== null);
  const [front, , second, third] = c.shots;
  const back = id === "ghostlidar" ? second : third;
  const day = new Date(a.updated).toLocaleDateString(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Nav locale={locale} />
      <main id="main" style={{ flex: 1, width: "100%", maxWidth: 1120, margin: "0 auto", padding: "clamp(32px, 6vw, 64px) clamp(20px, 5vw, 64px) clamp(64px, 12vw, 120px)", fontFamily: "var(--font-sans)" }}>
        <header className="fn-app-hero">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/apps/${id}/icon.webp`} alt="" aria-hidden="true" width={56} height={56} style={{ borderRadius: 13 }} />
              <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>{a.name}</span>
              <Pill background="var(--color-accent-soft)" color="var(--color-accent)">● {live ? t.live : t.soon}</Pill>
              <Pill>iPhone · iPad · Android</Pill>
            </div>
            <h1 style={{ fontSize: "clamp(40px, 7vw, 72px)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1, margin: "clamp(20px, 3vw, 30px) 0 20px", textWrap: "balance" }}>{c.h1}</h1>
            <p style={{ ...body, fontSize: "clamp(17px, 2vw, 20px)", maxWidth: 560 }}>{c.lead}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26, alignItems: "center" }}>
              {a.stores.apple ? <a href={a.stores.apple} className="fn-app-cta">{t.apple}</a> : null}
              {a.stores.google ? <a href={a.stores.google} className="fn-app-cta">{t.google}</a> : null}
              {live ? null : <a href="#prezzo" className="fn-app-cta">{t.free}</a>}
              <a href="#come" style={{ ...link, fontWeight: 500 }}>{t.how}</a>
            </div>
          </div>
          <div className="fn-app-duo">
            {front ? <Phone a={a} file={front.file} alt={front.alt} locale={locale} eager /> : null}
            {back ? <Phone a={a} file={back.file} alt={back.alt} locale={locale} /> : null}
          </div>
        </header>

        <aside aria-label={t.answer} style={{ ...card, marginTop: "clamp(40px, 6vw, 72px)", borderLeft: "4px solid var(--color-accent)" }}>
          <strong style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: 10 }}>{t.answer}</strong>
          <p id="answer" style={{ ...body, fontSize: "clamp(17px, 1.9vw, 19px)" }}>{c.answer}</p>
        </aside>

        <Section id="funzioni" title={t.features}>
          <div className="fn-app-grid">
            {c.features.map((f) => (
              <div key={f.t} style={card}>
                <h3 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>{f.t}</h3>
                <p style={body}>{f.d}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="schermate" title={t.shots}>
          <div className="fn-app-strip" tabIndex={0} role="group" aria-label={t.shots}>
            {c.shots.map((s) => (
              <figure key={s.file} style={{ margin: 0 }}>
                <Phone a={a} file={s.file} alt={s.alt} locale={locale} />
                <figcaption style={{ marginTop: 14, fontSize: 14, color: "var(--color-dim)", textAlign: "center" }}>{s.cap}</figcaption>
              </figure>
            ))}
          </div>
          <p style={{ margin: "10px 0 0", fontSize: 13.5, color: "var(--color-dim)" }}>{t.shotsNote}</p>
        </Section>

        <Section id="come" title={t.how}>
          <div style={{ display: "grid", gap: "clamp(32px, 5vw, 56px)" }}>
            {c.how.map((h) => (
              <div key={h.t} className={h.figure ? "fn-app-how" : undefined}>
                <div style={{ maxWidth: 640 }}>
                  <h3 style={{ margin: "0 0 10px", fontSize: "clamp(20px, 2.6vw, 26px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.2 }}>{h.t}</h3>
                  <p style={{ ...body, fontSize: 17 }}>{h.d}</p>
                </div>
                {h.figure ? <AppFigure id={h.figure} locale={locale} caption={h.caption} /> : null}
              </div>
            ))}
          </div>
        </Section>

        <Section id="limiti" title={t.limits}>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 0 }}>
            {c.limits.map((l) => (
              <li key={l} style={{ ...body, padding: "14px 0", borderTop: "1px solid var(--color-rule)" }}>{l}</li>
            ))}
          </ul>
        </Section>

        <Section id="requisiti" title={t.specs}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 16 }}>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">{t.specs}</span></th>
                  {["iPhone / iPad", "Android"].map((x) => <th key={x} scope="col" style={{ textAlign: "left", padding: "10px 12px 10px 0", fontWeight: 600 }}>{x}</th>)}
                </tr>
              </thead>
              <tbody>
                {c.specs.map((s) => (
                  <tr key={s.k} style={{ borderTop: "1px solid var(--color-rule)" }}>
                    <th scope="row" style={{ textAlign: "left", padding: "12px 16px 12px 0", fontWeight: 500, color: "var(--color-dim)" }}>{s.k}</th>
                    <td style={{ padding: "12px 12px 12px 0" }}>{s.ios}</td>
                    <td style={{ padding: "12px 0" }}>{s.android}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <div className="fn-app-two" style={{ marginTop: "clamp(56px, 9vw, 104px)" }}>
          <section id="prezzo" aria-labelledby="prezzo-t" style={{ ...card, scrollMarginTop: 110 }}>
            <h2 id="prezzo-t" style={{ ...h2, fontSize: 28 }}>{t.price}</h2>
            <p style={{ margin: "0 0 10px", fontSize: "clamp(40px, 6vw, 58px)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1 }}>{euro(a.price.launch, locale)}<span style={{ fontSize: ".32em", fontWeight: 500, letterSpacing: 0, marginLeft: 10 }}>{t.once}</span></p>
            <p style={body}>{t.later(euro(a.price.later, locale))}</p>
            {live ? null : <p style={{ ...body, marginTop: 10, fontSize: 14.5, color: "var(--color-dim)" }}>{t.notYet}</p>}
          </section>
          <section aria-labelledby="dati-t" style={card}>
            <h2 id="dati-t" style={{ ...h2, fontSize: 28 }}>{t.privacy}</h2>
            <ul style={{ ...body, paddingLeft: "1.1em", listStyle: "disc", display: "grid", gap: 8 }}>{c.privacy.map((p) => <li key={p}>{p}</li>)}</ul>
            <p style={{ ...body, marginTop: 14 }}><Link href={appPath(id, locale, "privacy")} style={link}>{t.more}</Link></p>
          </section>
        </div>

        <Section id="faq" title={t.faq}>
          <div>
            {c.faq.map((f) => (
              <div key={f.q} style={{ padding: "20px 0", borderTop: "1px solid var(--color-rule)" }}>
                <h3 style={{ margin: "0 0 8px", fontSize: 19, fontWeight: 600, letterSpacing: "-0.015em" }}>{f.q}</h3>
                <p style={{ ...body, maxWidth: 780 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="studi" title={t.studies}>
          <ol style={{ ...body, paddingLeft: "1.5em", listStyle: "decimal", display: "grid", gap: 14 }}>
            {c.studies.map((s) => (
              <li key={s.url}><a href={s.url} rel="noopener noreferrer" target="_blank" style={link}>{s.ref}</a>. {s.note}</li>
            ))}
          </ol>
        </Section>

        {posts.length ? (
          <Section id="blog" title={t.posts}>
            <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
              {posts.map((p) => (
                <li key={p.slug} style={{ padding: "16px 0", borderTop: "1px solid var(--color-rule)" }}>
                  <Link href={getLocalePath(locale, `/blog/${p.slug}`)} style={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.015em", color: "var(--color-ink)" }}>{p.title}</Link>
                  <p style={{ ...body, marginTop: 6, fontSize: 15.5 }}>{p.excerpt}</p>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        <nav aria-label={`${a.name}: ${t.links.support}`} style={{ marginTop: "clamp(48px, 8vw, 88px)", paddingTop: 22, borderTop: "1px solid var(--color-rule)", display: "flex", flexWrap: "wrap", gap: "10px 22px", fontSize: 15 }}>
          {(["privacy", "terms", "support"] as const).map((k) => <Link key={k} href={appPath(id, locale, k)} style={link}>{t.links[k]}</Link>)}
          <Link href={appPath(other.id, locale)} style={link}>{t.other}: {other.name}</Link>
          <span style={{ color: "var(--color-dim)" }}>{t.updated} <time dateTime={a.updated}>{day}</time></span>
        </nav>
      </main>
      <Footer locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd(a, locale, `${site.url}${appPath(id, locale)}`)) }} />
    </div>
  );
}
