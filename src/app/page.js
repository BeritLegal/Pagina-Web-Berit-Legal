
  import Link from "next/link";
  import {
    ArrowRight,
    ArrowUpRight,
    Scale,
    FileSearch,
    Handshake,
    ShieldCheck,
    Target,
    Globe2,
  } from "lucide-react";

  import HeroCarousel from "../components/home/HeroCarousel";
  import Reveal from "../components/animations/Reveal";
  import Stagger from "../components/animations/Stagger";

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

  const valueProps = [
    {
      icon: Globe2,
      title: "Cobertura nacional",
      description:
        "Acompañamos la gestión de recuperación de cartera en todo el territorio colombiano.",
    },
    {
      icon: FileSearch,
      title: "Diagnóstico inicial gratuito",
      description:
        "Analizamos las características de las obligaciones para identificar alternativas de recuperación.",
    },
    {
      icon: ShieldCheck,
      title: "Honorarios sobre recuperación efectiva",
      description:
        "Nuestro modelo de honorarios se encuentra ligado a los valores efectivamente recuperados.",
    },
    {
      icon: Handshake,
      title: "Negociación estratégica",
      description:
        "Promovemos alternativas de pago que permitan recuperar recursos y preservar relaciones comerciales.",
    },
    {
      icon: Target,
      title: "Gestión especializada",
      description:
        "Definimos estrategias de acuerdo con las particularidades jurídicas y económicas de cada obligación.",
    },
    {
      icon: Scale,
      title: "Actuación ética y responsable",
      description:
        "Desarrollamos nuestras gestiones respetando la normativa y los derechos de las personas involucradas.",
    },
  ];

  export default function HomePage() {
    return (
      <>
        {/* HERO */}
        <HeroCarousel />

        {/* QUIÉNES SOMOS */}
        <section className={`${styles.about} section`}>
          <div className={`${styles.aboutGrid} container`}>
            <Reveal
              direction="left"
              distance={65}
              duration={1}
              delay={0.1}
              className={styles.aboutContent}
            >
              <span className="section-label">Quiénes somos</span>

              <h2 className="section-title">
                Aliados estratégicos en la recuperación de su patrimonio
              </h2>

              <p>
                En BERIT LEGAL S.A.S. somos una firma de abogados
                especializada en la recuperación de cartera vencida
                y activos financieros en todo el territorio nacional.
                Combinamos el rigor del derecho procesal y comercial
                colombiano con estrategias de negociación persuasiva.
                Así convertimos cuentas por cobrar en liquidez para
                su empresa, sin sacrificar su reputación corporativa
                ni la relación con sus clientes.
              </p>

              <Link href="/nuestra-firma" className={styles.textLink}>
                Conozca nuestra firma <ArrowUpRight size={17} />
              </Link>
            </Reveal>

            <Reveal
              direction="right"
              distance={65}
              duration={1.1}
              delay={0.2}
              scale={0.94}
              className={styles.aboutCardWrapper}
            >
              <div className={styles.beritCard}>
                <span className={styles.beritLabel}>Nuestra esencia</span>

                <div className={styles.hebrew}>בְּרִית</div>

                <h3>Berit</h3>

                <span className={styles.translation}>
                  Del hebreo: pacto, alianza.
                </span>

                <div className={styles.beritDivider} />

                <p>
                  Así entendemos la relación con cada cliente: un
                  compromiso serio, transparente y orientado a resultados.
                </p>

                <span className={styles.beritDecoration}>
                  BERIT LEGAL S.A.S.
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* LÍNEAS DE SERVICIO */}
        <section className={`${styles.businessLines} section`}>
          <div className="container">
            <Reveal direction="up" distance={45} duration={0.9}>
              <div className={styles.businessHeader}>
                <span className="section-label">
                  Nuestras líneas de servicio
                </span>

                <h2 className="section-title">
                  Dos especialidades. Una misma visión jurídica
                </h2>

                <p className="section-description">
                  En BERIT LEGAL integramos estrategias especializadas
                  de recuperación de cartera con asesoría y representación
                  jurídica en diferentes áreas del derecho.
                </p>
              </div>
            </Reveal>

            <Stagger
              selector=".business-line-card"
              direction="up"
              distance={55}
              duration={0.95}
              stagger={0.2}
              scale={0.96}
              className={styles.businessStagger}
            >
              <div className={styles.businessGrid}>
                <article className={`${styles.businessCard} business-line-card`}>
                  <div className={styles.businessImageCollection}>
                    <div className={styles.businessImageDebt} />
                    <span className={styles.businessNumber}>01</span>
                  </div>

                  <div className={styles.businessContent}>
                    <span className={styles.businessCategory}>
                      SOLUCIONES EMPRESARIALES
                    </span>

                    <h3>Recaudo y recuperación de cartera</h3>

                    <p>
                      Gestionamos obligaciones pendientes mediante
                      estrategias de cobro prejurídico, negociación
                      y representación judicial, buscando recuperar
                      los recursos de su empresa.
                    </p>

                    <ul>
                      <li>Gestión prejurídica y negociación.</li>
                      <li>Procesos ejecutivos y cobro judicial.</li>
                      <li>Recuperación de activos financieros.</li>
                      <li>Gestión de cartera empresarial.</li>
                    </ul>

                    <Link href="/servicios" className={styles.businessLink}>
                      Conozca nuestros servicios de recaudo <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </article>

                <article className={`${styles.businessCard} business-line-card`}>
                  <div className={styles.businessImageCollection}>
                    <div className={styles.businessImageLaw} />
                    <span className={styles.businessNumber}>02</span>
                  </div>

                  <div className={styles.businessContent}>
                    <span className={styles.businessCategory}>
                      ASESORÍA Y REPRESENTACIÓN LEGAL
                    </span>

                    <h3>Litigio y servicios jurídicos</h3>

                    <p>
                      Brindamos asesoría y representación legal
                      orientadas a proteger los derechos e intereses
                      de nuestros clientes en diferentes áreas del derecho.
                    </p>

                    <ul>
                      <li>Derecho público y procesal.</li>
                      <li>Derecho penal.</li>
                      <li>Derecho civil y de familia.</li>
                      <li>Derecho comercial y laboral.</li>
                    </ul>

                    <Link
                      href="/nuestra-firma"
                      className={styles.businessLink}
                    >
                      Conozca nuestra práctica jurídica <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </article>
              </div>
            </Stagger>
          </div>
        </section>

        {/* PROPUESTA DE VALOR */}
        <section className={`${styles.value} section`}>
          <div className="container">
            <Reveal direction="up" distance={45} duration={0.9}>
              <div className={styles.valueHeader}>
                <span className="section-label">Nuestro compromiso</span>

                <h2 className="section-title">
                  Soluciones jurídicas con estrategia, compromiso y transparencia
                </h2>

                <p className="section-description">
                  Integramos conocimiento jurídico y una gestión cercana para
                  ofrecer respuestas profesionales, enfocadas en proteger los
                  intereses y el patrimonio de nuestros clientes.
                </p>
              </div>
            </Reveal>

            <Stagger
              selector=".value-card-item"
              direction="up"
              distance={45}
              duration={0.8}
              stagger={0.12}
              scale={0.95}
              className={styles.valueStagger}
            >
              <div className={styles.valueGrid}>
                {valueProps.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <article
                      className={`${styles.valueCard} value-card-item`}
                      key={item.title}
                    >
                      <div className={styles.valueTop}>
                        <span className={styles.valueNumber}>
                          0{index + 1}
                        </span>

                        <div className={styles.valueIcon}>
                          <Icon size={24} strokeWidth={1.6} />
                        </div>
                      </div>

                      <h3>{item.title}</h3>

                      <p>{item.description}</p>
                    </article>
                  );
                })}
              </div>
            </Stagger>
          </div>
        </section>

        {/* GESTIÓN DE CARTERA */}
        <section className={`${styles.collection} section`}>
          <div className="container">
            <Reveal direction="up" distance={45} duration={0.9}>
              <div className={styles.collectionHeader}>
                <span className="section-label">
                  Recuperación de cartera
                </span>

                <h2 className="section-title">
                  Una gestión estratégica en cada etapa del proceso
                </h2>

                <p className="section-description">
                  Diseñamos estrategias de recuperación de acuerdo con las
                  características de cada obligación, priorizando soluciones
                  eficientes y una actuación jurídica responsable.
                </p>
              </div>
            </Reveal>

            <Stagger
              selector=".collection-card-item"
              direction="up"
              distance={50}
              duration={0.95}
              stagger={0.2}
              scale={0.97}
              className={styles.collectionStagger}
            >
              <div className={styles.collectionGrid}>
                <article
                  className={`${styles.collectionCard} collection-card-item`}
                >
                  <div className={styles.collectionCardTop}>
                    <span className={styles.collectionNumber}>01</span>
                    <span className={styles.collectionTag}>
                      ETAPA PERSUASIVA
                    </span>
                  </div>

                  <h3>Cobro prejurídico</h3>

                  <p className={styles.collectionIntro}>
                    Buscamos recuperar las obligaciones pendientes mediante
                    comunicación directa, negociación y acuerdos de pago,
                    evitando acudir a instancias judiciales cuando sea posible.
                  </p>

                  <div className={styles.collectionDetail}>
                    <h4>Alcance de la gestión</h4>
                    <p>
                      Contacto con deudores en todo el territorio nacional
                      mediante comunicaciones escritas, telefónicas y digitales.
                    </p>
                  </div>

                  <div className={styles.collectionDetail}>
                    <h4>Metodología</h4>
                    <p>
                      Verificación básica de información de contacto y
                      patrimonial, acercamientos de negociación y estructuración
                      de acuerdos respaldados por garantías reales o personales,
                      cuando corresponda.
                    </p>
                  </div>

                  <div className={styles.collectionBenefit}>
                    <span>BENEFICIO</span>
                    <p>
                      Favorece la recuperación de liquidez sin iniciar un proceso
                      judicial y procurando preservar las relaciones comerciales.
                    </p>
                  </div>

                  <Link href="/servicios" className={styles.collectionLink}>
                    Consulte nuestros servicios de recaudo <ArrowUpRight size={17} />
                  </Link>
                </article>

                <article
                  className={`${styles.collectionCard} ${styles.collectionCardDark} collection-card-item`}
                >
                  <div className={styles.collectionCardTop}>
                    <span className={styles.collectionNumber}>02</span>
                    <span className={styles.collectionTag}>
                      ETAPA JUDICIAL
                    </span>
                  </div>

                  <h3>Cobro jurídico</h3>

                  <p className={styles.collectionIntro}>
                    Cuando la negociación no permite alcanzar una solución,
                    evaluamos las alternativas judiciales para exigir el
                    cumplimiento de las obligaciones y proteger los intereses
                    del acreedor.
                  </p>

                  <div className={styles.collectionDetail}>
                    <h4>Alcance de la gestión</h4>
                    <p>
                      Representación judicial a nivel nacional ante la
                      jurisdicción ordinaria, de acuerdo con la competencia
                      y las particularidades de cada asunto.
                    </p>
                  </div>

                  <div className={styles.collectionDetail}>
                    <h4>Metodología</h4>
                    <p>
                      Promoción y seguimiento de procesos ejecutivos con
                      garantías personales, hipotecarias o prendarias;
                      solicitud de medidas cautelares como embargos y secuestros,
                      y acompañamiento en las actuaciones y audiencias pertinentes.
                    </p>
                  </div>

                  <div className={styles.collectionBenefit}>
                    <span>BENEFICIO</span>
                    <p>
                      Acompañamiento jurídico durante el proceso, hasta la
                      liquidación del crédito y la entrega de los recursos
                      efectivamente recuperados, según corresponda.
                    </p>
                  </div>

                  <Link href="/servicios" className={styles.collectionLink}>
                    Solicite un diagnóstico de su cartera <ArrowUpRight size={17} />
                  </Link>
                </article>
              </div>
            </Stagger>

            <Reveal direction="up" distance={35} duration={0.8}>
              <div className={styles.collectionResponsible}>
                <div className={styles.collectionResponsibleIcon}>
                  <ShieldCheck size={27} strokeWidth={1.5} />
                </div>

                <div>
                  <h3>Gestión de cobro responsable</h3>

                  <p>
                    Todas nuestras gestiones de recaudo deben desarrollarse
                    respetando la dignidad de las personas, la protección de
                    datos personales y las disposiciones legales aplicables,
                    incluyendo las normas sobre contacto para actividades
                    de cobranza.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CÓMO TRABAJAMOS */}
        <section className={`${styles.process} section`}>
          <div className="container">
            <Reveal direction="up" distance={45} duration={0.9}>
              <div className={styles.processHeader}>
                <span className="section-label">Nuestro proceso</span>

                <h2 className="section-title">
                  Un proceso claro, estratégico y orientado a resultados
                </h2>

                <p className="section-description">
                  Acompañamos cada etapa de la gestión de cartera con
                  comunicación permanente, análisis jurídico y seguimiento
                  de las acciones realizadas.
                </p>
              </div>
            </Reveal>

            <Stagger
              selector=".process-step-item"
              direction="up"
              distance={45}
              duration={0.8}
              stagger={0.15}
              scale={0.96}
              className={styles.processStagger}
            >
              <div className={styles.processGrid}>
                <article className={`${styles.processStep} process-step-item`}>
                  <span className={styles.processNumber}>01</span>
                  <div className={styles.processLine} />
                  <span className={styles.processLabel}>PRIMER CONTACTO</span>
                  <h3>Recepción y diagnóstico</h3>
                  <p>
                    Recibimos la información de las obligaciones y realizamos
                    un diagnóstico inicial gratuito para evaluar la cartera,
                    identificar sus características y establecer alternativas
                    de gestión.
                  </p>
                </article>

                <article className={`${styles.processStep} process-step-item`}>
                  <span className={styles.processNumber}>02</span>
                  <div className={styles.processLine} />
                  <span className={styles.processLabel}>PLANEACIÓN</span>
                  <h3>Estrategia y contacto</h3>
                  <p>
                    Definimos la estrategia de recuperación y adelantamos
                    acercamientos con los deudores mediante comunicaciones
                    formales y mecanismos de negociación.
                  </p>
                </article>

                <article className={`${styles.processStep} process-step-item`}>
                  <span className={styles.processNumber}>03</span>
                  <div className={styles.processLine} />
                  <span className={styles.processLabel}>GESTIÓN JURÍDICA</span>
                  <h3>Acuerdo o demanda</h3>
                  <p>
                    Procuramos alcanzar acuerdos de pago cuando existe
                    viabilidad. Si las circunstancias lo requieren, evaluamos
                    e iniciamos las acciones judiciales correspondientes.
                  </p>
                </article>

                <article className={`${styles.processStep} process-step-item`}>
                  <span className={styles.processNumber}>04</span>
                  <div className={styles.processLine} />
                  <span className={styles.processLabel}>SEGUIMIENTO</span>
                  <h3>Reportes y recaudo</h3>
                  <p>
                    Realizamos seguimiento a las gestiones, informamos los
                    avances al cliente y acompañamos el proceso hasta alcanzar
                    los resultados que permita cada caso.
                  </p>
                </article>
              </div>
            </Stagger>
          </div>
        </section>

        {/* HONORARIOS Y REQUISITOS */}
        <section className={`${styles.fees} section`}>
          <div className="container">
            <Reveal direction="up" distance={45} duration={0.9}>
              <div className={styles.feesHeader}>
                <span className="section-label">
                  Condiciones del servicio
                </span>

                <h2 className="section-title">
                  Un modelo de honorarios ligado a los resultados
                </h2>

                <p className="section-description">
                  En nuestros servicios de recuperación de cartera,
                  los honorarios se determinan según la etapa de gestión
                  y los valores efectivamente recuperados.
                </p>
              </div>
            </Reveal>

            <Stagger
              selector=".fee-card-item"
              direction="up"
              distance={45}
              duration={0.9}
              stagger={0.18}
              scale={0.96}
              className={styles.feesStagger}
            >
              <div className={styles.feesGrid}>
                <article className={`${styles.feeCard} fee-card-item`}>
                  <span className={styles.feeStage}>
                    GESTIÓN PREJURÍDICA
                  </span>

                  <div className={styles.feePercentage}>
                    15<span>%</span>
                  </div>

                  <h3>Recuperación prejurídica</h3>

                  <p>
                    Honorarios equivalentes al 15% de los valores
                    efectivamente recuperados mediante la gestión
                    prejurídica.
                  </p>
                </article>

                <article
                  className={`${styles.feeCard} ${styles.feeCardFeatured} fee-card-item`}
                >
                  <span className={styles.feeStage}>
                    GESTIÓN JUDICIAL
                  </span>

                  <div className={styles.feePercentage}>
                    20<span>%</span>
                  </div>

                  <h3>Recuperación jurídica</h3>

                  <p>
                    Honorarios equivalentes al 20% de los valores
                    efectivamente recuperados mediante la gestión
                    judicial.
                  </p>
                </article>
              </div>
            </Stagger>

            <Reveal direction="up" distance={35} duration={0.8}>
              <div className={styles.feesNote}>
                <div className={styles.feesNoteIcon}>
                  <ShieldCheck size={25} strokeWidth={1.6} />
                </div>

                <div>
                  <h3>Transparencia en las condiciones económicas</h3>

                  <p>
                    Los honorarios se causan únicamente sobre los valores
                    efectivamente recaudados. Las costas, gastos y tarifas
                    judiciales no están incluidos en estos porcentajes y
                    se informarán según las condiciones de cada proceso.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className={styles.requirements}>
              <Reveal
                direction="left"
                distance={50}
                duration={0.9}
                className={styles.requirementsIntro}
              >
                <span className="section-label">
                  Documentación inicial
                </span>

                <h3>¿Qué necesitamos para comenzar?</h3>

                <p>
                  Para realizar el diagnóstico de la cartera y evaluar
                  las alternativas de recuperación, solicitamos la
                  siguiente información:
                </p>
              </Reveal>

              <Stagger
                selector=".requirement-item"
                direction="right"
                distance={40}
                duration={0.75}
                stagger={0.12}
                scale={0.98}
                className={styles.requirementsStagger}
              >
                <div className={styles.requirementsList}>
                  <article className={`${styles.requirementItem} requirement-item`}>
                    <span>01</span>
                    <div>
                      <h4>Relación de deudores</h4>
                      <p>
                        Archivo Excel con los datos de los deudores,
                        identificación, valores adeudados y demás
                        información disponible.
                      </p>
                    </div>
                  </article>

                  <article className={`${styles.requirementItem} requirement-item`}>
                    <span>02</span>
                    <div>
                      <h4>Soportes de las obligaciones</h4>
                      <p>
                        Facturas, pagarés, letras de cambio, contratos
                        y demás documentos que acrediten las obligaciones.
                      </p>
                    </div>
                  </article>

                  <article className={`${styles.requirementItem} requirement-item`}>
                    <span>03</span>
                    <div>
                      <h4>
                        Certificado de existencia y representación legal
                      </h4>
                      <p>
                        Documento de la empresa acreedora que permita
                        verificar su existencia y representación.
                      </p>
                    </div>
                  </article>

                  <article className={`${styles.requirementItem} requirement-item`}>
                    <span>04</span>
                    <div>
                      <h4>Documentos de vinculación</h4>
                      <p>
                        Poder debidamente otorgado y contrato de prestación
                        de servicios, según corresponda.
                      </p>
                    </div>
                  </article>
                </div>
              </Stagger>
            </div>

            <Reveal direction="up" distance={35} duration={0.8}>
              <div className={styles.feesAction}>
                <p>
                  ¿Tiene una cartera pendiente de recuperación?
                  Podemos comenzar con un diagnóstico inicial
                </p>

                <Link href="/contacto" className="btn btn-primary">
                  Solicitar diagnóstico <ArrowUpRight size={17} />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className={styles.finalCta}>
          <div className={styles.finalCtaPattern} />

          <div className={`container ${styles.finalCtaContent}`}>
            <Reveal direction="up" distance={30} duration={0.8}>
              <span className={styles.finalCtaLabel}>
                BERIT LEGAL S.A.S. · FIRMA DE ABOGADOS
              </span>
            </Reveal>

            <Reveal direction="up" distance={45} duration={1} delay={0.1}>
              <h2>
                Estamos preparados para acompañar sus decisiones jurídicas
              </h2>
            </Reveal>

            <Reveal direction="up" distance={35} duration={0.9} delay={0.2}>
              <p>
                Ya sea que necesite recuperar una cartera pendiente,
                resolver una situación legal o recibir asesoría especializada,
                ponemos nuestro conocimiento jurídico a su servicio.
              </p>
            </Reveal>

            <Reveal direction="up" distance={30} duration={0.8} delay={0.3}>
              <div className={styles.finalCtaActions}>
                <Link href="/contacto" className="btn btn-primary">
                  Contacte con nuestra firma <ArrowUpRight size={17} />
                </Link>

                <Link
                  href="/servicios"
                  className={styles.finalCtaSecondary}
                >
                  Consulte nuestros servicios <ArrowRight size={17} />
                </Link>
              </div>
            </Reveal>

            <Reveal direction="up" distance={20} duration={0.8} delay={0.4}>
              <div className={styles.finalCtaFooter}>
                <span>ATENCIÓN JURÍDICA PROFESIONAL</span>
                <span>COBERTURA NACIONAL · COLOMBIA</span>
              </div>
            </Reveal>
          </div>
        </section>
      </>
    );
  }