import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPageLayout } from "@/components/docs/doc-page-layout";
import { DocsViewTracker } from "@/components/analytics/docs-view-tracker";
import { JsonLdScript } from "@/lib/marketing/seo";
import { getAllDocSlugs, getDocPage } from "@/lib/docs/registry";
import { createPageMetadata, docPageGraphJsonLd } from "@/lib/seo";

type DocTopicPageProps = {
  params: Promise<{ slug: string }>;
};

/** Unknown doc slugs must 404 — do not soft-render the not-found UI as HTTP 200. */
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DocTopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocPage(slug);

  if (!doc) {
    notFound();
  }

  return createPageMetadata({
    title: doc.title,
    description: doc.seoDescription ?? doc.description,
    path: `/docs/${slug}`,
  });
}

export default async function DocTopicPage({ params }: DocTopicPageProps) {
  const { slug } = await params;
  const doc = getDocPage(slug);

  if (!doc) {
    notFound();
  }

  return (
    <>
      <JsonLdScript
        data={docPageGraphJsonLd({
          title: doc.title,
          description: doc.seoDescription ?? doc.description,
          path: `/docs/${slug}`,
          faq: doc.faq,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Documentation", path: "/docs" },
            { name: doc.title, path: `/docs/${slug}` },
          ],
        })}
      />
      <DocsViewTracker slug={slug} />
      <DocPageLayout doc={doc} />
    </>
  );
}
