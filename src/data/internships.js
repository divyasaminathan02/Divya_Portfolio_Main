/**
 * Internships & Professional Experience Data
 * -------------------------------------------------------------------------
 * Asset folders:
 *   public/assets/internships/
 *     codeboosters/ | byts/ | certificates/ | newsmind-ai/ | pawtopia/
 *
 * Pawtopia screenshots are intentionally reused from `/assets/projects/pawtopia/`
 * without duplicating image files.
 *
 * Add a certificate by setting `certificate: { src, type: 'image' | 'pdf', title }`.
 * When `certificate` is `null`, no fake certificate button is displayed.
 */

export const INTERNSHIPS_SECTION_META = {
  eyebrow: 'PROFESSIONAL JOURNEY',
  heading: 'EXPERIENCE THAT BUILDS',
  introduction:
    'Every opportunity to work on a real-world problem has strengthened my understanding of engineering, intelligent systems and building technology that serves a purpose.',
};

export const EXPERIENCE_TIMELINE = [
  {
    id: 'byts-2025',
    year: '2025',
    organization: 'BYTS',
    role: 'MERN Stack Intern',
    projectTitle: 'Pawtopia',
  },
  {
    id: 'codeboosters-2026',
    year: '2026',
    organization: 'CodeBoosters',
    role: 'Generative AI Intern',
    projectTitle: 'NewsMind AI Pro',
  },
];

export const INTERNSHIPS = [
  /* =========================================================================
     01 — CODEBOOSTERS (PRIMARY FEATURED INTERNSHIP)
     ========================================================================= */
  {
    id: 'codeboosters-2026',
    index: '01',
    featured: true,
    organization: 'CodeBoosters',
    role: 'Generative AI Intern',
    year: '2026',
    projectTitle: 'NewsMind AI Pro',
    overview:
      'Generative AI internship at CodeBoosters (2026), working on NewsMind AI Pro and applying modern large language model, retrieval-augmented generation, and Python backend workflows.',
    projectDescription:
      'NewsMind AI Pro is an AI-powered news intelligence solution that transforms complex news into concise and meaningful insights. It enhances news accessibility by delivering reliable summaries and highlighting misleading information.',
    techGroups: [
      {
        label: 'AI, RAG & Language Models',
        items: [
          'Python',
          'LangChain',
          'ChromaDB',
          'FAISS',
          'Google Gemini API',
          'Groq API',
          'Llama',
          'Retrieval-Augmented Generation (RAG)',
          'Prompt Engineering',
        ],
      },
      {
        label: 'Development & Delivery Stack',
        items: ['Streamlit', 'FastAPI', 'Git', 'GitHub'],
      },
    ],
    techStack: [
      'Python',
      'LangChain',
      'ChromaDB',
      'FAISS',
      'Google Gemini API',
      'Groq API',
      'Llama',
      'Retrieval-Augmented Generation (RAG)',
      'Prompt Engineering',
      'Streamlit',
      'FastAPI',
      'Git & GitHub',
    ],
    // CodeBoosters certificate will be added once supplied (no fake button rendered while null)
    certificate: null,
    images: [
      {
        src: '/assets/internships/newsmind-ai/newsmind-ai-pro-home.jpg',
        alt: 'NewsMind AI Pro — Global Intelligence OS interface',
        caption: 'NewsMind AI Pro — AI-powered news intelligence workspace built during the CodeBoosters Generative AI Internship.',
      },
    ],
    folderHint: 'public/assets/internships/codeboosters/',
  },

  /* =========================================================================
     02 — BYTS (MERN STACK INTERNSHIP)
     ========================================================================= */
  {
    id: 'byts-2025',
    index: '02',
    featured: false,
    organization: 'BYTS',
    role: 'MERN Stack Intern',
    year: '2025',
    projectTitle: 'Pawtopia',
    overview:
      'MERN Stack internship at BYTS (2025), building Pawtopia across the full JavaScript stack — from responsive React and Tailwind CSS interfaces to Node.js, Express.js, MongoDB, REST APIs, and JWT authentication.',
    projectDescription:
      'Pawtopia is a pet adoption web application designed to bridge animal shelters with potential adopters. It streamlines pet discovery, adoption requests and centralized pet management through a seamless digital experience.',
    techGroups: [
      {
        label: 'Frontend',
        items: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT Authentication'],
      },
    ],
    techStack: [
      'React.js',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'JWT Authentication',
    ],
    certificate: {
      src: '/assets/internships/certificates/byts-mern-certificate.jpg',
      type: 'image',
      title: 'BYTS — Full Stack (MERN) Internship Certificate',
      organization: 'BYTS',
      role: 'MERN Stack Intern',
    },
    // Reuses Pawtopia screenshots already integrated in Prompt 4 without file duplication
    images: [
      {
        src: '/assets/projects/pawtopia/hero-home.jpg',
        alt: 'Pawtopia — The Companion Animal Trust landing view',
        caption: 'Pawtopia home view — pet adoption platform created during the BYTS MERN Stack Internship.',
      },
      {
        src: '/assets/projects/pawtopia/about-pawtopia.jpg',
        alt: 'About Pawtopia — Companion animal adoption and care mission',
        caption: 'About Pawtopia section detailing companion animal adoption, grooming, and shelter care.',
      },
    ],
    folderHint: 'public/assets/internships/byts/',
  },
];
