import Link from 'next/link'
import styles from './home.module.css'

export default function Home() {
  return (
    <main className={styles.page}>

      {/* Background */}
      <div className={styles.gridBg}></div>
      <div className={styles.glow}></div>

      <div className={styles.content}>

        {/* Badge */}
        <p className={styles.badge}>
          ⬡ Available for freelance work
        </p>

        {/* Title */}
        <h1 className={styles.title}>
          <span className={styles.subtitle}>Hello, I'm</span>

          <span className={styles.name}>
            Aakib <span className={styles.highlight}>Hussain</span>
          </span>

          <span className={styles.role}>
            Full-Stack <span>Developer</span>
          </span>
        </h1>

        {/* Description */}
        <p className={styles.desc}>
          I craft digital experiences that blend clean code with thoughtful design.
          Passionate about building fast, scalable, and beautiful applications.
        </p>

        {/* Tech */}
        <div className={styles.techRow}>
          {['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB','Express.js'].map((tech) => (
            <span key={tech} className={styles.tag}>{tech}</span>
          ))}
        </div>

        {/* Buttons */}
        <div className={styles.btnRow}>
          <Link href="/projects" className={styles.btnPrimary}>
            View My Work →
          </Link>

          <Link href="/contact" className={styles.btnOutline}>
            Get In Touch
          </Link>
        </div>

      </div>



    

    </main>
  )
}