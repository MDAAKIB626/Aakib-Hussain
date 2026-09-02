import styles from './about.module.css'
import Image from 'next/image'



const academics = [
  {
    sem: 'Semester 1',
    percent: '75%',
    subjects: [' Maths-1', 'Basic Science & Chemistry', 'Communication Skills ']
  },
  {
    sem: 'Semester 2',
    percent: '79.78%',
    subjects: ['C Programming', 'Applied Maths', 'Basic Electrical And Electronic Engineering']
  },
  {
    sem: 'Semester 3',
    percent: '70.79%',
    subjects: ['Data Structure Using C', 'DBMS', 'C++','Digital Techniques']
  },
  {
    sem: 'Semester 4',
    percent: '73.56%',
    subjects: ['Java', 'EES', 'Microprocessor Programming','DCN']
  },
  {
    sem: 'Semester 5',
    percent: '82.88%',
    subjects: ['Operating System', 'Cloud Computing', 'Software Enginnering']
  },{
    sem: 'Semester 6',
    percent: '77.77%',
    subjects: ['Management', 'Software Testing', 'ETI','Digital Forensic ']
  }
]

const skills = [
  { cat: 'Frontend', items: ['HTML5','CSS3','Javascript(ES6)','Bootstrap','React', 'Next.js', 'TypeScript' ] },
  { cat: 'Backend', items: ['Node.js', 'Express',] },
  { cat: 'Database', items: ['MongoDB','Mongodb Atlas', ] },
  { cat: 'Tools', items: ['Git', 'Githup','Postman', 'Render', 'Vercel','Hostinger','GODaddy'] },
]

const experience = [
  { 
    year: '2024 — 2025', 
    role: 'Full-Stack Using React.js Intern', 
    company: 'Sumago Infotech pvt.Ltd', 
    desc: 'Worked for 3 months building UI components and learning real-world development.' 
  },

  { 
    year: '2025 ', 
    role: 'Freelance Developer',  
    company: 'Self-Employed',
    desc: 'Building web apps for clients across various industries.' 
  },

  { 
    year: '2025 — 2026', 
    role: 'MERN Stack Developer', 
    company: 'Data Lakshya', 
     desc: 'Worked for 6 months building UI components and learning real-world development.' 
  },

  { 
    year: '2025 — 2026', 
    role: 'Next.js Developer',  
    company: 'Freelance / Projects',
    desc: 'Built client websites and improved performance.' 
  },
]

export default function About() {
  return (
    <div className={styles.page}>

      {/* ── Header ── */}
      <div className={styles.header}>
        <span className={styles.label}>— About Me</span>
        <h1 className={styles.title}>
          The Story <em>Behind</em><br />The Code
        </h1>
        <p className={styles.subtitle}>
          Developer · Designer · Problem Solver
        </p>
      </div>
      <br></br>
      {/* Academic */}
<div className={styles.section}>
  <h2 className={styles.sectionTitle}>
    <span className={styles.sectionLine} />
    Academic
  </h2>
  <h1>Pursing B.Tech From Guru Kashi University  & Diploma Gradute From Msbte</h1>

  <div className={styles.skillsGrid}>
    {academics.map((edu, i) => (
      <div key={i} className={styles.skillGroup}>
        
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <span className={styles.skillCat}>{edu.sem}</span>
          <span className={styles.percentBadge}>{edu.percent}</span>
        </div>

        <div className={styles.skillTags}>
          {edu.subjects.map((sub) => (
            <span key={sub} className={styles.tag}>{sub}</span>
          ))}
        </div>

      </div>
    ))}
  </div>
</div>
<br></br>
<br></br>

<div className={styles.divider} />

      {/* ── Main Grid ── */}
      <div className={styles.grid}>

        {/* Left: Bio */}
        <div className={styles.left}>
           <div className={styles.photoBox}>
       <Image
    src="/Aaakibimg1.png"
    alt="Aakib"
    fill
    className={styles.profileImg}
  />
  <div className={styles.photoBadge}>📍 Nashik, MH</div>
  <div className={styles.photoAccent} />
</div>

          <div className={styles.bioCard}>
            <p className={styles.bioText}>
              Hey! I&apos;m <strong>Aakib</strong>, a passionate full-stack
              developer from  Maharashtra.
            </p>
            <p className={styles.bioText}>
              I love turning complex problems into elegant, simple solutions
              through clean code and thoughtful design.
            </p>
            <p className={styles.bioText}>
              Always learning, always building. 
            </p>
          </div>

          {/* Stats row */}
          <div className={styles.statsRow}>
            {[
              { num: '8+', label: 'Projects' },
              { num: '1.5+',  label: 'Years' },
              { num: '5+', label: 'Clients' },
            ].map((s) => (
              <div key={s.label} className={styles.statBox}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
             <a href="/projects" className={styles.btn}>
  View My Projects →
</a>
        </div>
  

        {/* Right: Skills + Experience */}
        <div className={styles.right}>

          {/* Skills */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionLine} />
              Skills & Tech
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
          </div>

          <div className={styles.divider} />

          {/* Experience */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionLine} />
              Experience
            </h2>

            <div className={styles.timeline}>
              {experience.map((exp, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <span className={styles.timelineYear}>{exp.year}</span>
                  <div className={styles.timelineBody}>
                    <h3 className={styles.expRole}>{exp.role}</h3>
                    <span className={styles.expCompany}>{exp.company}</span>
                    <p className={styles.expDesc}>{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}