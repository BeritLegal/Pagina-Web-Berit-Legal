
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Scale,
  FileSearch,
  Handshake,
  Building2,
  ShieldCheck,
  Target,
  Globe2,
} from "lucide-react";

import styles from "./page.module.css";

export const metadata = {
  title: "Recuperación de Cartera para Empresas en Colombia",
  description:
    "En BERIT LEGAL ofrecemos servicios de cobro prejurídico, cobro jurídico, negociación y recuperación de cartera empresarial en Colombia.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "BERIT LEGAL | Recuperación de Cartera en Colombia",
    description:
      "Soluciones profesionales de recuperación, negociación y gestión de cartera para empresas en Colombia.",
    url: "/",
    siteName: "BERIT LEGAL",
    locale: "es_CO",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    title: "Cobro prejurídico de cartera",
    description:
      "Gestión estratégica de obligaciones pendientes mediante mecanismos de acercamiento y negociación.",
    icon: Handshake,
    href: "/servicios/cobro-prejuridico",
  },
  {
    number: "02",
    title: "Cobro jurídico de cartera",
    description:
      "Acompañamiento jurídico en las acciones orientadas a la recuperación de obligaciones.",
    icon: Scale,
    href: "/servicios/cobro-juridico",
  },
  {
    number: "03",
    title: "Recuperación de cartera vencida",
    description:
      "Estrategias para gestionar obligaciones vencidas y mejorar la recuperación de recursos.",
    icon: FileSearch,
    href: "/servicios/recuperacion-cartera",
  },
  {
    number: "04",
    title: "Negociación y acuerdos de pago",
    description:
      "Alternativas de negociación orientadas a facilitar acuerdos entre acreedores y deudores.",
    icon: Handshake,
    href: "/servicios/negociacion-acuerdos",
  },
  {
    number: "05",
    title: "Gestión de cartera empresarial",
    description:
      "Soluciones para empresas que buscan fortalecer sus procesos de gestión y recuperación de cartera.",
    icon: Building2,
    href: "/servicios/gestion-empresarial",
  },
];

const advantages = [
  {
    icon: Target,
    title: "Estrategia personalizada",
    description:
      "Cada proceso requiere una estrategia alineada con las características de la obligación y las necesidades del cliente.",
  },
  {
    icon: ShieldCheck,
    title: "Enfoque profesional",
    description:
      "Gestión responsable, comunicación clara y atención orientada a las necesidades de cada empresa.",
  },
  {
    icon: Globe2,
    title: "Cobertura nacional",
    description:
      "Proyección de nuestros servicios para empresas en diferentes regiones de Colombia.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />

        <div className={`${styles.heroContent} container`}>
          <span className={styles.eyebrow}>
            BERIT LEGAL · RECAUDO DE CARTERA
          </span>

          <h1>
            Recuperación de cartera
            <br />
            para proteger el valor
            <br />
            <span>y los recursos de tu empresa.</span>
          </h1>

          <p>
            Soluciones profesionales en recuperación y gestión
            de cartera, orientadas a acompañar a las empresas
            en la protección de sus recursos.
          </p>

          <div className={styles.heroActions}>
            <Link href="/contacto" className="btn btn-primary">
              Solicitar asesoría <ArrowUpRight size={17} />
            </Link>

            <Link href="/servicios" className="btn btn-outline">
              Conocer servicios <ArrowRight size={16} />
            </Link>
          </div>

          <div className={styles.heroFooter}>
            <span>01 / SOLUCIONES EMPRESARIALES</span>
            <span>COBERTURA NACIONAL · COLOMBIA</span>
          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className={`${styles.intro} section`}>
        <div className={`${styles.introGrid} container`}>
          <div className={styles.introHeading}>
            <span className="section-label">Nuestra esencia</span>

            <h2 className="section-title">
              La recuperación de cartera también es una decisión
              estratégica.
            </h2>
          </div>

          <div className={styles.introText}>
            <p>
              En BERIT LEGAL entendemos que una gestión eficiente
              de cartera es fundamental para la estabilidad y
              el crecimiento de las empresas.
            </p>

            <p>
              Por eso, orientamos nuestros servicios a la gestión,
              negociación y recuperación de obligaciones, con
              un enfoque profesional y soluciones adaptadas a
              cada necesidad.
            </p>

            <Link href="/nuestra-firma" className={styles.textLink}>
              Conoce nuestra firma <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className={`${styles.services} section`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className="section-label">Qué hacemos</span>
              <h2 className="section-title">
                Soluciones para cada etapa de tu cartera.
              </h2>
            </div>

            <Link href="/servicios" className={styles.textLink}>
              Todos los servicios <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  href={service.href}
                  className={styles.serviceCard}
                  key={service.number}
                >
                  <div className={styles.serviceTop}>
                    <span>{service.number}</span>
                    <Icon size={27} strokeWidth={1.4} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className={styles.serviceArrow}>
                    <ArrowUpRight size={19} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* DIFERENCIALES */}
      <section className={`${styles.advantages} section`}>
        <div className={`${styles.advantagesGrid} container`}>
          <div className={styles.advantagesIntro}>
            <span className="section-label">Por qué BERIT LEGAL</span>

            <h2 className="section-title">
              Una gestión profesional enfocada en tus objetivos.
            </h2>

            <p className="section-description">
              Trabajamos para brindar soluciones de gestión y
              recuperación de cartera que respondan a las
              necesidades particulares de cada organización.
            </p>
          </div>

          <div className={styles.advantagesList}>
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div className={styles.advantageItem} key={item.title}>
                  <div className={styles.advantageIcon}>
                    <Icon size={24} strokeWidth={1.5} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <span className={styles.eyebrow}>BERIT LEGAL · COLOMBIA</span>

          <h2>
            Tu empresa necesita una gestión de cartera
            <span> a la altura de sus objetivos.</span>
          </h2>

          <p>
            Conversemos sobre las necesidades de tu organización
            y las alternativas de gestión que podemos ofrecerte.
          </p>

          <Link href="/contacto" className="btn btn-primary">
            Hablemos de tu empresa <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
