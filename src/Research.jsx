import { useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { research } from './content'
import { signals, mean } from './signals'

function PowerFigure() {
  const [averaged, setAveraged] = useState(false)
  return (
    <figure className="power-figure">
      <div className="flex items-center justify-between gap-2">
        <h3>EEG power</h3>
        <div role="group" aria-label="Display EEG power" className="switch flex">
          {['Over time', 'Average'].map((label, index) => (
            <button key={label} type="button" aria-pressed={averaged === Boolean(index)}
              onClick={() => setAveraged(Boolean(index))}>{label}</button>
          ))}
        </div>
      </div>
      <div className="traces" aria-hidden="true">
        {signals.map((values, i) => (
          <div key={i} className="trace">
            <span>{i === 0 ? 'A' : 'B'}</span>
            <svg viewBox={`0 0 ${values.length - 1} 100`} preserveAspectRatio="none">
              <line x2="100%" y1="50" y2="50" stroke="currentColor" strokeDasharray="4 5" opacity=".45" />
              <polyline fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
                vectorEffect="non-scaling-stroke" points={averaged
                  ? `0,${100 - mean(values)} ${values.length - 1},${100 - mean(values)}`
                  : values.map((value, x) => x + ',' + (100 - value)).join(' ')} />
            </svg>
          </div>
        ))}
        <div className="flex items-center justify-end gap-2 text-xs">Time <ArrowRight size={15} /></div>
      </div>
      <figcaption>
        <strong>Simulated example</strong>
        <span aria-live="polite">{averaged
          ? 'Averaging gives the same value for A and B. The timing of the bursts disappears.'
          : 'A has sharper bursts than B, yet both have the same average power.'}</span>
      </figcaption>
    </figure>
  )
}

export default function Research() {
  return (
    <section id="research" className="research section" aria-labelledby="research-title">
      <div className="wrap">
        <div className="research-grid grid items-start">
          <div>
            <p className="eyebrow">Current research</p>
            <h2 id="research-title">{research.title}</h2>
            <p className="status">{research.status}</p>
            <p>{research.explanation}</p>
            <p>{research.question}</p>
            <p>{research.validation}</p>
          </div>
          <PowerFigure />
        </div>
        <div className="study-footer">
          <dl className="scale flex">
            {research.scale.map(([number, label]) => (
              <div className="flex flex-col-reverse" key={label}><dt>{label}</dt><dd>{number}</dd></div>
            ))}
          </dl>
          <details className="method">
            <summary>Research methods <Plus size={19} /></summary>
            <ol className="methods grid">
              {research.methods.map(([title, body]) => (
                <li key={title}><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </section>
  )
}
