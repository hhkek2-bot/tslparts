import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageSquare, Phone } from "lucide-react";
import { blogArticles, getBlogBySlug } from "@/data/blogs";
import { SITE_URL, siteConfig, type ContactChannel } from "@/data/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/blog/${article.slug}/`,
    imagePath: article.coverImage,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides & Blog", path: "/blog/" },
    { name: article.title, path: `/blog/${article.slug}/` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    image: `${SITE_URL}${article.coverImage}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${siteConfig.logoFullPath}`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}/`,
  };

  const contact: ContactChannel =
    article.ctaType === "machines"
      ? siteConfig.contacts.machines
      : article.ctaType === "office"
        ? siteConfig.contacts.office
        : siteConfig.contacts.parts;

  const otherArticles = blogArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { label: "Guides & Blog", href: "/blog/" },
            { label: article.category },
          ]}
        />
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
          <span>{article.category}</span>
          <span className="text-[#94A3B8]">·</span>
          <span className="text-[#525D6B]">{article.readTime}</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#111418] sm:text-5xl">
          {article.title}
        </h1>
        <p className="text-base leading-relaxed text-[#374151] sm:text-lg">
          {article.summary}
        </p>
      </div>

      <div className="relative aspect-[16/9] overflow-hidden rounded bg-[#F1F4F8]">
        <Image
          src={article.coverImage}
          alt={article.coverAlt}
          fill
          priority
          sizes="(max-width: 1000px) 100vw, 1000px"
          className="object-cover"
        />
      </div>

      <div className="space-y-8 border-b border-[#E2E6EC] pb-10">
        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-display text-2xl font-bold uppercase text-[#111418] sm:text-3xl">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-[#374151]">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[#374151]">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {article.checklist && (
          <section className="rounded bg-[#F1F4F8] p-6 space-y-3">
            <h2 className="font-display text-xl font-bold uppercase text-[#111418]">
              Quick Details to Send on WhatsApp
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#374151]">
              {article.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Direct TSL Contact Strip */}
      <section className="flex flex-col justify-between gap-6 rounded bg-[#0B3B75] p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div className="space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E0B422]">
            {contact.label} · {contact.contactName}
          </p>
          <p className="font-display text-2xl font-bold">
            Need help checking stock or fitment?
          </p>
          <p className="text-sm text-[#E2E8F0]">
            {contact.notes}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          {contact.whatsappBaseUrl && (
            <a
              href={contact.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[#E0B422] px-5 py-3 text-sm font-bold text-[#111418] hover:bg-[#C89D18]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp {contact.contactName}</span>
            </a>
          )}
          {contact.phoneHref && contact.phoneDisplay && (
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-2 rounded border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{contact.phoneDisplay}</span>
            </a>
          )}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 text-sm font-semibold">
        <Link href="/blog/" className="inline-flex items-center gap-2 text-[#0B3B75] hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Guides &amp; Blog</span>
        </Link>
        <Link href={article.relatedHref} className="text-[#111418] hover:text-[#0B3B75] hover:underline">
          {article.relatedLabel} →
        </Link>
      </div>

      {otherArticles.length > 0 && (
        <section className="border-t border-[#E2E6EC] pt-10 space-y-6">
          <h2 className="font-display text-2xl font-bold uppercase text-[#111418]">
            More Practical Guides
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {otherArticles.map((other) => (
              <Link key={other.slug} href={`/blog/${other.slug}/`} className="group block space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B3B75]">
                  {other.category}
                </p>
                <p className="font-display text-lg font-bold leading-snug text-[#111418] group-hover:text-[#0B3B75]">
                  {other.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
