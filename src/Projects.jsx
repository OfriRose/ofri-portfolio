import { ArrowUpRight, Github, Minus, Plus } from 'lucide-react'
import { projects, archive } from './content'

function Outcome({ project: { id, result } }) {
  const { label, missing, required, recall, review, before, after } = result
  return (
    <figure className={'result ' + id}>
      <figcaption>{label}</figcaption>
      {id === 'cohort' && <>
        <strong>{missing} of {required}</strong>
        <p>required measures entirely missing</p>
        <div className="flex gap-2 mt-5" aria-hidden="true">
          {Array.from({ length: required }, (_, i) => (
            <div key={i} className={i < missing ? 'missing' : 'available'}>
              {i < missing && <Minus size={18} />}
            </div>
          ))}
        </div>
      </>}
      {id === 'fraud' && <div className="grid grid-cols-2 gap-3">
        {[[recall, 'of labeled fraud cases detected'], [review, 'of all transactions flagged for review']].map(([rate, text]) => (
          <div key={text}><strong>{rate}%</strong><p>{text}</p></div>
        ))}
      </div>}
      {id === 'payments' && <>
        {[[before, 'Before'], [after, 'During spike']].map(([value, period]) => (
          <div key={period} className="bar">
            <div className="flex items-center justify-between"><span>{period}</span><b>{value}%</b></div>
            <div aria-hidden="true"><span style={{ width: value + '%' }} /></div>
          </div>
        ))}
        <p>Down {(before - after).toFixed(1)} percentage points</p>
      </>}
    </figure>
  )
}

function Evidence({ project }) {
  return (
    <div className="links flex flex-wrap gap-x-6">
      <a href={project.repository} aria-label={`GitHub repository for ${project.title}`} target="_blank" rel="noreferrer">
        <Github size={17} /> GitHub <ArrowUpRight size={15} />
      </a>
      {project.demo && <a href={project.demo} aria-label={`Live demo of ${project.title}`} target="_blank" rel="noreferrer">
        Live demo <ArrowUpRight size={16} />
      </a>}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="wrap section" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected projects</h2>
      {projects.map((project, i) => (
        <article id={project.id} key={project.id} className="project grid items-center">
          <div>
            <p className="category"><span>0{i + 1}</span> {project.category}</p>
            <h3>{project.title}</h3>
            <p className="question">{project.question}</p>
            <p>{project.summary}</p>
            <p className="tools">{project.tools}</p>
          </div>
          <Outcome project={project} />
          <div className="project-actions">
            <Evidence project={project} />
            <details>
              <summary><span className="details-label"><span>Technical </span>details</span> <Plus size={16} /></summary>
              <p>{project.details}</p>
            </details>
          </div>
        </article>
      ))}
      <details className="archive">
        <summary>More projects <Plus size={19} /></summary>
        {archive.map(project => (
          <div key={project.title} className="flex items-center flex-wrap justify-between gap-x-4 py-3">
            <h3>{project.title} {project.category && <small>· {project.category}</small>}</h3>
            <Evidence project={project} />
          </div>
        ))}
      </details>
    </section>
  )
}
