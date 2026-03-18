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
    ],
  },
   {
    title: 'Data-Lakshya',
    desc: 'Full-stack app with dashboard.',
    tech: ['MERN STACK'],
    images: [
      '/projectimg/data-lakshya/img1.png',
      '/projectimg/data-lakshya/img2.png',
      '/projectimg/data-lakshya/img3.png',
      '/projectimg/data-lakshya/img4.png',
      '/projectimg/data-lakshya/img5.png',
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
    title: 'E-Commerace',
    desc: 'E-Commerace.',
    tech: ['MERN STACK'],
    images: [
      '/projectimg/E-commerace/img1.png',
        '/projectimg/E-commerace/img2.png',
      '/projectimg/E-commerace/img3.png',
        '/projectimg/E-commerace/img4.png',
    '/projectimg/E-commerace/img5.png',
        '/projectimg/E-commerace/img6.png',
        '/projectimg/E-commerace/img7.png',
        '/projectimg/E-commerace/img8.png',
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