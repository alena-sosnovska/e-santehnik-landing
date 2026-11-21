import Link from "next/link";
import styles from "./Header.module.css";

const socialLinks = [
  {
    name: "Viber",
    href: "viber://chat?number=%2B380974614447",
    icon: "icon-viber",
  },
  {
    name: "Telegram",
    href: "https://t.me/",
    icon: "icon-telegram",
  },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <Link className={styles.logo} href="/" aria-label="Е-Сантехник — на главную">
          Е-САНТЕХНИК
        </Link>

        <div className={styles.contacts}>
          <a className={styles.phone} href="tel:+380974614447">
            +38 097 461 44 47
          </a>
          <div className={styles.socials}>
            {socialLinks.map(({ name, href, icon }) => (
              <a
                className={styles.socialLink}
                href={href}
                key={name}
                aria-label={name}
                target={name === "Telegram" ? "_blank" : undefined}
                rel={name === "Telegram" ? "noreferrer" : undefined}
              >
                <svg aria-hidden="true">
                  <use href={`/icon/symbol-defs.svg#${icon}`} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}