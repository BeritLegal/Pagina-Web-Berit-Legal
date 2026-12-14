
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";

import { articles } from "../data/articles";
import Reveal from "../../components/animations/Reveal";
import Stagger from "../../components/animations/Stagger";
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
        <div className={styles.heroGlow} />
        <div className={styles.heroOrb} />

        <div className="container">
          <Reveal direction="down" distance={20} duration={0.8}>
            <span className="section-label">Conocimiento jurídico</span>
          </Reveal>

          <Reveal delay={0.12} distance={55} duration={1.1}>
            <h1>
              Conocimiento jurídico para una
              <span> mejor gestión de cartera.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.25} distance={35}>
            <p>
              Artículos, información y contenidos sobre recuperación
              de cartera, gestión empresarial y temas jurídicos de interés.
            </p>
          </Reveal>

          <Reveal delay={0.35} direction="left" distance={25}>
            <div className={styles.breadcrumb}>
              <Link href="/">Inicio</Link>
              <span>/</span>
              <span>Blog jurídico</span>
            </div>
          </Reveal>

          <div className={styles.heroLine} />
        </div>
      </section>

      <section className={`${styles.featured} section`}>
        <div className="container">
          <Reveal className={styles.sectionHeading} direction="up">
            <span className="section-label">Artículo destacado</span>
            <h2 className="section-title">
              Contenido para entender y gestionar mejor tu cartera.
            </h2>
            <span className={styles.headingLine} />
          </Reveal>

          {featuredArticle && (
            <Reveal direction="up" distance={65} duration={1.05}>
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
                  <span className={styles.imageOverlay} />
                  <span className={styles.imageTag}>Lectura recomendada</span>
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
                    <span>{formatArticleDate(featuredArticle.date)}</span>
                    <span>
                      <Clock3 size={16} />
                      {featuredArticle.readTime} de lectura
                    </span>
                  </div>

                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className={styles.readLink}
                  >
                    Leer artículo <ArrowUpRight size={19} />
                  </Link>

                  <span className={styles.featuredDecoration} />
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </section>

      <section className={`${styles.articles} section`}>
        <div className="container">
          <Reveal className={styles.sectionHeading} direction="up">
            <span className="section-label">Explora nuestro contenido</span>
            <h2 className="section-title">Últimos artículos</h2>
            <span className={styles.headingLine} />
          </Reveal>

          <Stagger
            className={styles.articleGrid}
            selector=".blog-card-item"
            stagger={0.14}
            distance={55}
            duration={0.9}
            scale={0.96}
          >
            {otherArticles.map((article) => (
              <article
                className={`${styles.articleCard} blog-card-item`}
                key={article.slug}
              >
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
                  <span className={styles.cardImageOverlay} />
                  <span className={styles.cardImageArrow}>
                    <ArrowUpRight size={20} />
                  </span>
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
                      <Clock3 size={16} />
                      {article.readTime} de lectura
                    </span>
                  </div>

                  <Link
                    href={`/blog/${article.slug}`}
                    className={styles.readLink}
                  >
                    Leer artículo <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </Stagger>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaGlow} />
        <div className={styles.ctaPattern} />

        <div className="container">
          <Reveal direction="up" distance={45}>
            <span className="section-label">BERIT LEGAL</span>
          </Reveal>

          <Reveal delay={0.12} distance={45}>
            <h2>
              ¿Necesitas orientación para gestionar tu cartera?
            </h2>
          </Reveal>

          <Reveal delay={0.22} distance={30}>
            <p>
              Conoce nuestros servicios y encuentra alternativas
              de acompañamiento para tu organización.
            </p>
          </Reveal>

          <Reveal delay={0.32} scale={0.96}>
            <Link href="/contacto" className="btn btn-primary">
              Contactar con la firma <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
