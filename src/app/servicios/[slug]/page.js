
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
} from "lucide-react";

import { services, getServiceBySlug } from "../../../data/services";

import BreadcrumbsSchema from "../../../components/seo/BreadcrumbsSchema";
import ServiceSchema from "../../../components/seo/ServiceSchema";

import { Suspense } from "react";

import styles from "./detalle.module.css";

const icons = {
  handshake: Handshake,
  scale: Scale,
  "file-search": FileSearch,
  building: Building2,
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
    title: service.seoTitle,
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

    <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Inicio</Link>
            <span>/</span>
            <Link href="/servicios">Servicios</Link>
            <span>/</span>
            <span>{service.shortTitle}</span>
          </div>

          <div className={styles.heroContent}>
            <div className={styles.heroIcon}>
              <Icon size={38} strokeWidth={1.3} />
            </div>

            <span className="section-label">
              BERIT LEGAL · {service.id}
            </span>

            <h1>{service.title}</h1>

            <p>{service.subtitle}</p>

            <Link href="/contacto" className="btn btn-primary">
              Solicitar información <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.description} section`}>
        <div className={`${styles.descriptionGrid} container`}>
          <div>
            <span className="section-label">Sobre el servicio</span>

            <h2 className="section-title">
              Una gestión orientada a las necesidades de tu empresa.
            </h2>
          </div>

          <div className={styles.descriptionText}>
            <p>{service.description}</p>

            <div className={styles.objective}>
              <h3>
                <ClipboardCheck size={21} />
                Nuestro objetivo
              </h3>

              <p>{service.objective}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.benefits}>
        <div className="container">
          <div className={styles.sectionHeading}>
            <span className="section-label">Alcance del servicio</span>

            <h2 className="section-title">
              ¿Qué comprende nuestra gestión?
            </h2>

            <p className="section-description">
              Cada proceso se desarrolla teniendo en cuenta
              las características de las obligaciones y las
              necesidades de la organización.
            </p>
          </div>

          <div className={styles.benefitGrid}>
            {service.benefits.map((benefit, index) => (
              <div className={styles.benefitItem} key={index}>
                <CheckCircle2 size={22} />
                <p>{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.process} section`}>
        <div className="container">
          <div className={styles.sectionHeading}>
            <span className="section-label">Nuestra metodología</span>

            <h2 className="section-title">
              Un proceso organizado y estratégico.
            </h2>
          </div>

          <div className={styles.processGrid}>
            {service.process.map((step, index) => (
              <article className={styles.processItem} key={step.title}>
                <span className={styles.processNumber}>
                  0{index + 1}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <span className="section-label">BERIT LEGAL · COLOMBIA</span>

          <h2>
            Conversemos sobre las necesidades de tu empresa.
          </h2>

          <p>
            En BERIT LEGAL podemos orientarte sobre las alternativas
            de gestión aplicables a las características de tu caso.
          </p>

          <Link href="/contacto" className="btn btn-primary">
            Contactar con BERIT LEGAL <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
