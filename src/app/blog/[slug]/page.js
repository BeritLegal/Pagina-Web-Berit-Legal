
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  CalendarDays,
} from "lucide-react";

import { articles, getArticleBySlug } from "../../data/articles";
import styles from "./articulo.module.css";

import { Suspense } from "react";
import BreadcrumbsSchema from "../../../components/seo/BreadcrumbsSchema";
const siteUrl = process.env.SITE_URL || "http://localhost:3000";

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Artículo no encontrado",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const publishedDate = new Date(
    `${article.date}T12:00:00-05:00`
  ).toISOString();

  const modifiedDate = new Date(
    `${article.updatedAt || article.date}T12:00:00-05:00`
  ).toISOString();

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.keywords,
    authors: [{ name: article.author }],
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `/blog/${article.slug}`,
      siteName: "BERIT LEGAL",
      locale: "es_CO",
      type: "article",
      publishedTime: publishedDate,
      modifiedTime: modifiedDate,
      authors: [article.author],
      images: [
        {
          url: article.image,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default function ArticlePage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="container section">
          Cargando artículo...
        </div>
      }
    >
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 2);

  const formattedDate = new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${article.date}T12:00:00Z`));

  const articleUrl = new URL(
  `/blog/${article.slug}`,
  siteUrl
).toString();

const articleImage = new URL(
  article.image,
  siteUrl
).toString();

const publishedDate = new Date(
  `${article.date}T12:00:00-05:00`
).toISOString();

const modifiedDate = new Date(
  `${article.updatedAt || article.date}T12:00:00-05:00`
).toISOString();

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${articleUrl}#article`,
  headline: article.title,
  description: article.excerpt,
  image: [articleImage],
  datePublished: publishedDate,
  dateModified: modifiedDate,
  author: {
    "@type": "Organization",
    name: article.author,
  },
  publisher: {
    "@type": "Organization",
    name: "BERIT LEGAL",
    url: siteUrl,
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": articleUrl,
  },
};
  
  return (
    <>
    <BreadcrumbsSchema
  items={[
    {
      name: "Inicio",
      path: "/",
    },
    {
      name: "Blog jurídico",
      path: "/blog",
    },
    {
      name: article.title,
      path: `/blog/${article.slug}`,
    },
  ]}
/>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Inicio</Link>
            <span>/</span>
            <Link href="/blog">Blog jurídico</Link>
            <span>/</span>
            <span>{article.category}</span>
          </div>

          <div className={styles.heroContent}>
            <span className="section-label">
              {article.category}
            </span>

            <h1>{article.title}</h1>

            <p>{article.excerpt}</p>

            <div className={styles.meta}>
              <span>{article.author}</span>

              <span>
                <CalendarDays size={15} />
                {formattedDate}
              </span>

              <span>
                <Clock3 size={15} />
                {article.readTime} de lectura
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.articleSection} section`}>
        <div className={styles.articleLayout}>
          <article className={styles.articleContent}>
            <div className={styles.coverImage}>
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 850px) 100vw, 850px"
              />
            </div>

            <div className={styles.articleIntro}>
              {article.excerpt}
            </div>

            <div className={styles.content}>
              {article.content.map((section, index) => (
                <section key={index}>
                  <h2>{section.heading}</h2>

                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>

            <div className={styles.disclaimer}>
              <strong>Información importante</strong>
              <p>
                El contenido de este artículo tiene fines
                exclusivamente informativos y no constituye
                asesoría jurídica particular. La aplicación
                de las normas depende de las circunstancias
                específicas de cada caso.
              </p>
            </div>

            <Link href="/blog" className={styles.backLink}>
              <ArrowLeft size={17} />
              Volver al blog
            </Link>
          </article>

          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <span className="section-label">BERIT LEGAL</span>

              <h3>
                ¿Necesitas acompañamiento en la gestión de cartera?
              </h3>

              <p>
                Conoce nuestras soluciones y conversemos sobre
                las necesidades de tu organización.
              </p>

              <Link href="/contacto" className="btn btn-primary">
                Contactar <ArrowRight size={16} />
              </Link>
            </div>

            <div className={styles.related}>
              <h3>Artículos relacionados</h3>

              {relatedArticles.map((related) => (
                <Link
                  href={`/blog/${related.slug}`}
                  key={related.slug}
                  className={styles.relatedItem}
                >
                  <span>{related.category}</span>
                  <strong>{related.title}</strong>
                  <ArrowRight size={15} />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
