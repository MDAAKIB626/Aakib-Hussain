'use client'
import { useState } from 'react'
import Image from 'next/image'
import styles from './projects.module.css'

/* ================= TYPES ================= */
interface Project {
  title: string
  desc: string
  tech: string[]
  images: string[]
  
}

/* ================= DATA ================= */
const projects: Project[] = [
 
  {
    title: 'Fruits Import Export',
    desc: 'Fruits Import Export system.',
   
    tech: ['MERN STACK'],
    images: [
      '/projectimg/Fruits/img7.png',
      '/projectimg/Fruits/img1.png',
      '/projectimg/Fruits/img3.png',
      '/projectimg/Fruits/img2.png',
      '/projectimg/Fruits/img4.png',
      '/projectimg/Fruits/img5.png',
      '/projectimg/Fruits/img6.png',
        '/projectimg/Fruits/img8.png',
          '/projectimg/Fruits/img9.png',
   
    ],
   

  },
   {
    title: 'Data-Lakshya',
    desc: 'Full-stack app with dashboard.',
    tech: ['MERN STACK'],
    images: [
      '/projectimg/datalakshya/img1.png',
      '/projectimg/datalakshya/img2.png',
      '/projectimg/datalakshya/img3.png',
      '/projectimg/datalakshya/img4.png',
      '/projectimg/datalakshya/img5.png',
    ],
  },
  
  {
    title: 'QR Ordering System',
    desc: 'Hotel QR ordering system.',
    tech: ['MERN STACK'],
    images: [
      '/projectimg/QR/img1.png',
      '/projectimg/QR/img2.png',
      '/projectimg/QR/img3.png',
      '/projectimg/QR/img4.png',
      '/projectimg/QR/img5.png',
      '/projectimg/QR/img6.png',
      '/projectimg/QR/img7.png',
      '/projectimg/QR/img8.png',
      '/projectimg/QR/img9.png',
    ],
  },

{
    title: ' College Inspection',
    desc: 'Inspection.',
    tech: ['MERN STACK'],
    images: [
      '/projectimg/collegeimg/img1.png',
        '/projectimg/collegeimg/img2.png',
      '/projectimg/collegeimg/img3.png',
        '/projectimg/collegeimg/img4.png',
    '/projectimg/collegeimg/img5.png',
        '/projectimg/collegeimg/img6.png',
        '/projectimg/collegeimg/img7.png',
        '/projectimg/collegeimg/img8.png',
    ],
  },
 
  {
    title: 'Fruits-Import-Export Host',
    desc: 'Fruits.',
    tech: ['MERN STACK'],
    images: [
      '/projectimg/fruitshostimg/img1.png',
        '/projectimg/fruitshostimg/img2.png',
      '/projectimg/fruitshostimg/img3.png',
        '/projectimg/fruitshostimg/img4.png',
        '/projectimg/fruitshostimg/img5.png',
        '/projectimg/fruitshostimg/img6.png',
       
    ],
  },
   {
    title: 'Data-Lakshya Host',
    desc: 'Data-Lakshya.',
    tech: ['MERN STACK'],
    images: [
      '/projectimg/datalakshyhostimg/img1.png',
        '/projectimg/datalakshyhostimg/img2.png',
      '/projectimg/datalakshyhostimg/img3.png',
        '/projectimg/datalakshyhostimg/img4.png',
        '/projectimg/datalakshyhostimg/img5.png',
        '/projectimg/datalakshyhostimg/img6.png',
       
    ],
  },
]

/* ================= PAGE ================= */
export default function Projects() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>
        My <span>Projects</span>
      </h1>

      <div className={styles.grid}>
        {projects.map((p, i) => (
          <ProjectCard key={i} project={p} />
        ))}
      </div>
    </div>
  )
}

/* ================= CARD ================= */
function ProjectCard({ project }: { project: Project }) {
  const [index, setIndex] = useState(0)

  return (
    <div className={styles.card}>

      {/* MAIN IMAGE */}
      <div className={styles.imgBox}>
        <Image
          src={project.images[index]}
          alt={project.title}
          fill
          className={styles.img}
        />

        <button
          className={styles.nextBtn}
          onClick={() => setIndex((prev) => (prev + 1) % project.images.length)}
        >
          ➡
        </button>
      </div>

      {/* THUMBNAILS */}
      <div className={styles.thumbRow}>
        {project.images.map((img, i) => (
          <div
            key={i}
            className={`${styles.thumb} ${i === index ? styles.active : ''}`}
            onClick={() => setIndex(i)}
          >
            <Image src={img} alt="thumbnail" fill className={styles.img} />
          </div>
        ))}
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        <h2>{project.title}</h2>
        <p>{project.desc}</p>

        <div className={styles.tech}>
          {project.tech.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

    </div>
  )
}