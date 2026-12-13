// Everything on the page that is not a project, a journey step or a certification.
// Edit the text here; the components read it.

export const site = {
  name: 'Mayank Kumar',
  handle: 'mayank.kumar',
  role: 'Generative AI Engineer',
  eyebrow: 'Backend & GenAI engineer · Bangalore',
  location: 'Bangalore, India',
  email: 'exams.mayank1st@gmail.com',
  homeUrl: 'https://mayank1st.github.io/portfolio-v2/',
  github: 'https://github.com/Mayank1st',
  linkedin: 'https://www.linkedin.com/in/mayank1st',
  linkedinCerts: 'https://www.linkedin.com/in/mayank1st/details/certifications/',
  description:
    'Mayank Kumar, Generative AI Engineer at QuickAds in Bangalore. Python and FastAPI backends, multi-model image pipelines and LLM agents that only act after code checks pass.',
  intro:
    'Generative AI Engineer at QuickAds. I write the Python and FastAPI behind AI products: parallel model calls, agents that only act after code checks pass, and queues that keep APIs quick.',
  phrases: ['LLM agents with guardrails.', 'multi-model image pipelines.', 'FastAPI backends that scale.'],
};

export const stats = [
  { value: 7, prefix: '', suffix: '+', label: 'image models in parallel' },
  { value: 80, prefix: '', suffix: '%', label: 'faster variation flows' },
  { value: 50, prefix: '~', suffix: '%', label: 'faster clone API' },
  { value: 30, prefix: '', suffix: '+', label: 'Google Ads APIs wired in' },
];

export const stack = [
  'Python', 'FastAPI', 'Pydantic', 'PostgreSQL', 'Redis', 'AWS SQS', 'OpenAI',
  'Gemini', 'Replicate', 'Flux', 'RAG', 'Agents', 'Docker', 'GCP',
];

export const pipeline = [
  { title: 'Creator replies', note: 'new message on a campaign chat' },
  { title: 'Background worker', note: 'picked up off the request path' },
  { title: 'Build context', note: 'brief · budget · history · vector search' },
  { title: 'LLM drafts reply', note: 'grounded in that context' },
  { title: 'Code guardrails', note: 'price limit ok · per-chat lock ok' },
  { title: 'Reply sent', note: 'nothing goes out unchecked' },
];

// "Ask my agent": the first four show as chips. `match` decides which answer a typed
// question gets; the last entry is the fallback when nothing matches.
export const askAgent = [
  {
    q: 'What does he build at QuickAds?',
    match: 'quickads|build|work|project|image|model|ads|experience|job',
    sources: ['resume', 'quickads'],
    a: 'Generative AI backend work. He runs 7+ image models in parallel, rebuilt three ad-variation flows to be 80% faster, made the clone API about 50% faster, wired up 30+ Google Ads APIs and built the Remy negotiation agent.',
  },
  {
    q: 'How do his agents stay safe?',
    match: 'agent|safe|guard|rag|remy|llm|negotiat',
    sources: ['remy design', 'resume'],
    a: 'The LLM only drafts. A background worker builds context with RAG (brief, budget, chat history, vector search), then plain code checks the price limit and a per-chat lock before any reply goes out.',
  },
  {
    q: "What's his stack?",
    match: 'stack|tech|python|fastapi|redis|postgres|mongo|aws|gcp|docker|sql|language',
    sources: ['resume', 'github'],
    a: 'Python, FastAPI and Pydantic on the backend; PostgreSQL, Redis and MongoDB for data; AWS SQS for queues; OpenAI, Gemini, Replicate, Flux and Luma for models; Docker, AWS and GCP to ship it.',
  },
  {
    q: 'How do I hire him?',
    match: 'hire|contact|email|reach|available|linkedin',
    sources: ['contact'],
    a: 'Email exams.mayank1st@gmail.com or message him on LinkedIn (mayank1st). He is based in Bangalore.',
  },
  {
    q: '',
    match: '',
    sources: ['resume'],
    a: "That isn't on his résumé, so I won't guess. Ask Mayank directly at exams.mayank1st@gmail.com.",
  },
];
