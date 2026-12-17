
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Scale,
  Handshake,
  Eye,
  Target,
  FileCheck,
  MessageCircle,
} from "lucide-react";

import Reveal from "../../components/animations/Reveal";
import Stagger from "../../components/animations/Stagger";

import styles from "./firma.module.css";

export const metadata = {
  title: "Nuestra Firma | BERIT LEGAL S.A.S.",
  description:
  "Conozca BERIT LEGAL S.A.S., firma de abogados con servicios de asesoría jurídica, litigio y recuperación de cartera empresarial en Colombia.",
  alternates: {
    canonical: "/nuestra-firma",
  },
  openGraph: {
    title: "Nuestra Firma | BERIT LEGAL S.A.S.",
    description:
      "Conozca nuestra visión, enfoque jurídico y compromiso con la asesoría, el litigio y la recuperación de cartera en Colombia.",
    url: "/nuestra-firma",
    type: "website",
  },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Responsabilidad",
    description:
      "Asumimos cada asunto con seriedad, compromiso y atención a sus particularidades, procurando actuar con diligencia en cada etapa.",
  },
  {
    icon: Eye,
    title: "Transparencia",
    description:
      "Promovemos relaciones profesionales basadas en información clara, comunicación honesta y expectativas realistas.",
  },
  {
    icon: Handshake,
    title: "Compromiso",
    description:
      "Acompañamos a nuestros clientes con dedicación, buscando comprender sus necesidades y atender cada asunto con profesionalismo.",
  },
  {
    icon: Scale,
    title: "Ética y legalidad",
    description:
      "Orientamos nuestra actividad por el respeto al ordenamiento jurídico, los principios éticos y los deberes propios del ejercicio profesional.",
  },
];

const methodology = [
  {
    number: "01",
    icon: FileCheck,
    title: "Escucha y conocimiento",
    description:
      "Conocemos las necesidades del cliente, comprendemos los antecedentes y recopilamos la información relevante para entender cada situación jurídica.",
  },
  {
    number: "02",
    icon: Target,
    title: "Análisis jurídico",
    description:
      "Estudiamos las circunstancias del caso, identificamos el marco normativo aplicable y evaluamos las alternativas jurídicas disponibles.",
  },
  {
    number: "03",
    icon: Scale,
    title: "Estrategia y actuación",
    description:
      "Definimos una ruta de trabajo y desarrollamos las actuaciones de asesoría, gestión o representación que correspondan.",
  },
  {
    number: "04",
    icon: MessageCircle,
    title: "Seguimiento y comunicación",
    description:
      "Mantenemos informado al cliente sobre el desarrollo de las gestiones y los avances relevantes de su asunto.",
  },
];

