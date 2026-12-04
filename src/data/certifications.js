/**
 * Certifications, Badges & Workshops Data
 * -------------------------------------------------------------------------
 * Asset folders:
 *   public/assets/certifications/
 *     nvidia/ | google/ | hackerrank/ | oracle/ | nptel/ | iit-bombay/ | cambridge/ | other/
 *
 * Each credential supports multiple images or PDFs via its `files` array:
 *   { src: '/assets/certifications/...', type: 'image' | 'pdf', caption: '...' }
 *
 * Entries with `files: []` cleanly show title, issuer, and year without
 * rendering a fake preview or nonfunctional button.
 */

export const CERTIFICATIONS_SECTION_META = {
  eyebrow: 'CREDENTIALS & ACCREDITATION',
  heading: 'CERTIFICATIONS & CONTINUOUS LEARNING',
  introduction:
    'Learning never stops. Each certification represents another step in strengthening my technical foundations, exploring emerging technologies and expanding my understanding of the industry.',
};

export const CERTIFICATION_GROUPS = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI & Machine Learning',
    subtitle: 'Deep Learning, Generative AI & Large Language Models',
    items: [
      {
        id: 'nvidia-deep-learning',
        title: 'Fundamentals of Deep Learning',
        issuer: 'NVIDIA',
        year: '2026',
        kind: 'certification',
        ctaLabel: 'View Certificate',
        files: [
          {
            src: '/assets/certifications/nvidia/fundamentals-of-deep-learning.png',
            type: 'image',
            caption: 'NVIDIA Certificate of Competency — Fundamentals of Deep Learning (August 11, 2026).',
          },
        ],
      },
      {
        id: 'google-genai-llm',
        title: 'Generative AI and LLM',
        issuer: 'Google Skills',
        year: '2026',
        kind: 'certification',
        ctaLabel: 'View Certificate',
        files: [
          {
            src: '/assets/certifications/google/google-genai-badge.jpg',
            type: 'image',
            caption: 'Google Cloud Completion Badge — Introduction to Generative AI.',
          },
        ],
      },
    ],
  },
  {
    id: 'programming',
    index: '02',
    title: 'Programming',
    subtitle: 'Python, Java, C, C++ & Verified Developer Credentials',
    items: [
      {
        id: 'hackerrank-python-basics',
        title: 'Python – Basics',
        issuer: 'HackerRank',
        year: '2026',
        kind: 'certification',
        ctaLabel: 'View Certificate',
        files: [],
      },
      {
        id: 'oracle-java-programming',
        title: 'Java Programming',
        issuer: 'Oracle',
        year: '2024',
        kind: 'certification',
        ctaLabel: 'View Certificate',
        files: [],
      },
      {
        id: 'oracle-java-badge',
        title: 'Oracle Java Badge',
        issuer: 'Oracle',
        year: 'Oracle Learning Explorer',
        kind: 'badge',
        ctaLabel: 'View Badge',
        files: [
          {
            src: '/assets/certifications/oracle/oracle-java-badge.jpg',
            type: 'image',
            caption: 'Oracle Learning Explorer — Oracle Java Badge.',
          },
          {
            src: '/assets/certifications/oracle/oracle-java-badge-score.png',
            type: 'image',
            caption: 'Oracle Java Badge assessment confirmation (Scored 90%).',
          },
        ],
      },
      {
        id: 'nptel-problem-solving-c',
        title: 'Problem Solving Using C',
        issuer: 'NPTEL',
        year: '2024',
        kind: 'certification',
        ctaLabel: 'View Certificate',
        files: [
          {
            src: '/assets/certifications/nptel/problem-solving-c.jpg',
            type: 'image',
            caption: 'NPTEL Online Certification — Problem Solving Through Programming In C (IIT Kharagpur).',
          },
        ],
      },
      {
        id: 'iitb-spoken-tutorial-c-cpp',
        title: 'Spoken Tutorial C & C++',
        issuer: 'IIT Bombay',
        year: '2024',
        kind: 'certification',
        ctaLabel: 'View Certificates',
        files: [
          {
            src: '/assets/certifications/iit-bombay/spoken-tutorial-c.jpg',
            type: 'image',
            caption: 'Spoken Tutorial Project, IIT Bombay — Certificate for Completion of C Training (December 20, 2024).',
          },
          {
            src: '/assets/certifications/iit-bombay/spoken-tutorial-cpp.png',
            type: 'image',
            caption: 'Spoken Tutorial Project, IIT Bombay — Certificate for Completion of Cpp Training (December 20, 2024).',
          },
        ],
      },
    ],
  },
  {
    id: 'database-sql',
    index: '03',
    title: 'Database & SQL',
    subtitle: 'Relational Querying & Structured Data Problem Solving',
    items: [
      {
        id: 'hackerrank-sql',
        title: 'SQL – Beginner & Intermediate',
        issuer: 'HackerRank',
        year: '2025',
        kind: 'certification',
        ctaLabel: 'View Certificates',
        files: [
          {
            src: '/assets/certifications/hackerrank/sql-basic.jpg',
            type: 'image',
            caption: 'HackerRank Certificate of Accomplishment — SQL (Basic) (14 Nov, 2025).',
          },
          {
            src: '/assets/certifications/hackerrank/sql-intermediate.jpg',
            type: 'image',
            caption: 'HackerRank Certificate of Accomplishment — SQL (Intermediate) (14 Nov, 2025).',
          },
        ],
      },
    ],
  },
  {
    id: 'professional-development',
    index: '04',
    title: 'Professional Development & Emerging Technologies',
    subtitle: 'Business Communication, Design Thinking & Industry 4.0 / 5.0',
    items: [
      {
        id: 'cambridge-linguaskills',
        title: 'Linguaskills Business',
        issuer: 'Cambridge University',
        year: '2026',
        kind: 'certification',
        ctaLabel: 'View Certificate',
        files: [
          {
            src: '/assets/certifications/cambridge/linguaskill-business.jpg',
            type: 'image',
            caption: 'Cambridge English — Linguaskill Business Certificate (06 May 2026).',
          },
        ],
      },
      {
        id: 'nptel-design-thinking',
        title: 'Design Thinking – Primer',
        issuer: 'NPTEL',
        year: '2026',
        kind: 'certification',
        ctaLabel: 'View Certificate',
        files: [
          {
            src: '/assets/certifications/nptel/design-thinking-primer.jpg',
            type: 'image',
            caption: 'NPTEL Online Certification (Elite) — Design Thinking - A Primer (IIT Madras, Jan–Feb 2026).',
          },
        ],
      },
      {
        id: 'nptel-industry-4-5',
        title: 'Industry 4.0 and 5.0',
        issuer: 'NPTEL',
        year: '2026',
        kind: 'certification',
        ctaLabel: 'View Certificate',
        files: [],
      },
    ],
  },
];

