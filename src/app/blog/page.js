
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";

import { articles } from "../data/articles";
import styles from "./blog.module.css";

function formatArticleDate(date) {
  return new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export const metadata = {
  title: "Blog sobre Recuperación de Cartera y Derecho Empresarial",
  description:
    "Consulta artículos sobre cobro prejurídico, cobro jurídico, recuperación de cartera vencida, negociación de obligaciones y gestión de cartera empresarial en Colombia.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog sobre Recuperación de Cartera | BERIT LEGAL",
    description:
      "Información y orientación sobre recuperación de cartera, negociación de obligaciones y gestión empresarial en Colombia.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const featuredArticle = articles.find((article) => article.featured);
  const otherArticles = articles.filter((article) => !article.featured);

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <span className="section-label">Conocimiento jurídico</span>

          <h1>
            Conocimiento jurídico para una
            <span> mejor gestión de cartera.</span>
          </h1>

          <p>
            Artículos, información y contenidos sobre recuperación
            de cartera, gestión empresarial y temas jurídicos de interés.
          </p>

          <div className={styles.breadcrumb}>
            <Link href="/">Inicio</Link>
            <span>/</span>
            <span>Blog jurídico</span>
          </div>
        </div>
      </section>

      <section className={`${styles.featured} section`}>
        <div className="container">
          <div className={styles.sectionHeading}>
            <span className="section-label">Artículo destacado</span>
            <h2 className="section-title">
              Contenido para entender y gestionar mejor tu cartera.
            </h2>
          </div>

          {featuredArticle && (
            <article className={styles.featuredCard}>
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className={styles.featuredImage}
                aria-label={`Leer ${featuredArticle.title}`}
              >
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 800px) 100vw, 50vw"
                />
              </Link>

              <div className={styles.featuredContent}>
                <span className={styles.category}>
                  {featuredArticle.category}
                </span>

                <h3>
                  <Link href={`/blog/${featuredArticle.slug}`}>
                    {featuredArticle.title}
                  </Link>
                </h3>

                <p>{featuredArticle.excerpt}</p>

                <div className={styles.articleMeta}>
                  <span>{featuredArticle.author}</span>
                  <span>
                    {formatArticleDate(featuredArticle.date)}
                  </span>
                  <span>
                    <Clock3 size={14} />
                    {featuredArticle.readTime} de lectura
                  </span>
                </div>

                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className={styles.readLink}
                >
                  Leer artículo <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>

      <section className={`${styles.articles} section`}>
        <div className="container">
          <div className={styles.sectionHeading}>
            <span className="section-label">Explora nuestro contenido</span>
            <h2 className="section-title">Últimos artículos</h2>
          </div>

          <div className={styles.articleGrid}>
            {otherArticles.map((article) => (
              <article className={styles.articleCard} key={article.slug}>
                <Link
                  href={`/blog/${article.slug}`}
                  className={styles.articleImage}
                  aria-label={`Leer ${article.title}`}
                >
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                </Link>

                <div className={styles.articleBody}>
                  <span className={styles.category}>
                    {article.category}
                  </span>

                  <h3>
                    <Link href={`/blog/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>

                  <p>{article.excerpt}</p>

                  <div className={styles.articleMeta}>
  <span>{formatArticleDate(article.date)}</span>
  <span>
    <Clock3 size={14} />
    {article.readTime} de lectura
  </span>
</div>

                  <Link
                    href={`/blog/${article.slug}`}
                    className={styles.readLink}
                  >
                    Leer artículo <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <span className="section-label">BERIT LEGAL</span>

          <h2>
            ¿Necesitas orientación para gestionar tu cartera?
          </h2>

          <p>
            Conoce nuestros servicios y encuentra alternativas
            de acompañamiento para tu organización.
          </p>

          <Link href="/contacto" className="btn btn-primary">
            Contactar con la firma <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
