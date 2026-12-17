
import Link from "next/link";
import {
  Mail,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa6";

import { contactInfo } from "../data/contact";
import styles from "./contacto.module.css";

export const metadata = {
  title: "Contacto | BERIT LEGAL",
  description:
    "Comuníquese con BERIT LEGAL. Atención en servicios de recuperación de cartera, cobro jurídico y gestión empresarial en Colombia.",
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: "Contacto | BERIT LEGAL",
    description:
      "Estamos disponibles para atender sus consultas y orientarle sobre nuestros servicios jurídicos.",
    url: "/contacto",
    type: "website",
  },
};

export default function ContactPage() {
  const emailLink = contactInfo.email.address
    ? `mailto:${contactInfo.email.address}`
    : null;

  const whatsappLink = contactInfo.whatsapp.number
    ? `https://wa.me/${contactInfo.whatsapp.number}?text=${encodeURIComponent(
        contactInfo.whatsapp.message
      )}`
    : null;

  const channels = [
    {
      id: "email",
      title: "Correo electrónico",
      description: contactInfo.email.description,
      value: contactInfo.email.address || "Próximamente",
      href: emailLink,
      icon: Mail,
      action: "Escríbanos",
    },
    {
      id: "whatsapp",
      title: "WhatsApp",
      description: contactInfo.whatsapp.description,
      value: contactInfo.whatsapp.number
        ? "Atención directa"
        : "Próximamente",
      href: whatsappLink,
      icon: MessageCircle,
      action: "Comuníquese con nosotros",
    },
  ];

  const socialNetworks = [
  {
    id: "instagram",
    name: "Instagram",
    href: contactInfo.social.instagram,
    icon: FaInstagram,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: contactInfo.social.linkedin,
    icon: FaLinkedinIn,
  },
  {
    id: "facebook",
    name: "Facebook",
    href: contactInfo.social.facebook,
    icon: FaFacebookF,
  },
];

  return (
    <main className={styles.contactPage}>
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            ESTAMOS PARA ORIENTARLE
          </span>

          <h1>
            Hablemos de <span>su caso</span>
          </h1>

          <p>
            En BERIT LEGAL estamos disponibles para escuchar
            sus necesidades y orientarle sobre las alternativas
            jurídicas para la recuperación de cartera y la
            gestión empresarial.
          </p>

          <div className={styles.heroActions}>
            <Link href="/servicios" className={styles.primaryButton}>
              Conozca nuestros servicios
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className={styles.heroDecoration}></div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>CANALES DE ATENCIÓN</span>

          <h2>
            Estamos a su <span>disposición</span>
          </h2>

          <p>
            Elija el canal de comunicación que mejor se adapte
            a sus necesidades.
          </p>
        </div>

        <div className={styles.channelsGrid}>
          {channels.map((channel) => {
            const Icon = channel.icon;

            return (
              <article
                className={styles.channelCard}
                key={channel.id}
              >
                <div className={styles.iconWrapper}>
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <h3>{channel.title}</h3>

                <p>{channel.description}</p>

                <span className={styles.channelValue}>
                  {channel.value}
                </span>

                {channel.href ? (
                  <a
                    href={channel.href}
                    className={styles.channelLink}
                    target={
                      channel.id === "whatsapp" ? "_blank" : undefined
                    }
                    rel={
                      channel.id === "whatsapp"
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {channel.action}
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <span className={styles.pendingLink}>
                    Disponible próximamente
                  </span>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.locationSection}>
        <div className={styles.locationContent}>
          <div className={styles.locationIcon}>
            <MapPin size={25} />
          </div>

          <div>
            <span className={styles.eyebrow}>
              NUESTRA COBERTURA
            </span>

            <h2>
              Cerca de sus necesidades,
              <span> en todo Colombia</span>
            </h2>

            <p>
              Nuestra operación tiene como punto de referencia
              {` ${contactInfo.location.city}, `}
              y ofrecemos atención a nivel nacional.
            </p>
          </div>
        </div>

        <div className={styles.locationBadge}>
          <span></span>
          {contactInfo.location.coverage}
        </div>
      </section>

      <section className={styles.socialSection}>
        <div>
          <span className={styles.eyebrow}>
            CONECTE CON BERIT LEGAL
          </span>

          <h2>
            También estamos en <span>redes</span>
          </h2>

          <p>
            Conozca nuestras publicaciones, novedades y
            contenido relacionado con la gestión jurídica
            y empresarial.
          </p>
        </div>

        <div className={styles.socialLinks}>
          {socialNetworks.map((network) => {
            const Icon = network.icon;

            return network.href ? (
              <a
                key={network.id}
                href={network.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consulte el perfil de ${network.name} de BERIT LEGAL`}
                className={styles.socialButton}
              >
                <Icon size={21} />
                <span>{network.name}</span>
                <ArrowUpRight size={15} />
              </a>
            ) : (
              <div
                key={network.id}
                className={`${styles.socialButton} ${styles.socialDisabled}`}
                aria-label={`${network.name}: próximamente`}
              >
                <Icon size={21} />
                <span>{network.name}</span>
                <span className={styles.comingSoon}>
                  Próximamente
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section className={styles.privacyNote}>
        <ShieldCheck size={22} />

        <p>
          Para proteger su información, recomendamos no enviar
          documentos confidenciales ni datos personales sensibles
          a través de redes sociales. Solicite a nuestro equipo
          un canal adecuado para compartir documentación.
        </p>
      </section>
    </main>
  );
}
