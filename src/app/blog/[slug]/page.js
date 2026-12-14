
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
import Reveal from "../../../components/animations/Reveal";
import Stagger from "../../../components/animations/Stagger";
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

  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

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
        <div className={styles.heroGlow} />
        <div className={styles.heroOrb} />

        <div className="container">
          <Reveal direction="down" distance={20}>
            <div className={styles.breadcrumb}>
              <Link href="/">Inicio</Link>
              <span>/</span>
              <Link href="/blog">Blog jurídico</Link>
              <span>/</span>
              <span>{article.category}</span>
            </div>
          </Reveal>

          <div className={styles.heroContent}>
            <Reveal direction="left" distance={35}>
              <span className="section-label">
                {article.category}
              </span>
            </Reveal>

            <Reveal delay={0.12} distance={55} duration={1.05}>
              <h1>{article.title}</h1>
            </Reveal>

            <Reveal delay={0.24} distance={35}>
              <p>{article.excerpt}</p>
            </Reveal>

            <Reveal delay={0.34} distance={25}>
              <div className={styles.meta}>
                <span>{article.author}</span>

                <span>
                  <CalendarDays size={17} />
                  {formattedDate}
                </span>

                <span>
                  <Clock3 size={17} />
                  {article.readTime} de lectura
                </span>
              </div>
            </Reveal>

            <span className={styles.heroLine} />
          </div>
        </div>
      </section>

      <section className={`${styles.articleSection} section`}>
        <div className={styles.articleLayout}>
          <article className={styles.articleContent}>
            <Reveal
              className={styles.coverReveal}
              direction="up"
              distance={55}
              duration={1.05}
            >
              <div className={styles.coverImage}>
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 850px) 100vw, 850px"
                />
                <span className={styles.coverOverlay} />
              </div>
            </Reveal>

            <Reveal direction="up" distance={30} delay={0.1}>
              <div className={styles.articleIntro}>
                {article.excerpt}
              </div>
            </Reveal>

            <Stagger
              className={styles.content}
              selector=".article-section-item"
              stagger={0.13}
              distance={35}
              duration={0.8}
              scale={0.99}
            >
              {article.content.map((section, index) => (
                <section
                  className="article-section-item"
                  key={index}
                >
                  <span className={styles.contentNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h2>{section.heading}</h2>

                  <span className={styles.contentHeadingLine} />

                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </Stagger>

            <Reveal direction="up" distance={35}>
              <div className={styles.disclaimer}>
                <div className={styles.disclaimerIcon}>
                  <span>!</span>
                </div>

                <div>
                  <strong>Información importante</strong>
                  <p>
                    El contenido de este artículo tiene fines
                    exclusivamente informativos y no constituye
                    asesoría jurídica particular. La aplicación
                    de las normas depende de las circunstancias
                    específicas de cada caso.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" distance={25}>
              <Link href="/blog" className={styles.backLink}>
                <ArrowLeft size={18} />
                Volver al blog
              </Link>
            </Reveal>
          </article>

          <aside className={styles.sidebar}>
            <Reveal direction="right" distance={35}>
              <div className={styles.sidebarCard}>
                <span className="section-label">BERIT LEGAL</span>

                <span className={styles.sidebarAccent} />

                <h3>
                  ¿Necesitas acompañamiento en la gestión de cartera?
                </h3>

                <p>
                  Conoce nuestras soluciones y conversemos sobre
                  las necesidades de tu organización.
                </p>

                <Link href="/contacto" className="btn btn-primary">
                  Contactar <ArrowRight size={17} />
                </Link>

                <span className={styles.sidebarDecoration} />
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.15} distance={30}>
              <div className={styles.related}>
                <h3>Artículos relacionados</h3>

                <span className={styles.relatedLine} />

                {relatedArticles.map((related, index) => (
                  <Link
                    href={`/blog/${related.slug}`}
                    key={related.slug}
                    className={styles.relatedItem}
                  >
                    <span className={styles.relatedNumber}>
                      0{index + 1}
                    </span>

                    <div>
                      <span>{related.category}</span>
                      <strong>{related.title}</strong>
                    </div>

                    <ArrowRight size={17} />
                  </Link>
                ))}
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
