
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Handshake,
  Scale,
  FileSearch,
  Building2,
  Wallet,
  FileText,
  FileCheck,
  House,
  Landmark,
} from "lucide-react";

import { services } from "../../data/services";
import Reveal from "../../components/animations/Reveal";
import Stagger from "../../components/animations/Stagger";
import styles from "./servicios.module.css";

const icons = {
  handshake: Handshake,
  scale: Scale,
  "file-search": FileSearch,
  building: Building2,
  wallet: Wallet,
  "file-text": FileText,
  "file-check": FileCheck,
  house: House,
  landmark: Landmark,
};

export const metadata = {
  title: "Servicios de Recuperación de Cartera en Colombia",
  description:
    "Conozca los servicios de BERIT LEGAL: cobro prejurídico y jurídico, recuperación de cartera, cobro de facturas, pagarés, letras de cambio, cánones de arrendamiento y medidas cautelares en Colombia.",
  alternates: {
    canonical: "/servicios",
  },
  openGraph: {
    title: "Servicios de Recuperación de Cartera | BERIT LEGAL",
    description:
      "Soluciones jurídicas para la gestión y recuperación de cartera, cobro de obligaciones y evaluación de medidas cautelares en Colombia.",
    url: "/servicios",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroOrb} />
        <div className={styles.heroGrid} />

        <div className="container">
          <Reveal direction="down" distance={20} duration={0.8}>
            <span className="section-label">
              Nuestros servicios
            </span>
          </Reveal>

          <div className={styles.heroContent}>
            <Reveal direction="up" distance={55} delay={0.1}>
              <h1>
                Soluciones jurídicas y estratégicas para la
                <span> recuperación de cartera</span>
              </h1>
            </Reveal>

            <Reveal direction="up" distance={35} delay={0.25}>
              <p>
                Acompañamos a las empresas mediante soluciones
                orientadas a la gestión, negociación y recuperación
                de obligaciones.
              </p>
            </Reveal>

            <Reveal direction="up" distance={25} delay={0.4}>
              <div className={styles.heroAction}>
                <Link href="/contacto" className={styles.heroLink}>
                  Consulte con nuestra firma sobre su caso
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal direction="up" distance={20} delay={0.45}>
            <div className={styles.breadcrumb}>
              <Link href="/">Inicio</Link>
              <span>/</span>
              <span>Servicios</span>
            </div>
          </Reveal>

          <div className={styles.heroSignature}>
            <span />
            <span>BERIT LEGAL · COLOMBIA</span>
          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className={`${styles.introSection} section`}>
        <div className="container">
          <div className={styles.intro}>
            <Reveal direction="left" distance={55}>
              <div className={styles.introHeading}>
                <span className="section-label">
                  Qué ofrecemos
                </span>

                <h2 className="section-title">
                  Gestión de cartera con enfoque profesional
                </h2>

                <div className={styles.introLine} />
              </div>
            </Reveal>

            <Reveal direction="right" distance={45} delay={0.15}>
              <p className="section-description">
                Cada obligación tiene características particulares.
                Por eso, en BERIT LEGAL abordamos la gestión de cartera
                considerando las condiciones de cada empresa, la
                naturaleza de las obligaciones y las alternativas
                jurídicas o de negociación que puedan resultar
                procedentes.
              </p>
            </Reveal>
          </div>

          <Reveal direction="up" distance={25} delay={0.15}>
            <div className={styles.servicesMeta}>
              <div>
                <span className={styles.metaNumber}>
                  01
                </span>
                <span>Evaluación</span>
              </div>

              <div>
                <span className={styles.metaNumber}>
                  02
                </span>
                <span>Estrategia</span>
              </div>

              <div>
                <span className={styles.metaNumber}>
                  03
                </span>
                <span>Gestión jurídica</span>
              </div>
            </div>
          </Reveal>

          {/* TARJETAS DE SERVICIOS */}
          <Stagger
            className={styles.grid}
            selector=".serviceCardItem"
            direction="up"
            distance={55}
            duration={0.9}
            stagger={0.13}
            scale={0.96}
          >
            {services.map((service, index) => {
              const Icon = icons[service.icon];

              return (
                <article
                  key={service.slug}
                  className={`${styles.card} serviceCardItem`}
                  style={{
                    "--card-index": index,
                  }}
                >
                  <div className={styles.cardGlow} />

                  <div className={styles.cardTop}>
                    <span className={styles.cardNumber}>
                      {service.id}
                    </span>

                    {Icon && (
                      <div className={styles.cardIcon}>
                        <Icon size={29} strokeWidth={1.35} />
                      </div>
                    )}
                  </div>

                  <div className={styles.cardContent}>
                    <h3>{service.title}</h3>

                    <p>{service.subtitle}</p>
                  </div>

                  <div className={styles.cardFooter}>
                    <Link
                      href={`/servicios/${service.slug}`}
                      className={styles.cardLink}
                      aria-label={`Conocer más sobre ${service.title}`}
                    >
                      <span>Conozca este servicio</span>
                      <ArrowUpRight size={18} />
                    </Link>

                    <span className={styles.cardDecoration}>
                      0{index + 1}
                    </span>
                  </div>

                  <div className={styles.cardBottomLine} />
                </article>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.bottomCta}>
        <div className={styles.ctaGlow} />
        <div className={styles.ctaOrb} />
        <div className={styles.ctaPattern} />

        <div className="container">
          <div className={styles.ctaContent}>
            <Reveal direction="left" distance={45}>
              <div>
                <span className="section-label">
                  Atención personalizada
                </span>

                <h2>
                  ¿Su empresa necesita fortalecer la gestión de cartera?
                </h2>

                <p>
                  Conozcamos las necesidades de su organización
                  y evaluemos las alternativas jurídicas que podrían
                  resultar aplicables.
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" distance={45} delay={0.15}>
              <div className={styles.ctaAction}>
                <Link href="/contacto" className="btn btn-primary">
                  Solicite información
                  <ArrowRight size={18} />
                </Link>

                <span>
                  Atención y orientación personalizada
                </span>
              </div>
            </Reveal>
          </div>

          <div className={styles.ctaSignature}>
            <span />
            BERIT LEGAL
          </div>
        </div>
      </section>
    </>
  );
}
