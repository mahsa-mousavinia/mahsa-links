import profilePhoto from '../../assets/images/mahsa.webp'
import ArrowIcon from '../../shared/icons/ArrowIcon'
import { contacts } from './contacts'
import './contact.css'

function ContactLink({ label, detail, href, Icon }) {
  return (
    <a className="contact-link" href={href}>
      <span className="contact-icon"><Icon /></span>
      <span>
        <strong>{label}</strong>
        <span className="contact-detail">{detail}</span>
      </span>
      <ArrowIcon />
    </a>
  )
}

export default function ContactPage() {
  return (
    <main className="profile">
      <header className="profile-header">
        <img className="profile-photo" src={profilePhoto} alt="Mahsa Mousavinia" />
        <h1>Mahsa Mousavinia</h1>
        <p>Let’s connect</p>
      </header>

      <nav className="contact-links" aria-label="Contact links">
        {contacts.map(contact => (
          <ContactLink key={contact.href} {...contact} />
        ))}
      </nav>
    </main>
  )
}