export default function OurFirmPage() {
  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className="container">
          <Reveal direction="down" distance={18} duration={0.8}>
            <div className={styles.breadcrumb}>
              <Link href="/">Inicio</Link>
              <span>/</span>
              <span>Nuestra firma</span>
            </div>
          </Reveal>

          <div className={styles.heroContent}>
            <Reveal direction="up" distance={45} duration={1}>
              <span className="section-label">
                Conoce BERIT LEGAL
              </span>
            </Reveal>

            <Reveal
              direction="up"
              distance={65}
              delay={0.12}
              duration={1.15}
            >
              <h1>
                Solidez jurídica
                <span> Gestión estratégica</span>
              </h1>
            </Reveal>

            <Reveal
              direction="up"
              distance={35}
              delay={0.25}
              duration={0.95}
            >
              <p>
                Somos una firma de abogados que integra conocimiento
                jurídico, análisis estratégico y acompañamiento profesional
                para ofrecer soluciones en asesoría, litigio y recuperación
                de cartera.
              </p>
            </Reveal>

            <Reveal
              direction="up"
              distance={25}
              delay={0.38}
              duration={0.9}
            >
              <Link href="/contacto" className="btn btn-primary">
                Conversemos sobre sus necesidades jurídicas
                <ArrowUpRight size={17} />
              </Link>
            </Reveal>
          </div>

          <Reveal direction="up" distance={25} delay={0.45}>
            <div className={styles.heroSignature}>
              <span>BERIT LEGAL</span>
              <span>ASESORÍA · LITIGIO · RECUPERACIÓN DE CARTERA</span>
            </div>
          </Reveal>
        </div>
      </section>

     
{/* IDENTIDAD Y SIGNIFICADO DE BERIT */}
<section className={`${styles.meaning} section`}>
  <div className="container">
    <div className={styles.meaningGrid}>
      <Reveal
        direction="left"
        distance={65}
        duration={1.05}
        className={styles.meaningContent}
      >
        <span className="section-label">
          Sobre nosotros
        </span>

        <h2>
          Más que asesoría jurídica,
          <span> un pacto de confianza</span>
        </h2>

        <p className={styles.meaningOrigin}>
          BERIT (ברית) · Del hebreo: pacto, alianza
        </p>

        <div className={styles.meaningDivider} />

        <p>
          El nombre BERIT representa el pacto de confianza
          que buscamos construir con cada cliente. Esta idea
          constituye el fundamento de nuestras relaciones
          profesionales y orienta la manera en que asumimos
          cada compromiso jurídico.
        </p>

        <p>
          En BERIT LEGAL S.A.S. ofrecemos asesoría,
          acompañamiento y soluciones jurídicas desde una
          perspectiva responsable, transparente y estratégica,
          procurando comprender las necesidades de cada
          persona y organización.
        </p>

        <Link
          href="/contacto"
          className={styles.meaningLink}
        >
          Conozca nuestra firma
          <ArrowRight size={17} />
        </Link>
      </Reveal>

      <Reveal
        direction="right"
        distance={75}
        duration={1.15}
        delay={0.12}
        className={styles.meaningVisual}
      >
        <div className={styles.meaningImageWrap}>
          <img
            src="https://images.pexels.com/photos/6699296/pexels-photo-6699296.jpeg?auto=compress&cs=tinysrgb&w=2000"
            alt="Acuerdo profesional que representa la confianza y alianza de BERIT LEGAL"
            className={styles.meaningImage}
          />

          <div className={styles.meaningImageOverlay} />

          <div className={styles.meaningCorner} />
        </div>

        <div className={styles.meaningBadge}>
          <div className={styles.meaningBadgeTop}>
  <span>+5 AÑOS</span>
  <Scale size={27} strokeWidth={1.3} />
</div>

<strong>
  De servicio y experiencia jurídica.
</strong>

<p>
  Una trayectoria construida sobre el compromiso,
  la responsabilidad y la confianza.
</p>
        </div>

        <div className={styles.meaningCaption}>
          BERIT LEGAL S.A.S. · FIRMA DE ABOGADOS
        </div>
      </Reveal>
    </div>
  </div>
</section>


      {/* ENFOQUE */}
      <section className={styles.approach}>
        <div className="container">
          <div className={styles.approachGrid}>
            <Reveal
              direction="left"
              distance={65}
              duration={1}
              className={styles.approachContent}
            >
              <span className="section-label">
                Nuestro enfoque
              </span>

              <h2>
                Cada asunto jurídico merece una estrategia propia
              </h2>

              <p>
                En BERIT LEGAL entendemos que cada situación tiene
                circunstancias, necesidades y particularidades
                diferentes. Por eso, abordamos cada asunto mediante
                un análisis jurídico que permite identificar el
                contexto, evaluar las alternativas disponibles y
                establecer una ruta de actuación adecuada.
              </p>

              <p>
                Nuestro ejercicio profesional integra conocimiento
                jurídico, planeación y comunicación permanente,
                procurando que cada cliente comprenda las actuaciones
                y alternativas relacionadas con su caso.
              </p>

              <Link href="/contacto" className={styles.textLink}>
                Consulte con nuestra firma sobre su caso
                <ArrowRight size={17} />
              </Link>
            </Reveal>

            <Reveal
              direction="right"
              distance={75}
              duration={1.15}
              delay={0.12}
              className={styles.approachPanelWrapper}
            >
              <div className={styles.approachPanel}>
                <div className={styles.approachPanelOrb} />
                <div className={styles.approachPanelIcon}>
                  <Scale size={45} strokeWidth={1.2} />
                </div>

                <span>BERIT LEGAL</span>

                <h3>
                  Conocimiento jurídico, análisis y estrategia
                </h3>

                <p>
                  Una visión profesional orientada a comprender
                  cada situación y desarrollar alternativas
                  jurídicas acordes con sus particularidades.
                </p>

                <div className={styles.panelLine} />
                <div className={styles.panelCorner} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* METODOLOGÍA */}
      <section className={`${styles.methodology} section`}>
        <div className="container">
          <Reveal direction="up" distance={40} duration={0.9}>
            <div className={styles.sectionHeading}>
              <span className="section-label">
                Nuestra metodología
              </span>

              <h2 className="section-title">
                Un acompañamiento jurídico estructurado en cada etapa
              </h2>

              <p className="section-description">
                Abordamos cada asunto mediante un proceso que integra
                conocimiento, análisis, estrategia y seguimiento,
                procurando una atención organizada y acorde con las
                necesidades de cada cliente.
              </p>
            </div>
          </Reveal>

          <Stagger
            className={styles.methodGrid}
            selector=".method-card-item"
            direction="up"
            distance={65}
            duration={1}
            stagger={0.17}
            scale={0.94}
          >
            {methodology.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className={`${styles.methodCard} method-card-item`}
                >
                  <div className={styles.methodTop}>
                    <span>{step.number}</span>
                    <Icon size={27} strokeWidth={1.4} />
                  </div>

                  <div className={styles.methodAccent} />

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  <span className={styles.methodCardNumber}>
                    {step.number}
                  </span>
                </article>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* VALORES */}
      <section className={styles.values}>
        <div className="container">
          <Reveal direction="up" distance={40} duration={0.9}>
            <div className={styles.sectionHeading}>
              <span className="section-label">
                Nuestros principios
              </span>

              <h2 className="section-title">
                Los principios que dan sentido a nuestro ejercicio profesional
              </h2>

              <p className="section-description">
                Creemos que el ejercicio del derecho exige más que
                conocimiento jurídico. Requiere responsabilidad,
                transparencia y respeto por quienes confían en
                nuestro trabajo.
              </p>
            </div>
          </Reveal>

          <Stagger
            className={styles.valuesGrid}
            selector=".value-card-item"
            direction="up"
            distance={55}
            duration={0.95}
            stagger={0.16}
            scale={0.95}
          >
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className={`${styles.valueCard} value-card-item`}
                >
                  <span className={styles.valueIndex}>
                    0{index + 1}
                  </span>

                  <div className={styles.valueIcon}>
                    <Icon size={29} strokeWidth={1.4} />
                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                  <div className={styles.valueCardLine} />
                </article>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ACOMPAÑAMIENTO JURÍDICO */}
      <section className={`${styles.team} section`}>
        <div className="container">
          <div className={styles.teamGrid}>
            <Reveal
              direction="left"
              distance={60}
              duration={1}
            >
              <span className="section-label">
                Acompañamiento jurídico
              </span>

              <h2 className="section-title">
                Cercanía profesional y criterio jurídico en cada asunto
              </h2>

              <div className={styles.teamDecoration}>
                <span>BERIT</span>
              </div>
            </Reveal>

            <Stagger
              className={styles.teamText}
              selector=".team-paragraph"
              direction="up"
              distance={35}
              duration={0.9}
              stagger={0.18}
            >
              <p className="team-paragraph">
                En BERIT LEGAL consideramos que una adecuada
                atención jurídica comienza por comprender a
                cada cliente, sus circunstancias y los objetivos
                que busca alcanzar.
              </p>

              <p className="team-paragraph">
                Por eso, procuramos ofrecer un acompañamiento
                profesional basado en el análisis de cada caso,
                la comunicación clara y la definición de actuaciones
                acordes con las necesidades jurídicas identificadas.
              </p>

              <p className="team-paragraph">
                Nuestro compromiso es mantener una relación
                profesional transparente, en la que el cliente
                conozca el desarrollo de su asunto y cuente con
                información sobre las gestiones realizadas.
              </p>

              <Link href="/contacto" className={styles.textLink}>
                Conozca nuestros canales de atención
                <ArrowRight size={17} />
              </Link>
            </Stagger>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaGlow} />
        <div className={styles.ctaPattern} />

        <div className="container">
          <Reveal direction="up" distance={35} duration={0.9}>
            <span className="section-label">
              Hablemos de su caso
            </span>
          </Reveal>

          <Reveal
            direction="up"
            distance={55}
            delay={0.12}
            duration={1.05}
          >
            <h2>
              El respaldo jurídico que necesita para avanzar con
              {" "}<span>confianza</span>
            </h2>
          </Reveal>

          <Reveal
            direction="up"
            distance={35}
            delay={0.25}
            duration={0.95}
          >
            <p>
              Cuéntenos qué necesita. En BERIT LEGAL estamos
              preparados para conocer su situación y orientarle
              sobre las alternativas jurídicas disponibles.
            </p>
          </Reveal>

          <Reveal
            direction="up"
            distance={25}
            delay={0.38}
            duration={0.9}
          >
            <div className={`hero-actions ${styles.ctaActions}`}>
              <Link href="/contacto" className="btn btn-primary">
                Comuníquese con nuestra firma
                <ArrowRight size={17} />
              </Link>

              <a
                href="https://wa.me/573225977863"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Comuníquese con nosotros por WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
