export const profile = {
  name: 'Ofri Rozner',
  location: 'Israel',
  email: 'ofri.rozner@gmail.com',
  github: 'https://github.com/OfriRose',
  linkedin: 'https://www.linkedin.com/in/ofri-rozner/',
  resume: '/Ofri_Rozner_Resume.pdf',
  focus: 'Data Analysis, Machine\u00a0Learning & Research',
  intro: 'I’m an M.Sc. student in Cognitive Neuroscience at Ben-Gurion University (expected October 2028). I use Python, SQL and statistics to test hypotheses. My thesis explores how patterns in brain activity relate to personality.',
}

export const navigation = ['Research', 'Projects', 'Skills', 'Background', 'Contact']

export const research = {
  title: 'Can EEG patterns help predict personality?',
  status: 'M.Sc. Thesis · Ben-Gurion University · Ongoing',
  explanation: 'EEG records electrical activity in the brain. Two people can have the same average brain wave power even if one has short bursts of activity and the other has longer, steadier stretches.',
  question: 'I’m testing whether timing in resting-state EEG helps predict Big Five personality scores beyond demographics and average power in each frequency band.',
  validation: 'I keep each person’s recordings together so the model never trains and tests on the same participant.',
  scale: [
    ['199', 'Participants'],
    ['398', 'EEG recordings'],
    ['5', 'Personality traits'],
  ],
  methods: [
    ['Check the signals', 'I built a Python pipeline to check the quality of each EEG recording and prepare the signals for analysis. I extract spectral features that summarize the average power in each frequency band.'],
    ['Find patterns over time', 'I also describe activity as intervals. I use KarmaLego to find recurring sequences of intervals that overlap or follow one another. These are called Time-Interval Related Patterns (TIRPs).'],
    ['Compare predictions', 'I use ridge regression to predict trait scores, limiting how strongly the model can weight individual features. I compare models using demographics and spectral power with models that also include temporal patterns.'],
    ['Keep participants separate', 'I use nested cross-validation. In each round, I set aside a group of participants for testing. Within the remaining group, I rotate training and validation sets to tune the model before evaluating it on the unseen group.'],
  ],
}

export const projects = [
  {
    id: 'cohort',
    title: 'Neuroimaging Cohort Quality Builder',
    category: 'Data quality / Analytics engineering',
    question: 'Could this dataset support a behavioral analysis?',
    summary: 'I built a reproducible SQL and dbt workflow to validate 1,112 participant records from 20 sites. Four required measures were missing across the entire evaluation set, ruling out the planned analysis.',
    details: 'I standardized missing values, applied eligibility rules and set aside entire sites for evaluation. The tables passed structural checks, but checking coverage separately in the held-out group exposed the gap. The demo shows aggregate results only.',
    tools: 'SQL · PostgreSQL · dbt · Docker',
    repository: 'https://github.com/OfriRose/neuroimaging-cohort-quality-builder',
    demo: 'https://neuroimaging-cohort.streamlit.app/',
    result: { label: 'Evaluation set', missing: 4, required: 5 },
  },
  {
    id: 'fraud',
    title: 'Fraud Detection',
    category: 'Machine learning / Model evaluation',
    question: 'How much fraud could a model catch while keeping manual review manageable?',
    summary: 'I compared logistic regression and XGBoost on over 2 million card transactions. I set the review threshold on a validation period, then tested it on later transactions to measure both fraud detection and review workload.',
    details: 'I trained on earlier transactions and built behavioral features using only past activity. I chose the flagging threshold on a later validation period and kept it fixed for the final test. Recall counts detected cases among labeled fraud, while review rate counts flags among all transactions.',
    tools: 'Python · pandas · scikit-learn · XGBoost',
    repository: 'https://github.com/OfriRose/Fraud_Detection',
    result: { label: 'XGBoost · Test set', recall: 99.18, review: 1.77 },
  },
  {
    id: 'payments',
    title: 'Payment Operations Control Tower',
    category: 'Data analysis / Business intelligence',
    question: 'Why were fewer payments being approved?',
    summary: 'I built an interactive Streamlit dashboard for 50,000 simulated payment attempts. Breaking down declines by provider revealed a spike in timeouts at one provider as its approval rate fell.',
    details: 'I compared approval rates, response times and reasons for declines across providers. The other providers remained broadly stable, which narrowed the investigation to a technical issue at one provider. The dashboard lets you inspect the affected attempts.',
    tools: 'Python · pandas · NumPy · Streamlit',
    repository: 'https://github.com/OfriRose/payment-operation-control-tower',
    demo: 'https://payment-operation-control-tower.streamlit.app/',
    result: { label: 'Provider approval rate · Simulated', before: 90.6, after: 71.1 },
  },
]

export const archive = [
  {
    title: 'AI Crypto Trading Data Pipeline',
    category: 'Team project',
    repository: 'https://github.com/ayalkh/Crypto-Trading-AI/tree/presentation-ready',
  },
  {
    title: 'LLM-Assisted Weather & Transport Advisor',
    repository: 'https://github.com/OfriRose/AIWeatherAdvisor',
    demo: 'https://aiweatheradvisor.streamlit.app/',
  },
]

export const skills = [
  ['Programming & analysis', 'Python, SQL, R, MATLAB, pandas, NumPy'],
  ['Machine learning & statistics', 'scikit-learn, XGBoost, regression, classification, statistical analysis, cross-validation, model evaluation'],
  ['Data infrastructure & quality', 'PostgreSQL, dbt, Docker, data validation'],
  ['Visualization & BI', 'Excel, Power Query, Tableau, Streamlit'],
  ['Development & research', 'Git, Linux, Jupyter'],
]

export const education = [
  {
    title: 'M.Sc. in Cognitive Neuroscience',
    organization: 'Ben-Gurion University',
    dates: 'Expected October 2028',
    description: 'Machine learning, resting-state EEG and personality.',
  },
  {
    title: 'Data Scientist Certificate',
    organization: 'Bar-Ilan University',
    dates: '2026',
    description: 'Specialization in Generative AI.',
  },
  {
    title: 'B.Sc. in Cognitive Neuroscience',
    secondTitle: 'B.A. in Psychology',
    organization: 'Ben-Gurion University',
    dates: '2022',
  },
]

export const experience = [
  {
    title: 'After-school Program Leader',
    organization: 'IACC',
    dates: 'September 2025 – Present',
    description: 'I lead a special education program, coordinate staff and adapt activities to individual needs. I discuss each student’s progress with their family.',
  },
  {
    title: 'Rehabilitation Instructor',
    organization: 'Chimes Israel',
    dates: 'July 2024 – August 2025',
    description: 'I tracked progress toward rehabilitation goals and worked with a multidisciplinary team to adjust individual support plans.',
  },
]
