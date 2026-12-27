// Privacy, terms and support pages of the apps. Same look as the site's legal pages.
import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/parts/nav";
import { Footer } from "@/components/parts/footer";
import { Pill } from "@/components/parts/pill";
import { appPath, apps, type AppId, type LegalKind } from "@/lib/apps";
import { LEGAL_UPDATED, legalDoc } from "@/lib/apps/legal";
import { getDictionary } from "@/lib/i18n";
import { appLegalLd } from "@/lib/jsonld";
import { site, type Locale } from "@/lib/site";

const LABEL = { it: { privacy: "Privacy", terms: "Termini", support: "Assistenza" }, en: { privacy: "Privacy", terms: "Terms", support: "Support" } } as const;

export function appLegalMetadata(id: AppId, kind: LegalKind, locale: Locale): Metadata {
  const d = legalDoc(id, kind, locale);
  const path = appPath(id, locale, kind);
  const og = `/apps/${id}/og-${locale}.jpg`;
  return {
    title: d.title,
    description: d.description,
    alternates: { canonical: path, languages: { it: appPath(id, "it", kind), en: appPath(id, "en", kind), "x-default": appPath(id, "it", kind) } },
    openGraph: { type: "website", title: d.title, description: d.description, url: path, images: [{ url: og, width: 1200, height: 630, alt: apps[id].name }] },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
  };
}

export function AppLegalPage({ id, kind, locale }: { id: AppId; kind: LegalKind; locale: Locale }) {
  const a = apps[id];
  const d = legalDoc(id, kind, locale);
  const home = appPath(id, locale);
  const ld = appLegalLd(a, locale, kind, `${site.url}${appPath(id, locale, kind)}`, `${site.url}${home}`, d.title, d.description, LEGAL_UPDATED);
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Nav locale={locale} />
      <main id="main" style={{ flex: 1, padding: "clamp(40px, 8vw, 60px) clamp(20px, 5vw, 64px) clamp(64px, 12vw, 120px)", maxWidth: 760, margin: "0 auto", width: "100%" }}>
        <Pill background="var(--color-accent-soft)" color="var(--color-accent)">{a.name}</Pill>
        <h1 style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(34px, 6vw, 56px)", fontWeight: 600, color: "var(--color-ink)", margin: "clamp(14px, 2.5vw, 20px) 0 12px", letterSpacing: "-0.035em", lineHeight: 1.05 }}>{d.h1}</h1>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-dim)", margin: "0 0 32px", letterSpacing: "0.08em" }}>{getDictionary(locale).legal.lastUpdated(LEGAL_UPDATED)}</p>
        <article className="prose">
          <p><strong>{d.intro}</strong></p>
          {d.blocks.map((b) => (
            <section key={b.h}>
              <h2>{b.h}</h2>
              {b.p?.map((p) => <p key={p}>{p}</p>)}
              {b.ul ? <ul>{b.ul.map((u) => <li key={u}>{u}</li>)}</ul> : null}
              {b.links ? <p>{b.links.map((l, i) => <span key={l.url}>{i ? " · " : ""}<a href={l.url} target="_blank" rel="noopener noreferrer">{l.t}</a></span>)}</p> : null}
            </section>
          ))}
          <hr />
          <p>
            <Link href={home}>{a.name}</Link>
            {(["privacy", "terms", "support"] as const).filter((k) => k !== kind).map((k) => <span key={k}> · <Link href={appPath(id, locale, k)}>{LABEL[locale][k]}</Link></span>)}
            {" · "}<a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </article>
      </main>
      <Footer locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
