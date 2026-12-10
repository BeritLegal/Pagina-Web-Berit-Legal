
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Scale,
  Handshake,
  Eye,
  Target,
  Users,
  FileCheck,
  MessageCircle,
} from "lucide-react";

import styles from "./firma.module.css";

export const metadata = {
  title: "Nuestra Firma Jurídica",
  description:
    "Conoce BERIT LEGAL, firma especializada en gestión, negociación y recuperación de cartera empresarial. Conoce nuestro enfoque jurídico y metodología de trabajo.",
  alternates: {
    canonical: "/nuestra-firma",
  },
  openGraph: {
    title: "Nuestra Firma Jurídica | BERIT LEGAL",
    description:
      "Conoce nuestro enfoque jurídico, metodología y principios para la gestión y recuperación de cartera empresarial en Colombia.",
    url: "/nuestra-firma",
    type: "website",
  },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Responsabilidad",
    description:
      "Asumimos cada gestión con seriedad, atención al detalle y respeto por las obligaciones y derechos de las partes.",
  },
  {
    icon: Eye,
    title: "Transparencia",
    description:
      "Promovemos una comunicación clara y actuaciones fundamentadas en información verificable.",
  },
  {
    icon: Handshake,
    title: "Compromiso",
    description:
      "Trabajamos con dedicación en la gestión de cada obligación y en la búsqueda de alternativas adecuadas.",
  },
  {
    icon: Scale,
    title: "Legalidad",
    description:
      "Orientamos nuestras actuaciones conforme al marco jurídico aplicable y a los principios que regulan la actividad.",
  },
];

const methodology = [
  {
    number: "01",
    icon: FileCheck,
    title: "Conocimiento del caso",
    description:
      "Conocemos las necesidades de la organización y revisamos la información disponible sobre las obligaciones.",
  },
  {
    number: "02",
    icon: Target,
    title: "Análisis y estrategia",
    description:
      "Evaluamos las características de la cartera para identificar alternativas de gestión acordes con cada situación.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Gestión y acompañamiento",
    description:
      "Desarrollamos las actuaciones de gestión y comunicación que correspondan, de acuerdo con el alcance del servicio.",
  },
  {
    number: "04",
    icon: Users,
    title: "Seguimiento",
    description:
      "Realizamos seguimiento a las gestiones y compromisos para mantener una visión organizada del proceso.",
  },
];

