import Link from 'next/link'
import styles from './home.module.css'

const stats = [
  { value: '8+', label: 'Projects Delivered' },
  { value: '3+', label: 'Freelance Clients' },
  { value: '2', label: 'Platforms: Web & Mobile' },
]



const services = [
  { title: 'Frontend Development', desc: 'Responsive, fast and polished interfaces built with React and Next.js.' },
  { title: 'Backend & APIs', desc: 'Secure and scalable REST APIs with Node.js and Express.js.' },
  { title: 'Database Design', desc: 'MongoDB and MongoDB Atlas setup, schema design and query optimization.' },
  { title: 'Mobile Apps', desc: 'Cross-platform Android and iOS applications built with React Native.' },
  { title: 'Deployment & Hosting', desc: 'Production deployment on Hostinger, GoDaddy and cloud platforms.' },
]

const skillGroups = [
  { title: 'Frontend', items: ['React.js', 'Next.js', 'React Native (CLI & Expo)', 'JavaScript', 'HTML & CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication'] },
  { title: 'Database & Deployment', items: ['MongoDB', 'MongoDB Atlas', 'Hostinger', 'GoDaddy'] },
]

const projects = [
  {
    title: 'Sustainzy',
    type: 'Academic Publishing',
    desc: 'Full-stack journal publishing platform for submitting and managing research papers.',
    tags: ['React', 'Node.js', 'MongoDB'],
    status: 'Completed',
    initial: 'S',
  },
  {
    title: 'QR Foodiehut',
    type: 'Restaurant Ordering',
    desc: 'QR-based restaurant ordering system, currently being migrated from web to React Native.',
    tags: ['React', 'React Native', 'QR Ordering'],
    status: 'In Progress',
    initial: 'Q',
  },
]

const whyMe = [
  { title: 'Fast Delivery', desc: 'Clear timelines and regular updates so your project launches on schedule.' },
  { title: 'Clean Code', desc: 'Readable, reusable and well-structured code that is easy to extend.' },
  { title: 'Direct Communication', desc: 'You work directly with the developer, with no middlemen.' },
  { title: 'Post-Launch Support', desc: 'Bug fixes and small updates after launch, as per your package.' },
]

const steps = [
  { num: '01', title: 'Discover', desc: 'Understanding your goals, users and requirements.' },
  { num: '02', title: 'Design', desc: 'Planning the architecture, UI and database structure.' },
  { num: '03', title: 'Develop', desc: 'Writing clean, tested and scalable code.' },
  { num: '04', title: 'Deploy', desc: 'Launch, monitoring and continuous improvement.' },
]

const pricing = [
  {
    name: 'Starter',
    price: '₹4,999',
    desc: 'Landing page or portfolio website',
    features: ['Responsive design', 'Up to 3 sections', 'Contact form', 'Basic SEO setup'],
    popular: false,
  },
  {
    name: 'Business',
    price: '₹12,999',
    desc: 'Full website or web app for growing businesses',
    features: ['Multiple pages', 'Admin dashboard', 'Database & REST APIs', 'Deployment assistance', '1 month support'],
    popular: true,
  },
  {
    name: 'Custom',
    price: 'Custom Quote',
    desc: 'Mobile apps or complex products',
    features: ['React Native app (Android & iOS)', 'Custom features', 'Cloud setup & deployment', 'Priority support'],
    popular: false,
  },
]

const faqs = [
  {
    q: 'How long does a project take?',
    a: 'A simple website typically takes 1 to 2 weeks. A full web app usually takes 4 to 8 weeks. You receive an exact timeline after reviewing the scope.',
  },
  {
    q: 'What is the payment structure?',
    a: 'Typically 50% advance and 50% on delivery. All payment terms are confirmed in writing before the project begins.',
  },
  {
    q: 'How many revisions are included?',
    a: 'Reasonable revisions for design and content are included. Changes to the original scope are discussed and priced separately.',
  },
  {
    q: 'Is post-launch support available?',
    a: 'Yes. Bug fixes and small updates are covered based on your selected package.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'Mainly React, Next.js, React Native, Node.js, Express.js and MongoDB. I choose the stack based on what your project actually needs.',
  },
]

