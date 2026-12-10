
import styles from "../politica-de-privacidad/legal.module.css";

export const metadata = {
  title: "Aviso Legal | BERIT LEGAL",
  description:
    "Consulte las condiciones generales de uso, propiedad intelectual y alcance de la información publicada en el sitio web de BERIT LEGAL.",
  alternates: {
    canonical: "/aviso-legal",
  },
};

export default function AvisoLegalPage() {
  return (
    <main className={styles.legalPage}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>INFORMACIÓN LEGAL</span>

          <h1>Aviso Legal</h1>

          <p>
            Información sobre las condiciones generales de uso de este
            sitio web y el alcance de los contenidos publicados por
            BERIT LEGAL.
          </p>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <article className={styles.document}>
            <p className={styles.updated}>
              Última actualización: diciembre de 2026
            </p>

            <h2>1. Identificación del titular del sitio web</h2>

            <p>
              Este sitio web es administrado bajo la denominación comercial
              BERIT LEGAL, con domicilio de referencia en Bogotá D. C.,
              Colombia.
            </p>

            <p>
              La información de identificación jurídica del titular,
              incluyendo razón social o nombre completo, NIT y demás datos
              exigibles, deberá completarse y verificarse antes de la
              publicación definitiva de este aviso.
            </p>

            <h2>2. Objeto del sitio web</h2>

            <p>
              El sitio web tiene como finalidad presentar información
              institucional sobre BERIT LEGAL, dar a conocer sus servicios
              relacionados con la gestión y recuperación de cartera y
              facilitar el contacto con personas y organizaciones
              interesadas.
            </p>

            <h2>3. Condiciones de uso</h2>

            <p>
              El visitante se compromete a utilizar este sitio web de
              manera responsable, lícita y conforme a la legislación
              colombiana aplicable.
            </p>

            <p>
              No está permitido utilizar el sitio para realizar actividades
              que puedan afectar su funcionamiento, comprometer su
              seguridad, vulnerar derechos de terceros o acceder sin
              autorización a sus sistemas o contenidos.
            </p>

            <h2>4. Información y alcance de los contenidos</h2>

            <p>
              Los contenidos publicados tienen carácter informativo y
              general. Su finalidad es facilitar el conocimiento de los
              servicios y actividades de BERIT LEGAL.
            </p>

            <p>
              La información del sitio no constituye, por sí sola,
              asesoramiento jurídico personalizado ni reemplaza el análisis
              particular de una situación concreta.
            </p>

            <p>
              La aplicación de las normas y las alternativas jurídicas
              disponibles dependen de las circunstancias específicas de
              cada asunto.
            </p>

            <h2>5. Propiedad intelectual</h2>

            <p>
              Los textos, elementos gráficos, logotipos, diseños,
              fotografías y demás contenidos propios del sitio web se
              encuentran protegidos por las disposiciones aplicables en
              materia de propiedad intelectual, cuando corresponda.
            </p>

            <p>
              No se autoriza su reproducción, distribución, modificación
              o utilización con fines comerciales sin la autorización
              previa del titular de los derechos, salvo los usos permitidos
              por la ley.
            </p>

            <h2>6. Enlaces a sitios de terceros</h2>

            <p>
              Este sitio web puede incluir enlaces a plataformas o páginas
              externas para facilitar el acceso a otros recursos o canales
              de comunicación.
            </p>

            <p>
              BERIT LEGAL no controla necesariamente los contenidos,
              políticas o prácticas de dichos sitios externos. El acceso
              a ellos se realiza bajo responsabilidad del visitante y
              conforme a las condiciones de cada plataforma.
            </p>

            <h2>7. Disponibilidad y funcionamiento</h2>

            <p>
              BERIT LEGAL procurará mantener el sitio web disponible y
              actualizado. Sin embargo, no garantiza que el servicio esté
              libre de interrupciones, errores técnicos o situaciones
              ajenas a su control.
            </p>

            <h2>8. Protección de datos personales</h2>

            <p>
              El tratamiento de los datos personales suministrados por
              medio de los canales de comunicación de BERIT LEGAL se
              realizará conforme a la normativa colombiana aplicable y a
              la Política de Tratamiento de Datos Personales publicada
              en este sitio web.
            </p>

            <h2>9. Modificaciones</h2>

            <p>
              BERIT LEGAL podrá modificar, actualizar o complementar los
              contenidos del sitio web y este aviso legal cuando lo
              considere necesario.
            </p>

            <p>
              Las modificaciones estarán disponibles en esta misma página.
              Se recomienda a los visitantes consultar periódicamente
              su contenido.
            </p>

            <h2>10. Legislación aplicable</h2>

            <p>
              El presente aviso se interpreta conforme a las leyes de la
              República de Colombia, sin perjuicio de las disposiciones
              imperativas que resulten aplicables en cada caso.
            </p>

            <div className={styles.notice}>
              <strong>Importante:</strong> Este aviso legal es un documento
              preliminar. BERIT LEGAL deberá verificar los datos de
              identificación del titular, la titularidad de los contenidos
              y las condiciones reales de operación del sitio antes de
              aprobar su publicación.
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
