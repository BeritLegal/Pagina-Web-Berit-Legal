
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa6";

import { contactInfo } from "../../../app/data/contact";
import styles from "./Footer.module.css";

const COPYRIGHT_YEAR = 2026;

const services = [
  ["Cobro prejurídico", "/servicios/cobro-prejuridico"],
  ["Cobro jurídico", "/servicios/cobro-juridico"],
  ["Recuperación de cartera", "/servicios/recuperacion-cartera"],
  ["Negociación y acuerdos", "/servicios/negociacion-acuerdos"],
  ["Gestión empresarial", "/servicios/gestion-empresarial"],
];

export default function Footer() {
  const email = contactInfo.email.address;
  const whatsapp = contactInfo.whatsapp.number;

  const whatsappLink = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        contactInfo.whatsapp.message
      )}`
    : null;

  const socialNetworks = [
    {
      name: "Instagram",
      href: contactInfo.social.instagram,
    },
    {
      name: "LinkedIn",
      href: contactInfo.social.linkedin,
    },
    {
      name: "Facebook",
      href: contactInfo.social.facebook,
    },
  ].filter((network) => network.href);

  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        {/* Identidad de la firma */}
        <div className={styles.brand}>
          <Link href="/" aria-label="BERIT LEGAL - Inicio">
            <Image
              src="/images/LogoBeritLegal.png"
              alt="BERIT LEGAL"
              width={460}
              height={420}
              className={styles.logo}
            />
          </Link>

          <p>
            Soluciones profesionales para la recuperación y gestión
            de cartera. Acompañamos a las empresas en la protección
            y recuperación de sus recursos.
          </p>
        </div>

        {/* Navegación */}
        <div className={styles.column}>
          <h3>Navegación</h3>
          <Link href="/">Inicio</Link>
          <Link href="/nuestra-firma">Nuestra firma</Link>
          <Link href="/servicios">Servicios</Link>
          <Link href="/blog">Blog jurídico</Link>
          <Link href="/contacto">Contacto</Link>
        </div>

        {/* Servicios */}
        <div className={styles.column}>
          <h3>Nuestros servicios</h3>

          {services.map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </div>

        {/* Contacto */}
        <div className={styles.column}>
          <h3>Contacto</h3>

          <div className={styles.contactItem}>
            <MapPin size={17} />
            <span>
              {contactInfo.location.city},{" "}
              {contactInfo.location.country}
            </span>
          </div>

          <div className={styles.contactItem}>
            <Mail size={17} />

            {email ? (
              <a href={`mailto:${email}`} className={styles.contactValue}>
                {email}
              </a>
            ) : (
              <span>Correo corporativo próximamente</span>
            )}
          </div>

          <div className={styles.contactItem}>
            <Phone size={17} />

            {whatsappLink ? (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactValue}
              >
                Contactar por WhatsApp
              </a>
            ) : (
              <span>WhatsApp próximamente</span>
            )}
          </div>

          {socialNetworks.length > 0 && (
            <div className={styles.footerSocials}>
              {socialNetworks.map((network) => (
                <a
                  key={network.name}
                  href={network.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {network.name}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          )}

          <Link href="/contacto" className={styles.contactLink}>
            Hablemos de su empresa
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      
      {/* Pie legal */}
      <div className={styles.bottom}>
        <p>
          © {COPYRIGHT_YEAR} BERIT LEGAL.
          Todos los derechos reservados.
        </p>

        <div className={styles.legalLinks}>
          <Link href="/politica-de-privacidad">
            Política de privacidad
          </Link>

          <Link href="/aviso-legal">
            Aviso legal
          </Link>
        </div>

        <p>
          Firma de abogados en Colombia.
        </p>
      </div>

      {/* Acceso flotante de WhatsApp */}
      {whatsappLink && (
        <div className={styles.whatsappFloatWrapper}>
          <span className={styles.whatsappBubble} aria-hidden="true">
            Escríbenos
          </span>

          <a
            href={whatsappLink}
            className={styles.whatsappFloat}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar con BERIT LEGAL por WhatsApp"
            title="Escríbenos por WhatsApp"
          >
            <FaWhatsapp />
          </a>
    </div>
  )}

    </footer>
  );
}
