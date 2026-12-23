import { useState } from 'react'
import {
  ArrowDown, ArrowUp, BriefcaseBusiness, Check, Copy, Download, Github,
  GraduationCap, Linkedin, Mail, MapPin,
} from 'lucide-react'
import Navigation from './Navigation'
import Research from './Research'
import Projects from './Projects'
import { education, experience, profile, skills } from './content'

function ResumeLink() {
  return <a className="button" href={profile.resume} download><Download size={18} /> Download CV</a>
}

function Socials({ email = false }) {
  return (
    <div className="socials links flex flex-wrap items-center">
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
      <a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
      {email && <a href={'mailto:' + profile.email}><Mail /> Email</a>}
    </div>
  )
}

// A decorative line motif, separate from the power illustration below.
function Portrait() {
  return (
    <div className="portrait">
      <svg className="ribbon" viewBox="0 0 920 400" fill="none" aria-hidden="true">
        {Array.from({ length: 34 }, (_, i) => (
          <path key={i} d={`M0 ${213 + i}
            C100 ${215 + i * 2} 115 ${20 + i * 4} 190 ${180 + i * 3}
            C260 330 300 240 425 190 S547 ${55 + i * 7} 650 ${173 + i * 3}
            S795 ${342 - i * 10} 920 ${112 + i * 5}`} />
        ))}
      </svg>
      <img src="/profile.webp" width="1024" height="682" fetchPriority="high" alt="Ofri Rozner smiling outdoors" />
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="hero" tabIndex="-1" aria-labelledby="name">
      <div className="wrap grid items-center">
        <div className="intro">
          <div className="availability flex items-center">
            <span>Open to student roles</span>
            <span><MapPin size={16} />{profile.location}</span>
          </div>
          <h1 id="name">{profile.name}<span aria-hidden="true">.</span></h1>
          <p className="focus">{profile.focus}</p>
        </div>
        <Portrait />
        <div className="bio">
          <p>{profile.intro}</p>
          <div className="actions flex items-center">
            <a className="button primary" href="#research">Explore my work <ArrowDown size={18} /></a>
            <ResumeLink />
          </div>
          <Socials email />
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="skills section" aria-labelledby="skills-title">
      <div className="wrap grid">
        <h2 id="skills-title">Technical skills</h2>
        <dl>
          {skills.map(([category, items]) => (
            <div key={category} className="grid">
              <dt>{category}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Timeline({ title, entries, icon }) {
  return (
    <div id={title.toLowerCase()}>
      <h3 className="flex items-center gap-3">{icon}{title}</h3>
      <ol>
        {entries.map(entry => (
          <li key={entry.title}>
            <h4>{entry.title}{entry.secondTitle && <><br />{entry.secondTitle}</>}</h4>
            <p className="organization">{entry.organization} <span>· {entry.dates}</span></p>
            {entry.description && <p>{entry.description}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Background() {
  return (
    <section id="background" className="wrap section" aria-labelledby="background-title">
      <h2 id="background-title">Background</h2>
      <div className="timelines grid">
        <Timeline title="Education" entries={education} icon={<GraduationCap size={23} />} />
        <Timeline title="Experience" entries={experience} icon={<BriefcaseBusiness size={23} />} />
      </div>
      <p className="languages"><strong>Languages</strong> Hebrew (native) &nbsp;·&nbsp; English (fluent)</p>
    </section>
  )
}

function Contact() {
  const [message, setMessage] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('Email copied')
    } catch {
      setMessage('Copy unavailable. Select the email address to copy it manually.')
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap grid items-center">
        <div>
          <h2 id="contact-title">Let’s get in touch.</h2>
          <p>I’m looking for student roles in data analysis, data science, machine learning and research in {profile.location}. I’d be happy to discuss my work or hear about your team.</p>
        </div>
        <div>
          <div className="email flex items-center gap-2">
            <a href={'mailto:' + profile.email}>{profile.email}</a>
            <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
              {message === 'Email copied' ? <Check size={19} /> : <Copy size={19} />}
            </button>
          </div>
          <div role="status">{message}</div>
          <div className="contact-actions flex items-center flex-wrap gap-x-7 gap-y-3">
            <Socials />
            <ResumeLink />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Research />
        <Projects />
        <Skills />
        <Background />
        <Contact />
      </main>
      <footer>
        <div className="wrap flex items-center justify-between">
          <span>© {profile.name}</span>
          <a className="inline-flex items-center gap-2" href="#home">Back to top <ArrowUp size={16} /></a>
        </div>
      </footer>
    </>
  )
}