export default function Home() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.heroWrapper}>
        <div className={styles.content}>
          <p className={styles.badge}>
            <span className={styles.dot}></span>
            Available for freelance projects
          </p>

          <h1 className={styles.title}>
            <span className={styles.subtitle}>Hello, I&apos;m</span>
            <span className={styles.name}>
              Aakib <span className={styles.highlight}>Hussain</span>
            </span>
            <span className={styles.role}>Full-Stack Developer · MERN · Next.js · React Native</span>
          </h1>

          <p className={styles.desc}>
            I design and build fast, scalable web and mobile applications, from polished user
            interfaces to secure APIs and databases. My focus is on performance, clean code and
            experiences users enjoy.
          </p>

         

          <div className={styles.btnRow}>
            <Link href="/projects" className={styles.btnPrimary}>View My Work</Link>
            <Link href="/contact" className={styles.btnOutline}>Get In Touch</Link>
          </div>
        </div>

        <div className={styles.imageBox}>
          <div className={styles.imageFrame}>
            <img
              src="/Aakibhomeimg.png"
              alt="Aakib Hussain, Full-Stack Developer"
              className={styles.profileImg}
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className={styles.statsRow}>
        {stats.map((s) => (
          <div key={s.label} className={styles.statCard}>
            <h3 className={styles.statNum}>{s.value}</h3>
            <p className={styles.statLabel}>{s.label}</p>
          </div>
        ))}
      </section>

      {/* SERVICES */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Services</span>
          <h2 className={styles.sectionTitle}>What I Do</h2>
          <p className={styles.sectionSub}>End-to-end development services for startups and businesses</p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((s) => (
            <div key={s.title} className={styles.serviceCard}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className={styles.sectionAlt}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Skills</span>
          <h2 className={styles.sectionTitle}>Technologies I Work With</h2>
          <p className={styles.sectionSub}>Tools I use to build production-ready products</p>
        </div>

        <div className={styles.skillsGrid}>
          {skillGroups.map((group) => (
            <div key={group.title} className={styles.skillCard}>
              <h3 className={styles.skillTitle}>{group.title}</h3>
              <ul className={styles.skillList}>
                {group.items.map((item) => (
                  <li key={item} className={styles.skillItem}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>About</span>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <p className={styles.sectionSub}>Who I am and how I approach every project</p>
        </div>

        <p className={styles.aboutText}>
          I am a Full-Stack Developer from Maharashtra, India, specializing in building scalable
          web and mobile applications with React, Next.js, Node.js and MongoDB. I have delivered
          more than eight projects, including ordering systems, publishing platforms, safety
          applications and client-focused web solutions.
        </p>

        <div className={styles.centerBox}>
          <Link href="/about" className={styles.btnOutline}>Read More</Link>
        </div>
      </section>

      {/* PROJECTS */}
      <section className={styles.sectionAlt}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Portfolio</span>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <p className={styles.sectionSub}>Production and client work across web and mobile</p>
        </div>

        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <div key={project.title} className={styles.projectCard}>
              <div className={styles.projectThumb}>
                <span className={styles.projectInitial}>{project.initial}</span>
                <span
                  className={`${styles.statusBadge} ${
                    project.status === 'Completed' ? styles.statusDone : styles.statusProgress
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className={styles.projectBody}>
                <p className={styles.projectType}>{project.type}</p>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.desc}</p>
                <div className={styles.tagsWrap}>
                  {project.tags.map((t) => (
                    <span key={t} className={styles.projectTag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.centerBox}>
          <Link href="/projects" className={styles.btnPrimary}>View All Projects</Link>
        </div>
      </section>

      {/* WHY CHOOSE ME */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Why Me</span>
          <h2 className={styles.sectionTitle}>Why Work With Me</h2>
          <p className={styles.sectionSub}>Reliable development from idea to launch</p>
        </div>

        <div className={styles.whyGrid}>
          {whyMe.map((w) => (
            <div key={w.title} className={styles.whyCard}>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles.sectionAlt}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Process</span>
          <h2 className={styles.sectionTitle}>How I Work</h2>
          <p className={styles.sectionSub}>A simple, transparent process from idea to launch</p>
        </div>

        <div className={styles.processGrid}>
          {steps.map((step) => (
            <div key={step.num} className={styles.stepCard}>
              <span className={styles.stepNum}>{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.sectionTitle}>Pricing Packages</h2>
          <p className={styles.sectionSub}>Choose the package that fits your goals and budget</p>
        </div>

        <div className={styles.priceGrid}>
          {pricing.map((p) => (
            <div
              key={p.name}
              className={`${styles.priceCard} ${p.popular ? styles.priceCardPopular : ''}`}
            >
              {p.popular && <span className={styles.popularBadge}>Most Popular</span>}
              <h3 className={styles.priceName}>{p.name}</h3>
              <p className={styles.priceDesc}>{p.desc}</p>
              <p className={styles.priceAmount}>{p.price}</p>
              <ul className={styles.priceList}>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href="/contact" className={p.popular ? styles.btnPrimary : styles.btnOutline}>
                Choose {p.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.sectionAlt}>
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <p className={styles.sectionSub}>Answers to the questions clients ask most</p>
        </div>

        <div className={styles.faqGrid}>
          {faqs.map((f, i) => (
            <article key={f.q} className={styles.faqCard}>
              <span className={styles.faqNum}>Q{i + 1}</span>
              <h3 className={styles.faqQ}>{f.q}</h3>
              <p className={styles.faqA}>{f.a}</p>
            </article>
          ))}
        </div>
      </section>
      <br></br>

      {/* CTA */}
      <section className={styles.ctaBox}>
        <h2>Have a project in mind?</h2>
        <p>Share your idea with me and I will get back to you within 24 hours with next steps.</p>
        <div className={styles.btnRow}>
          <Link href="/contact" className={styles.btnPrimary}>Start a Project</Link>
        </div>
      </section>
    </main>
  )
}