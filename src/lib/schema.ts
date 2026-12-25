// schema.org JSON-LD. Only real, verifiable data: never ratings or review counts.
import { site, t, type Locale } from "../data/site";
import { localeMeta } from "../i18n/config";

export const businessId = (base: URL) => new URL("/#business", base).href;

export function localBusiness(base: URL, locale: Locale) {
  const sameAs = Object.values(site.socials).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": site.schemaType,
    "@id": businessId(base),
    name: site.name,
    description: t(site.description, locale),
    url: new URL("/", base).href,
    telephone: site.phone.e164,
    email: site.email,
    image: new URL("/og/defaut.jpg", base).href,
    ...(sameAs.length ? { sameAs } : {}),
    taxID: site.legal.vatNumber,
    knowsLanguage: site.languages.map((l) => localeMeta[l].htmlLang),
    address: {
      "@type": "PostalAddress",
      ...(site.address.public ? { streetAddress: site.address.street } : {}),
      postalCode: site.address.postalCode,
      addressLocality: t(site.address.city, locale),
      addressCountry: site.address.country,
    },
    areaServed: site.communes.map((c) => ({ "@type": "City", name: t(c.name, locale) })),
    ...(site.hours.length
      ? {
          openingHoursSpecification: site.hours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
  };
}

export function webPage(url: string, name: string, description: string, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url,
    name,
    description,
    inLanguage: localeMeta[locale].htmlLang,
  };
}

export function service(
  base: URL,
  s: { name: string; description: string; url: string; area?: string },
  locale: Locale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: s.url,
    inLanguage: localeMeta[locale].htmlLang,
    provider: { "@id": businessId(base) },
    areaServed: s.area
      ? { "@type": "City", name: s.area }
      : site.communes.map((c) => ({ "@type": "City", name: t(c.name, locale) })),
  };
}

export function faqPage(items: { question: string; answer: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: localeMeta[locale].htmlLang,
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}

export function blogPosting(
  base: URL,
  p: { title: string; description: string; url: string; date: Date; updated?: Date; image?: string },
  locale: Locale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    url: p.url,
    mainEntityOfPage: p.url,
    inLanguage: localeMeta[locale].htmlLang,
    datePublished: p.date.toISOString(),
    dateModified: (p.updated ?? p.date).toISOString(),
    ...(p.image ? { image: p.image } : {}),
    author: { "@id": businessId(base) },
    publisher: { "@id": businessId(base) },
  };
}

export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Safe to inline in a <script> tag. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