export default function OurFirmPage() {
  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Inicio</Link>
            <span>/</span>
            <span>Nuestra firma</span>
          </div>

          <div className={styles.heroContent}>
            <span className="section-label">
              Conoce BERIT LEGAL
            </span>

            <h1>
              Solidez jurídica.
              <span> Gestión estratégica.</span>
            </h1>

            <p>
              Somos una firma orientada a la gestión y recuperación
              de cartera, con un enfoque profesional que integra
              análisis, estrategia y acompañamiento jurídico.
            </p>

            <Link href="/contacto" className="btn btn-primary">
              Hablemos de tu empresa
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className={styles.heroSignature}>
            <span>BERIT LEGAL</span>
            <span>GESTIÓN Y RECUPERACIÓN DE CARTERA</span>
          </div>
        </div>
      </section>

      {/* PRESENTACIÓN */}
      <section className={`${styles.identity} section`}>
        <div className="container">
          <div className={styles.identityGrid}>
            <div className={styles.identityHeading}>
              <span className="section-label">
                Nuestra identidad
              </span>

              <h2 className="section-title">
                Una gestión enfocada en proteger y recuperar el valor
                de las obligaciones.
              </h2>
            </div>

            <div className={styles.identityText}>
              <p>
                BERIT LEGAL nace con el propósito de ofrecer
                soluciones orientadas a la gestión, negociación
                y recuperación de cartera para empresas y
                organizaciones en Colombia.
              </p>

              <p>
                Entendemos que una cartera bien gestionada es
                importante para la estabilidad y el desarrollo
                de cualquier organización. Por eso, buscamos
                abordar cada situación desde sus particularidades,
                considerando tanto las alternativas de gestión
                como el marco jurídico aplicable.
              </p>

              <p>
                Nuestro enfoque combina organización, comunicación
                y análisis para desarrollar procesos estructurados
                y acordes con las necesidades de cada cliente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ENFOQUE */}
      <section className={styles.approach}>
        <div className="container">
          <div className={styles.approachGrid}>
            <div>
              <span className="section-label">
                Nuestro enfoque
              </span>

              <h2>
                Cada obligación requiere una estrategia adecuada.
              </h2>

              <p>
                No todas las obligaciones presentan las mismas
                condiciones. Por eso, consideramos importante
                analizar cada caso antes de definir las acciones
                de gestión correspondientes.
              </p>

              <Link
                href="/servicios"
                className={styles.textLink}
              >
                Conoce nuestros servicios
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className={styles.approachPanel}>
              <div className={styles.approachPanelIcon}>
                <Scale size={45} strokeWidth={1.2} />
              </div>

              <span>BERIT LEGAL</span>

              <h3>
                Análisis, criterio jurídico y gestión organizada.
              </h3>

              <p>
                Una visión integral de los procesos de recuperación
                de cartera.
              </p>

              <div className={styles.panelLine} />
            </div>
          </div>
        </div>
      </section>

      {/* METODOLOGÍA */}
      <section className={`${styles.methodology} section`}>
        <div className="container">
          <div className={styles.sectionHeading}>
            <span className="section-label">
              Nuestra metodología
            </span>

            <h2 className="section-title">
              Una ruta de trabajo organizada y orientada a resultados.
            </h2>

            <p className="section-description">
              Desarrollamos cada proceso mediante etapas que
              permiten comprender las obligaciones, establecer
              estrategias y realizar seguimiento a la gestión.
            </p>
          </div>

          <div className={styles.methodGrid}>
            {methodology.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className={styles.methodCard}
                >
                  <div className={styles.methodTop}>
                    <span>{step.number}</span>
                    <Icon size={27} strokeWidth={1.4} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section className={styles.values}>
        <div className="container">
          <div className={styles.sectionHeading}>
            <span className="section-label">
              Nuestros principios
            </span>

            <h2 className="section-title">
              Los principios que orientan nuestra gestión.
            </h2>
          </div>

          <div className={styles.valuesGrid}>
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className={styles.valueCard}
                >
                  <div className={styles.valueIcon}>
                    <Icon size={29} strokeWidth={1.4} />
                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EQUIPO */}
      <section className={`${styles.team} section`}>
        <div className="container">
          <div className={styles.teamGrid}>
            <div>
              <span className="section-label">
  Acompañamiento jurídico
</span>

<h2 className="section-title">
  Criterio jurídico al servicio de cada proceso.
</h2>
            </div>

            <div className={styles.teamText}>
              <p>
  El componente jurídico es fundamental en los procesos de
  recuperación de cartera. Por ello, BERIT LEGAL orienta
  cada gestión mediante el análisis de las obligaciones y
  la identificación de las alternativas legales procedentes.
</p>

<p>
  Nuestro enfoque busca ofrecer un acompañamiento profesional,
  cercano y organizado, teniendo en cuenta las particularidades
  de cada cliente y de las obligaciones objeto de gestión.
</p>

              <Link
                href="/contacto"
                className={styles.textLink}
              >
                Contactar con la firma
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <span className="section-label">
            BERIT LEGAL · COLOMBIA
          </span>

          <h2>
            Tu cartera merece una gestión
            <span> profesional y estratégica.</span>
          </h2>

          <p>
            Conoce nuestras alternativas de gestión y conversemos
            sobre las necesidades de tu organización.
          </p>

          <Link href="/contacto" className="btn btn-primary">
            Contactar con BERIT LEGAL
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
