import type { MetadataRoute } from "next";
import { site, locales, defaultLocale, getLocalePath } from "@/lib/site";
import { getAllSlugs, alternateSlug } from "@/lib/blog";
import { appPath, apps, type LegalKind } from "@/lib/apps";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Static pages: home + blog index + legal pages, per locale (symmetric slugs).
  // Pages whose EN slug differs (periodic table, identity, photography) are
  // declared explicitly below.
  const staticPaths = [
    "/",
    "/lab",
    "/blog",
    "/privacy",
    "/cookies",
  ];
  // One entry per locale per path so both IT and EN URLs appear explicitly.
  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap((p) =>
    locales.map((locale) => ({
      url: `${site.url}${getLocalePath(locale, p)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${site.url}${getLocalePath(l, p)}`]),
        ),
      },
    }))
  );

  // Periodic table: IT and EN slugs differ, so each locale is listed explicitly.
  const periodicTableEntries: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/lab/tavola-periodica`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/tavola-periodica`,
          en: `${site.url}/en/lab/periodic-table`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/periodic-table`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/tavola-periodica`,
          en: `${site.url}/en/lab/periodic-table`,
        },
      },
    },
    {
      url: `${site.url}/lab/tavola-periodica/about`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/tavola-periodica/about`,
          en: `${site.url}/en/lab/periodic-table/about`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/periodic-table/about`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/tavola-periodica/about`,
          en: `${site.url}/en/lab/periodic-table/about`,
        },
      },
    },
  ];

  // Identity page — slug differs per locale (identita / identity), so it
  // can't use the shared staticPaths loop and is declared explicitly.
  const identityEntry: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/identita`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/identita`,
          en: `${site.url}/en/identity`,
        },
      },
    },
    {
      url: `${site.url}/en/identity`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/identita`,
          en: `${site.url}/en/identity`,
        },
      },
    },
  ];

  const manualEntry: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/lab/tavola-periodica/manuale`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/tavola-periodica/manuale`,
          en: `${site.url}/en/lab/periodic-table/manual`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/periodic-table/manual`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/tavola-periodica/manuale`,
          en: `${site.url}/en/lab/periodic-table/manual`,
        },
      },
    },
  ];

  const solarSystemEntries: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/lab/sistema-solare`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          it: `${site.url}/lab/sistema-solare`,
          en: `${site.url}/en/lab/solar-system`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/solar-system`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          it: `${site.url}/lab/sistema-solare`,
          en: `${site.url}/en/lab/solar-system`,
        },
      },
    },
    {
      url: `${site.url}/lab/sistema-solare/manuale`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/lab/sistema-solare/manuale`,
          en: `${site.url}/en/lab/solar-system/manual`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/solar-system/manual`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/lab/sistema-solare/manuale`,
          en: `${site.url}/en/lab/solar-system/manual`,
        },
      },
    },
    {
      url: `${site.url}/lab/sistema-solare/about`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/lab/sistema-solare/about`,
          en: `${site.url}/en/lab/solar-system/about`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/solar-system/about`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/lab/sistema-solare/about`,
          en: `${site.url}/en/lab/solar-system/about`,
        },
      },
    },
  ];

  const blackHoleEntries: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/lab/buco-nero`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero`,
          en: `${site.url}/en/lab/black-hole`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/black-hole`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero`,
          en: `${site.url}/en/lab/black-hole`,
        },
      },
    },
    {
      url: `${site.url}/lab/buco-nero/playground`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero/playground`,
          en: `${site.url}/en/lab/black-hole/playground`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/black-hole/playground`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero/playground`,
          en: `${site.url}/en/lab/black-hole/playground`,
        },
      },
    },
    {
      url: `${site.url}/lab/buco-nero/orbite`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero/orbite`,
          en: `${site.url}/en/lab/black-hole/orbit`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/black-hole/orbit`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero/orbite`,
          en: `${site.url}/en/lab/black-hole/orbit`,
        },
      },
    },
    {
      url: `${site.url}/lab/buco-nero/about`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero/about`,
          en: `${site.url}/en/lab/black-hole/about`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/black-hole/about`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero/about`,
          en: `${site.url}/en/lab/black-hole/about`,
        },
      },
    },
    {
      url: `${site.url}/lab/buco-nero/faq`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero/faq`,
          en: `${site.url}/en/lab/black-hole/faq`,
        },
      },
    },
    {
      url: `${site.url}/en/lab/black-hole/faq`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: {
          it: `${site.url}/lab/buco-nero/faq`,
          en: `${site.url}/en/lab/black-hole/faq`,
        },
      },
    },
  ];

  // Blog posts — separate per locale (slugs may differ across languages)
  const postEntries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    const slugs = await getAllSlugs(locale);
    for (const slug of slugs) {
      const altSlug = alternateSlug(slug);
      postEntries.push({
        url: `${site.url}${getLocalePath(locale, `/blog/${slug}`)}`,
        lastModified: now,
        changeFrequency: "yearly",
        priority: 0.5,
        alternates: {
          languages: {
            it: `${site.url}/blog/${locale === "it" ? slug : altSlug}`,
            en: `${site.url}/en/blog/${locale === "en" ? slug : altSlug}`,
          },
        },
      });
    }
  }

  // Photography wall — slug differs per locale (/fotografia · /en/photography).
  const photographyEntry: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/fotografia`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/fotografia`,
          en: `${site.url}/en/photography`,
        },
      },
    },
    {
      url: `${site.url}/en/photography`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          it: `${site.url}/fotografia`,
          en: `${site.url}/en/photography`,
        },
      },
    },
  ];

  // App landing pages and their privacy / terms / support pages.
  const appEntries: MetadataRoute.Sitemap = Object.values(apps).flatMap((a) =>
    ([undefined, "privacy", "terms", "support"] as (LegalKind | undefined)[]).flatMap((kind) =>
      locales.map((locale) => ({
        url: `${site.url}${appPath(a.id, locale, kind)}`,
        lastModified: new Date(a.updated),
        changeFrequency: kind ? ("yearly" as const) : ("weekly" as const),
        priority: kind ? 0.3 : 0.9,
        alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}${appPath(a.id, l, kind)}`])) },
      })),
    ),
  );

  return [...staticEntries, ...appEntries, ...photographyEntry, ...periodicTableEntries, ...identityEntry, ...manualEntry, ...solarSystemEntries, ...blackHoleEntries, ...postEntries];
}
