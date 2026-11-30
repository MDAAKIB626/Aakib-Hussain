import styles from './contact.module.css'

const MY_EMAIL = 'mdaakibhussain401@gmail.com'

export default function Contact() {
  const subject = 'Project inquiry'
  const body = 'Hi Aakib,\n\nI would like to discuss a project with you.'

  const gmailLink =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=${encodeURIComponent(MY_EMAIL)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`

  return (
    <div className={styles.page}>
      <p className={styles.label}>— Let's Talk</p>

      <h1 className={styles.title}>
        Start a <em>Project</em>
        <br />
        Together
      </h1>

      <a
        href={gmailLink}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
      >
        Email Me
      </a>
    </div>
  )
}