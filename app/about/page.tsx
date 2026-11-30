import Link from 'next/link'
import Image from 'next/image'
import styles from './about.module.css'

const skills = [
  { cat: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript (ES6)', 'Bootstrap', 'React', 'Next.js', 'TypeScript'] },
  { cat: 'Backend', items: ['Node.js', 'Express'] },
  { cat: 'Database', items: ['MongoDB', 'MongoDB Atlas'] },
  { cat: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Render', 'Vercel', 'Hostinger', 'GoDaddy'] },
]

const experience = [
  {
    year: '2024 — 2025',
    role: 'Full-Stack Developer (React.js) Intern',
    company: 'Sumago Infotech Pvt. Ltd.',
    desc: 'Worked for 3 months building UI components and learning real-world development.',
  },
  {
    year: '2025',
    role: 'Freelance Developer',
    company: 'Self-Employed',
    desc: 'Building web apps for clients across various industries.',
  },
  {
    year: '2025 — 2026',
    role: 'MERN Stack Developer',
    company: 'Data Lakshya',
    desc: 'Worked for 6 months building UI components and learning real-world development.',
  },
  {
    year: '2025 — 2026',
    role: 'Next.js Developer',
    company: 'Freelance / Projects',
    desc: 'Built client websites and improved performance.',
  },
]

const stats = [
  { num: '8+', label: 'Projects' },
  { num: '2+', label: 'Years' },
  { num: '5+', label: 'Clients' },
]

const startupValue = [
  {
    icon: '🚀',
    title: 'Fast MVP Delivery',
    desc: 'Get your product in front of users quickly, with a clean scope and regular updates.',
  },
  {
    icon: '📈',
    title: 'Scalable Architecture',
    desc: 'Frontend and backend built so the product can grow from first users to thousands.',
  },
  {
    icon: '🔁',
    title: 'Iterate With Feedback',
    desc: 'Short build cycles so you can test ideas, learn fast and change direction without rebuilding.',
  },
  {
    icon: '🛠️',
    title: 'Post-Launch Support',
    desc: 'Bug fixes, small features and deployment help after launch, based on your package.',
  },
]

export default function About() {
  return (
    <div className={styles.page}>
      <div className={styles.gridBg}></div>
      <div className={styles.glow}></div>

      {/* HEADER */}
      <header className={styles.header}>
        <span className={styles.eyebrow}>About Me</span>
        <h1 className={styles.title}>
          The Story <span className={styles.highlight}>Behind</span>
          <br />
          The Code
        </h1>
        <p className={styles.subtitle}>Developer · Designer · Problem Solver</p>
      </header>

      {/* MAIN GRID */}
      <div className={styles.grid}>
        {/* LEFT: Photo + Bio */}
        <aside className={styles.left}>
          <div className={styles.photoBox}>
            <Image
              src="/Aaakibimg1.png"
              alt="Aakib Hussain"
              fill
              sizes="(max-width: 460px) 80vw, 80vw"
              className={styles.profileImg}
            />
            <div className={styles.photoBadge}>📍 Panjab & Bihar, MH</div>
          </div>

          <div className={styles.bioCard}>
            <p className={styles.bioText}>
              Hey! I&apos;m <strong>Aakib</strong>, a full-stack developer from Maharashtra who builds
              web and mobile products for startups and businesses.
            </p>
            <p className={styles.bioText}>
              I turn ideas into working products through clean code, thoughtful design and a focus on
              speed and reliability.
            </p>
            <p className={styles.bioText}>Always learning, always shipping.</p>
          </div>

          <div className={styles.statsRow}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statBox}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>

          <Link href="/projects" className={styles.btn}>
            View My Projects →
          </Link>
        </aside>

        {/* RIGHT: Skills + Experience */}
        <div className={styles.right}>
          <section className={styles.card}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionLine} />
              Skills &amp; Tech
            </h2>

            <div className={styles.skillsGrid}>
              {skills.map((group) => (
                <div key={group.cat} className={styles.skillGroup}>
                  <span className={styles.skillCat}>{group.cat}</span>
                  <div className={styles.skillTags}>
                    {group.items.map((s) => (
                      <span key={s} className={styles.tag}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionLine} />
              Experience
            </h2>

            <div className={styles.timeline}>
              {experience.map((exp) => (
                <div key={exp.role} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <span className={styles.timelineYear}>{exp.year}</span>
                  <h3 className={styles.expRole}>{exp.role}</h3>
                  <span className={styles.expCompany}>{exp.company}</span>
                  <p className={styles.expDesc}>{exp.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* STARTUP VALUE (full width) */}
      <section className={styles.valueSection}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionLine} />
          What I Bring to Your Startup
        </h2>
        <p className={styles.lead}>
          Practical development focused on launching fast, growing steadily and keeping costs sensible.
        </p>

        <div className={styles.valueGrid}>
          {startupValue.map((v) => (
            <div key={v.title} className={styles.valueCard}>
              <span className={styles.valueIcon}>{v.icon}</span>
              <h3 className={styles.valueTitle}>{v.title}</h3>
              <p className={styles.valueDesc}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}