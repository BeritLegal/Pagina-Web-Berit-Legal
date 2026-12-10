
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Handshake,
  Scale,
  FileSearch,
  Building2,
} from "lucide-react";

import { services } from "../../data/services";
import styles from "./servicios.module.css";

const icons = {
  handshake: Handshake,
  scale: Scale,
  "file-search": FileSearch,
  building: Building2,
};

export const metadata = {
  title: "Servicios de Recuperación de Cartera en Colombia",
  description:
    "Conoce los servicios de BERIT LEGAL para empresas: cobro prejurídico, cobro jurídico, recuperación de cartera vencida, negociación de acuerdos y gestión empresarial.",
  alternates: {
    canonical: "/servicios",
  },
  openGraph: {
    title: "Servicios de Recuperación de Cartera | BERIT LEGAL",
    description:
      "Soluciones profesionales para la gestión, negociación y recuperación de cartera empresarial en Colombia.",
    url: "/servicios",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <span className="section-label">Nuestros servicios</span>

          <h1>
            Soluciones jurídicas y estratégicas para la
            <span> recuperación de cartera.</span>
          </h1>

          <p>
            Acompañamos a las empresas mediante soluciones
            orientadas a la gestión, negociación y recuperación
            de obligaciones.
          </p>

          <div className={styles.breadcrumb}>
            <Link href="/">Inicio</Link>
            <span>/</span>
            <span>Servicios</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.intro}>
            <div>
              <span className="section-label">Qué ofrecemos</span>
              <h2 className="section-title">
                Gestión de cartera con enfoque profesional.
              </h2>
            </div>

            <p className="section-description">
              Cada obligación tiene características particulares.
              Por eso, en BERIT LEGAL abordamos la gestión de cartera
              considerando las condiciones de cada empresa, la
              naturaleza de las obligaciones y las alternativas
              jurídicas o de negociación que puedan resultar
              procedentes.
            </p>
          </div>

          <div className={styles.grid}>
            {services.map((service) => {
              const Icon = icons[service.icon];

              return (
                <article
                  key={service.slug}
                  className={styles.card}
                >
                  <div className={styles.cardTop}>
                    <span>{service.id}</span>
                    <Icon size={30} strokeWidth={1.4} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.subtitle}</p>

                  <Link
                    href={`/servicios/${service.slug}`}
                    className={styles.cardLink}
                    aria-label={`Conocer más sobre ${service.title}`}
                  >
                    Conocer servicio
                    <ArrowUpRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.bottomCta}>
        <div className="container">
          <div>
            <span className="section-label">Hablemos</span>
            <h2>
              ¿Tu empresa necesita fortalecer su gestión de cartera?
            </h2>
            <p>
              Conversemos sobre las necesidades de tu organización.
            </p>
          </div>

          <Link href="/contacto" className="btn btn-primary">
            Solicitar información <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