/**
 * Dedicated Learning Credentials — Google Machine Learning Crash Course
 * Add unlimited future module badges by placing images inside
 * `public/assets/certifications/google-ml-crash-course/` and appending to `badges`.
 */
export const GOOGLE_ML_CRASH_COURSE = {
  platform: 'Google for Developers',
  course: 'Machine Learning Crash Course',
  category: 'Machine Learning & AI',
  heading: 'GOOGLE MACHINE LEARNING CRASH COURSE',
  supportingHeading: 'LEARNING MACHINE LEARNING, ONE CONCEPT AT A TIME.',
  recognition: 'Individual course achievement badges earned through completing course modules',
  folderHint: 'public/assets/certifications/google-ml-crash-course/',
  badges: [
    {
      id: 'mlcc-classification',
      title: 'Machine Learning Crash Course: Classification',
      moduleName: 'Classification Module',
      earnedDate: 'Earned Dec 3, 2026',
      description: 'Completed the Machine Learning Crash Course classification module.',
      image: '/assets/certifications/google-ml-crash-course/classification-badge.png',
      // Add actual Google Developer verification link if available
      verificationUrl: null,
    },
    {
      id: 'mlcc-logistic-regression',
      title: 'Machine Learning Crash Course: Logistic regression',
      moduleName: 'Logistic Regression Module',
      earnedDate: 'Earned Dec 3, 2026',
      description: 'Completed the Machine Learning Crash Course logistic regression module.',
      image: '/assets/certifications/google-ml-crash-course/logistic-regression-badge.png',
      verificationUrl: null,
    },
    {
      id: 'mlcc-linear-regression',
      title: 'Machine Learning Crash Course: Linear regression',
      moduleName: 'Linear Regression Module',
      earnedDate: 'Earned Dec 3, 2026',
      description: 'Completed the Machine Learning Crash Course linear regression module.',
      image: '/assets/certifications/google-ml-crash-course/linear-regression-badge.png',
      verificationUrl: null,
    },
  ],
};

/**
 * Separate subsection: Workshops & Technical Learning
 * Kept visually and structurally distinct from professional certifications.
 */
export const WORKSHOPS = [
  {
    id: 'chatgpt-codex-workshop-2026',
    title: 'ChatGPT Codex Technical Workshop',
    organizedUnder: 'ChatGPT Codex Hackathon 2026',
    organization: 'BlockseBlock',
    recognition: 'Certificate of Participation',
    year: '2026',
    description:
      'Active participation in the ChatGPT Codex Technical Workshop, organized under the ChatGPT Codex Hackathon 2026 by BlockseBlock.',
    files: [
      {
        src: '/assets/certifications/other/chatgpt-codex-workshop.jpg',
        type: 'image',
        caption:
          'Certificate of Participation — ChatGPT Codex Technical Workshop, organized under the ChatGPT Codex Hackathon 2026 (BlockseBlock).',
      },
    ],
  },
];
