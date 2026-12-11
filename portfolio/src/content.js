// Everything the console shows comes from this file. Edit it and the apps update.

export const profile = {
  name: 'Ismail Khan',
  initials: 'IK',
  // "A · B" shows as two lines on the About card
  title: 'CSE (AI & ML) Student · Seeking Data Internships',
  location: 'Bengaluru, India',
  photo: '/me.jpeg', 
  tagline: 'I build the data pipelines that power data-driven decisions.',
  bio: [
    "Hi, I'm Ismail, a Computer Science Engineering student specialising in AI & ML at Presidency University, Bengaluru.",
    'I am looking for data internships where I can work with SQL, Python and ETL pipelines. I started with AI and NLP models, then fell in love with the data pipelines that feed them.',
    'Right now I am learning data engineering fundamentals and building towards Databricks and PySpark pipelines.',
  ],
  skills: ['Python', 'SQL', 'Git', ],
  interests: [],
};

// Work History. Newest first. period: "Mon YYYY – Mon YYYY" or "Mon YYYY – Present".
export const work = [
  {
    company: 'Data Internship Search',
    role: 'Looking for data internships',
    period: 'Present',
    duration: 'Ongoing',
    location: 'Bengaluru, India',
    summary: 'Searching for data engineering and data analyst internships where I can learn on real pipelines.',
    stack: ['Python', 'SQL', 'ETL', 'Databricks', 'PySpark'],
    highlights: [
      'Building SQL skills in SQL Server (joins, aggregations, window functions).',
      'Building Python data processing skills and learning ETL / ELT pipelines.',
      'Next up: multi-layer pipelines on Databricks and PySpark.',
    ],
  },
  {
    company: 'PSAIAC, Presidency University',
    role: 'AI GPU Summer Intern',
    period: 'Jun 2026 – Jul 2026',
    duration: '2 wks',
    location: 'Bengaluru, India',
    summary: 'Two-week AI GPU Summer Internship Program at PSAIAC, Presidency University Bangalore, ending in an NLP capstone.',
    stack: ['Python', 'SmolLM2', 'LoRA (PEFT)', 'BitsAndBytes', 'Gradio'],
    highlights: [
      'Fine-tuned SmolLM2-360M-Instruct on the CUAD legal dataset using LoRA and quantization.',
      'Built the Legal Contract Clause Extractor as the capstone: a hybrid LLM + rule-based pipeline with a Gradio app.',
    ],
  },
];

// Each project opens a page with its description; its GitHub link is on that page.
// icon: a key of ICONS in src/os/ui.js.
export const projects = [
  {
    id: 'legal-extractor',
    name: 'Legal Contract Clause Extractor',
    short: 'Clause Extractor',
    tagline: 'A hybrid NLP pipeline that turns raw legal contracts into structured JSON.',
    description: [
      'Capstone outcome of the two-week AI GPU Summer Internship Program with PSAIAC, Presidency University Bangalore. It parses unstructured legal contracts and extracts the critical clauses into clean JSON, bridging raw text and downstream structured data.',
      'I fine-tuned the SmolLM2-360M-Instruct model on the CUAD legal dataset with LoRA (PEFT) and BitsAndBytes quantization to save GPU memory and training time.',
      'The fine-tuned model is paired with a deterministic rule-based extractor to reliably find Governing Law, Termination, Indemnification, Liability Cap, Non-Compete and Exclusivity clauses.',
      'A Gradio web app accepts pasted contract text or PDF uploads (read with pypdf), and model quality was evaluated with ROUGE metrics.',
    ],
    stack: ['Python', 'SmolLM2', 'LoRA (PEFT)', 'BitsAndBytes', 'Gradio', 'pypdf', 'ROUGE', 'JSON'],
    links: [{ label: 'Source on GitHub', url: 'https://github.com/ismailkhan-17h/legal-contract-clause-extractor' }],
    color: '#2f5bd3',
    icon: 'file',
  },
];

// Tapping one of these opens its GitHub repo directly.
export const learning = [
  { id: 'learning-sql', name: 'Learning SQL', short: 'Learning SQL', tagline: 'SQL fundamentals and practice (SSMS). Opens GitHub.', url: 'https://github.com/ismailkhan-17h/learning-sql', color: '#4479a1', icon: 'cube' },
  { id: 'learning-python', name: 'Learning Python', short: 'Learning Python', tagline: 'Python fundamentals and practice. Opens GitHub.', url: 'https://github.com/ismailkhan-17h/learning-python', color: '#3776ab', icon: 'code' },
];

export const certifications = [
  {
    id: 'cert-ai-prompts',
    name: 'AI Prompts: Prompting Techniques',
    short: 'AI Prompts',
    tagline: 'Coddy · Nov 2026. Opens the certificate.',
    url: 'https://coddy.tech/certifications/cWoLvH-prompts-aKdCGB',
    color: '#f59e0b',
    icon: 'award',
  },
];

// Résumé: put the file in /public and set pdf: '/Ismail-Khan-Resume.pdf'
export const resume = {
  pdf: '',
  comment: 'My résumé is on its way. I will add it here soon. Until then, have a look at my work history and projects, or reach me through Contact.',
};

// icon: a key of SOCIAL in src/os/ui.js. The first two also sit in the home menu's applet bar.
export const contact = {
  email: 'ismailkhann9611@gmail.com',
  links: [
    { label: 'GitHub', handle: 'ismailkhan-17h', url: 'https://github.com/ismailkhan-17h', icon: 'github' },
    { label: 'LinkedIn', handle: 'Ismail Khan', url: 'https://www.linkedin.com/in/ismailkhan-42h', icon: 'linkedin' },
  ],
};
