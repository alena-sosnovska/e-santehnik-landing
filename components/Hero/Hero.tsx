import Image from "next/image";
import styles from "./Hero.module.css";

const navigation = [
  { label: <>НАШІ<br />ПОСЛУГИ</>, href: "#services" },
  { label: "ФОТО", href: "#gallery" },
  { label: <>ПИТАННЯ —<br />ВІДПОВІДІ</>, href: "#faq" },
  { label: "ВІДГУКИ", href: "#reviews" },
];

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.content}>
        <div className={styles.decorations} aria-hidden="true">
          <Image
            className={`${styles.shape} ${styles.ring}`}
            src="/images/shapes/ring.svg"
            alt="ring"
            width={190}
            height={219}
          />
          <Image
            className={`${styles.shape} ${styles.disk}`}
            src="/images/shapes/disk.svg"
            alt="disk"
            width={270}
            height={189}
          />
          <Image
            className={`${styles.shape} ${styles.cylinder}`}
            src="/images/shapes/cylinder.svg"
            alt="cylinder"
            width={225}
            height={225}
          />
        </div>

        <div className={styles.visual}>
          <Image
            className={styles.image}
            src="/images/img-1.jpg"
            alt="Мастер-сантехник с инструментом"
            width={560}
            height={500}
            priority
          />
          <button className={styles.button} >
            ЗАЛИШИТИ ЗАЯВКУ
          </button>
        </div>

        <h1 className={styles.title} id="hero-title">
          ПОСЛУГИ
          <span>САНТЕХНІКА</span>
          <span>м. КРИВИЙ РІГ</span>
        </h1>

        <nav className={styles.navigation} aria-label="Основна навігація">
          {navigation.map(({ label, href }) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}