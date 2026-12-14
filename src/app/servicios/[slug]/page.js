
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Handshake,
  Scale,
  FileSearch,
  Building2,
  ClipboardCheck,
  Wallet,
  FileText,
  FileCheck,
  House,
  Landmark,
} from "lucide-react";

import { Suspense } from "react";

import { services, getServiceBySlug } from "../../../data/services";

import BreadcrumbsSchema from "../../../components/seo/BreadcrumbsSchema";
import ServiceSchema from "../../../components/seo/ServiceSchema";

import Reveal from "../../../components/animations/Reveal";
import Stagger from "../../../components/animations/Stagger";

import styles from "./detalle.module.css";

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

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Servicio no encontrado",
    };
  }

  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `/servicios/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | BERIT LEGAL`,
      description: service.description,
      url: `/servicios/${service.slug}`,
      type: "website",
    },
  };
}

export default function ServiceDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="container section">
          Cargando servicio...
        </div>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = icons[service.icon];

  return (
    <>
      {/* DATOS ESTRUCTURADOS */}
      <BreadcrumbsSchema
        items={[
          {
            name: "Inicio",
            path: "/",
          },
          {
            name: "Servicios",
            path: "/servicios",
          },
          {
            name: service.shortTitle,
            path: `/servicios/${service.slug}`,
          },
        ]}
      />

      <ServiceSchema
        name={service.title}
        description={service.description}
        path={`/servicios/${service.slug}`}
        serviceType={service.shortTitle}
      />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroOrb} />
        <div className={styles.heroPattern} />

        <div className="container">
          <Reveal direction="down" distance={20}>
            <div className={styles.breadcrumb}>
              <Link href="/">Inicio</Link>
              <span>/</span>
              <Link href="/servicios">Servicios</Link>
              <span>/</span>
              <span>{service.shortTitle}</span>
            </div>
          </Reveal>

          <div className={styles.heroContent}>
            <Reveal
              direction="up"
              distance={35}
              scale={0.85}
              duration={0.9}
            >
              <div className={styles.heroIcon}>
                {Icon && <Icon size={39} strokeWidth={1.3} />}
                <span />
              </div>
            </Reveal>

            <Reveal direction="up" distance={35} delay={0.12}>
              <span className={`section-label ${styles.heroLabel}`}>
                BERIT LEGAL · {service.id}
              </span>
            </Reveal>

            <Reveal direction="up" distance={50} delay={0.2}>
              <h1>{service.title}</h1>
            </Reveal>

            <Reveal direction="up" distance={35} delay={0.32}>
              <p>{service.subtitle}</p>
            </Reveal>

            <Reveal direction="up" distance={25} delay={0.45}>
              <Link href="/contacto" className={styles.heroButton}>
                Solicitar información
                <ArrowUpRight size={18} />
              </Link>
            </Reveal>
          </div>

          <Reveal direction="up" distance={20} delay={0.5}>
            <div className={styles.heroFooter}>
              <span />
              <span>ASESORÍA Y GESTIÓN JURÍDICA</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DESCRIPCIÓN */}
      <section className={`${styles.description} section`}>
        <div className={`${styles.descriptionGrid} container`}>
          <Reveal direction="left" distance={55}>
            <div className={styles.descriptionHeading}>
              <span className="section-label">
                Sobre el servicio
              </span>

              <h2 className="section-title">
                Una gestión orientada a las necesidades de tu empresa.
              </h2>

              <div className={styles.headingDecoration}>
                <span />
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" distance={50} delay={0.12}>
            <div className={styles.descriptionText}>
              <p>{service.description}</p>

              <div className={styles.objective}>
                <div className={styles.objectiveTop}>
                  <div className={styles.objectiveIcon}>
                    <ClipboardCheck size={23} strokeWidth={1.5} />
                  </div>

                  <span>ENFOQUE BERIT LEGAL</span>
                </div>

                <h3>Nuestro objetivo</h3>

                <p>{service.objective}</p>

                <div className={styles.objectiveLine} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BENEFICIOS Y ALCANCE */}
      <section className={styles.benefits}>
        <div className="container">
          <Reveal direction="up" distance={40}>
            <div className={styles.sectionHeading}>
              <span className="section-label">
                Alcance del servicio
              </span>

              <h2 className="section-title">
                ¿Qué comprende nuestra gestión?
              </h2>

              <p className="section-description">
                Cada proceso se desarrolla teniendo en cuenta
                las características de las obligaciones y las
                necesidades de la organización.
              </p>

              <div className={styles.sectionHeadingLine} />
            </div>
          </Reveal>

          <Stagger
            className={styles.benefitGrid}
            selector=".benefitItem"
            direction="up"
            distance={35}
            stagger={0.11}
            duration={0.8}
            scale={0.96}
          >
            {service.benefits.map((benefit, index) => (
              <div className={`${styles.benefitItem} benefitItem`} key={index}>
                <div className={styles.benefitNumber}>
                  0{index + 1}
                </div>

                <div className={styles.benefitIcon}>
                  <CheckCircle2 size={23} strokeWidth={1.5} />
                </div>

                <p>{benefit}</p>

                <div className={styles.benefitLine} />
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* METODOLOGÍA */}
      <section className={`${styles.process} section`}>
        <div className="container">
          <Reveal direction="up" distance={40}>
            <div className={styles.sectionHeading}>
              <span className="section-label">
                Nuestra metodología
              </span>

              <h2 className="section-title">
                Un proceso organizado y estratégico.
              </h2>

              <p className="section-description">
                Desarrollamos cada etapa de acuerdo con las
                particularidades de la obligación y las alternativas
                jurídicas que puedan resultar procedentes.
              </p>
            </div>
          </Reveal>

          <Stagger
            className={styles.processGrid}
            selector=".processItem"
            direction="up"
            distance={45}
            stagger={0.15}
            duration={0.9}
            scale={0.95}
          >
            {service.process.map((step, index) => (
              <article
                className={`${styles.processItem} processItem`}
                key={step.title}
              >
                <div className={styles.processTop}>
                  <span className={styles.processNumber}>
                    0{index + 1}
                  </span>

                  <div className={styles.processMarker} />
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <div className={styles.processLine} />
              </article>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaGlow} />
        <div className={styles.ctaOrb} />
        <div className={styles.ctaPattern} />

        <div className="container">
          <Reveal direction="up" distance={45}>
            <div className={styles.ctaContent}>
              <span className="section-label">
                BERIT LEGAL · COLOMBIA
              </span>

              <div className={styles.ctaDecoration}>
                <span />
                <span />
                <span />
              </div>

              <h2>
                Conversemos sobre las necesidades de tu empresa.
              </h2>

              <p>
                En BERIT LEGAL podemos orientarte sobre las alternativas
                de gestión aplicables a las características de tu caso.
              </p>

              <Link href="/contacto" className={styles.ctaButton}>
                Contactar con BERIT LEGAL
                <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>

          <div className={styles.ctaFooter}>
            <span />
            SOLUCIONES JURÍDICAS Y ESTRATÉGICAS
          </div>
        </div>
      </section>
    </>
  );
}
