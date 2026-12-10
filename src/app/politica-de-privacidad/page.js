
import styles from "./legal.module.css";
import { contactInfo } from "../data/contact";

export const metadata = {
  title: "Política de Tratamiento de Datos Personales | BERIT LEGAL",
  description:
    "Conozca cómo BERIT LEGAL trata y protege los datos personales de quienes visitan su sitio web o se comunican con la firma.",
  alternates: {
    canonical: "/politica-de-privacidad",
  },
};

export default function PoliticaPrivacidadPage() {
  const email = contactInfo.email.address;

  return (
    <main className={styles.legalPage}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>INFORMACIÓN LEGAL</span>
          <h1>Política de Tratamiento de Datos Personales</h1>
          <p>
            En BERIT LEGAL reconocemos la importancia de proteger la
            información personal y tratarla de manera responsable.
          </p>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <article className={styles.document}>
            <p className={styles.updated}>
              Última actualización: diciembre de 2026
            </p>

            <h2>1. Identificación del responsable</h2>
            <p>
              BERIT LEGAL, con domicilio en Bogotá D. C., Colombia, será
              identificado como responsable del tratamiento de los datos
              personales recopilados a través de este sitio web y de sus
              canales de comunicación, según corresponda.
            </p>
            <p>
              Los datos de identificación legal de la entidad, incluido su
              nombre o razón social y NIT, deberán incorporarse una vez sean
              confirmados por la firma.
            </p>

            <h2>2. Información que podemos recopilar</h2>
            <p>
              Dependiendo de la interacción con nuestros canales de
              comunicación, podremos tratar información como:
            </p>
            <ul>
              <li>Nombre y apellidos.</li>
              <li>Dirección de correo electrónico.</li>
              <li>Número de teléfono o WhatsApp.</li>
              <li>Información relacionada con consultas sobre nuestros servicios.</li>
              <li>Información que la persona decida suministrar voluntariamente.</li>
            </ul>
            <p>
              No solicitamos que se envíen documentos confidenciales,
              financieros o judiciales mediante canales públicos o no
              autorizados.
            </p>

            <h2>3. Finalidades del tratamiento</h2>
            <p>La información podrá ser utilizada para:</p>
            <ul>
              <li>Atender consultas y solicitudes de información.</li>
              <li>Establecer contacto con personas interesadas en nuestros servicios.</li>
              <li>Gestionar comunicaciones relacionadas con los servicios jurídicos.</li>
              <li>Dar respuesta a solicitudes, peticiones o reclamaciones.</li>
              <li>Mejorar el funcionamiento y contenido del sitio web.</li>
              <li>Cumplir obligaciones legales aplicables.</li>
            </ul>

            <h2>4. Autorización del titular</h2>
            <p>
              Cuando la normativa aplicable lo requiera, BERIT LEGAL solicitará
              la autorización previa, expresa e informada del titular para el
              tratamiento de sus datos personales, salvo las excepciones
              previstas en la ley.
            </p>

            <h2>5. Derechos de los titulares</h2>
            <p>
              De acuerdo con la legislación colombiana, los titulares podrán
              ejercer, entre otros, los siguientes derechos:
            </p>
            <ul>
              <li>Conocer, actualizar y rectificar sus datos personales.</li>
              <li>Solicitar prueba de la autorización otorgada, cuando aplique.</li>
              <li>Conocer el uso que se ha dado a sus datos.</li>
              <li>Presentar consultas y reclamos relacionados con su información.</li>
              <li>Solicitar la revocatoria de la autorización o supresión de los datos cuando sea procedente.</li>
              <li>Acceder gratuitamente a sus datos personales.</li>
            </ul>

            <h2>6. Seguridad de la información</h2>
            <p>
              BERIT LEGAL adoptará las medidas técnicas, humanas y
              administrativas que correspondan para proteger la información
              personal frente a pérdida, uso indebido, acceso no autorizado,
              alteración o divulgación.
            </p>

            <h2>7. Conservación de la información</h2>
            <p>
              Los datos personales serán conservados durante el tiempo que
              resulte necesario para cumplir las finalidades informadas y las
              obligaciones legales o contractuales aplicables.
            </p>

            <h2>8. Cookies y tecnologías similares</h2>
            <p>
              Este sitio web podrá utilizar cookies o tecnologías similares
              para facilitar su funcionamiento, comprender la interacción de
              los visitantes y mejorar la experiencia de navegación. La
              utilización de herramientas de analítica deberá informarse de
              acuerdo con las tecnologías efectivamente implementadas.
            </p>

            <h2>9. Canales de atención</h2>
            <p>
              Para presentar consultas o solicitudes relacionadas con el
              tratamiento de datos personales, el titular podrá comunicarse
              mediante los canales oficiales de BERIT LEGAL:
            </p>
            <p>
              Correo electrónico:{" "}
              {email ? (
                <a href={`mailto:${email}`}>{email}</a>
              ) : (
                "Pendiente de configuración."
              )}
            </p>

            <h2>10. Vigencia y modificaciones</h2>
            <p>
              Esta política podrá ser actualizada cuando existan cambios en
              las prácticas de tratamiento de datos, en los servicios o en la
              normativa aplicable. La versión vigente estará disponible en
              este sitio web.
            </p>

            <div className={styles.notice}>
              <strong>Importante:</strong> Este documento es una versión
              preliminar y deberá ser revisado y aprobado por BERIT LEGAL antes
              de su publicación. La firma deberá completar sus datos de
              identificación, procedimientos de atención y demás información
              aplicable a sus operaciones reales.
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
