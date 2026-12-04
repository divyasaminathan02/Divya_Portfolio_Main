/**
 * Unified Certifications, Achievement Badges & Workshops Data
 * -------------------------------------------------------------------------
 * Displayed together in ONE SINGLE CONTINUOUS EDITORIAL GALLERY — no separate
 * category pages, no accordions, no filter walls.
 *
 * Asset folders:
 *   public/assets/certifications/
 *     nvidia/ | google/ | google-ml-crash-course/ | hackerrank/ |
 *     oracle/ | nptel/ | iit-bombay/ | cambridge/ | other/
 *
 * To add a new credential later, simply append a new object to UNIFIED_CREDENTIALS.
 * Entries with `files: []` render cleanly as text-based credential cards without
 * any fake preview or broken button.
 */

export const CERTIFICATIONS_SECTION_META = {
  eyebrow: 'MY LEARNING JOURNEY',
  heading: 'CERTIFICATIONS & ACHIEVEMENTS',
  introduction:
    'Every credential represents a step in my journey of learning, experimenting and growing across technology and engineering.',
};

export const UNIFIED_CREDENTIALS = [
  {
    id: 'nvidia-deep-learning',
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    year: '2026',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'NVIDIA Deep Learning Institute — Certificate of Competency.',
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
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'Google Cloud — Introduction to Generative AI & Large Language Models.',
    files: [
      {
        src: '/assets/certifications/google/google-genai-badge.jpg',
        type: 'image',
        caption: 'Google Cloud Completion Badge — Introduction to Generative AI.',
      },
    ],
  },
  {
    id: 'mlcc-classification',
    title: 'Machine Learning Crash Course: Classification',
    issuer: 'Google for Developers',
    year: 'Earned Dec 3, 2026',
    typeLabel: 'BADGE',
    ctaLabel: 'View Badge',
    isBadgeArtwork: true,
    note: 'Completed the Machine Learning Crash Course classification module.',
    files: [
      {
        src: '/assets/certifications/google-ml-crash-course/classification-badge.png',
        type: 'image',
        caption: 'Google for Developers — Machine Learning Crash Course: Classification (Earned Dec 3, 2026).',
      },
    ],
  },
  {
    id: 'mlcc-logistic-regression',
    title: 'Machine Learning Crash Course: Logistic regression',
    issuer: 'Google for Developers',
    year: 'Earned Dec 3, 2026',
    typeLabel: 'BADGE',
    ctaLabel: 'View Badge',
    isBadgeArtwork: true,
    note: 'Completed the Machine Learning Crash Course logistic regression module.',
    files: [
      {
        src: '/assets/certifications/google-ml-crash-course/logistic-regression-badge.png',
        type: 'image',
        caption: 'Google for Developers — Machine Learning Crash Course: Logistic regression (Earned Dec 3, 2026).',
      },
    ],
  },
  {
    id: 'mlcc-linear-regression',
    title: 'Machine Learning Crash Course: Linear regression',
    issuer: 'Google for Developers',
    year: 'Earned Dec 3, 2026',
    typeLabel: 'BADGE',
    ctaLabel: 'View Badge',
    isBadgeArtwork: true,
    note: 'Completed the Machine Learning Crash Course linear regression module.',
    files: [
      {
        src: '/assets/certifications/google-ml-crash-course/linear-regression-badge.png',
        type: 'image',
        caption: 'Google for Developers — Machine Learning Crash Course: Linear regression (Earned Dec 3, 2026).',
      },
    ],
  },
  {
    id: 'oracle-java-badge',
    title: 'Oracle Java Badge',
    issuer: 'Oracle',
    year: 'Oracle Learning Explorer',
    typeLabel: 'BADGE',
    ctaLabel: 'View Badge',
    isBadgeArtwork: true,
    note: 'Oracle Learning Explorer — Java Badge & 90% Assessment Verification.',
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
    id: 'hackerrank-sql-beginner',
    title: 'SQL – Beginner (Basic)',
    issuer: 'HackerRank',
    year: '2025',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'HackerRank Certificate of Accomplishment — SQL (Basic).',
    files: [
      {
        src: '/assets/certifications/hackerrank/sql-basic.jpg',
        type: 'image',
        caption: 'HackerRank Certificate of Accomplishment — SQL (Basic) (14 Nov, 2025).',
      },
    ],
  },
  {
    id: 'hackerrank-sql-intermediate',
    title: 'SQL – Intermediate',
    issuer: 'HackerRank',
    year: '2025',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'HackerRank Certificate of Accomplishment — SQL (Intermediate).',
    files: [
      {
        src: '/assets/certifications/hackerrank/sql-intermediate.jpg',
        type: 'image',
        caption: 'HackerRank Certificate of Accomplishment — SQL (Intermediate) (14 Nov, 2025).',
      },
    ],
  },
  {
    id: 'nptel-problem-solving-c',
    title: 'Problem Solving Using C',
    issuer: 'NPTEL',
    year: '2024',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'NPTEL Online Certification — IIT Kharagpur.',
    files: [
      {
        src: '/assets/certifications/nptel/problem-solving-c.jpg',
        type: 'image',
        caption: 'NPTEL Online Certification — Problem Solving Through Programming In C (IIT Kharagpur).',
      },
    ],
  },
  {
    id: 'iitb-spoken-tutorial-c',
    title: 'Spoken Tutorial — C Training',
    issuer: 'IIT Bombay',
    year: '2024',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'Spoken Tutorial Project, IIT Bombay — Completion of C Training.',
    files: [
      {
        src: '/assets/certifications/iit-bombay/spoken-tutorial-c.jpg',
        type: 'image',
        caption: 'Spoken Tutorial Project, IIT Bombay — Certificate for Completion of C Training (December 20, 2024).',
      },
    ],
  },
  {
    id: 'iitb-spoken-tutorial-cpp',
    title: 'Spoken Tutorial — C++ Training',
    issuer: 'IIT Bombay',
    year: '2024',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'Spoken Tutorial Project, IIT Bombay — Completion of C++ Training.',
    files: [
      {
        src: '/assets/certifications/iit-bombay/spoken-tutorial-cpp.png',
        type: 'image',
        caption: 'Spoken Tutorial Project, IIT Bombay — Certificate for Completion of Cpp Training (December 20, 2024).',
      },
    ],
  },
  {
    id: 'cambridge-linguaskills',
    title: 'Linguaskills Business',
    issuer: 'Cambridge University',
    year: '2026',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'Cambridge English — Linguaskill Business Communication Assessment.',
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
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'NPTEL Online Certification (Elite) — IIT Madras.',
    files: [
      {
        src: '/assets/certifications/nptel/design-thinking-primer.jpg',
        type: 'image',
        caption: 'NPTEL Online Certification (Elite) — Design Thinking - A Primer (IIT Madras, Jan–Feb 2026).',
      },
    ],
  },
  {
    id: 'chatgpt-codex-workshop-2026',
    title: 'ChatGPT Codex Technical Workshop',
    issuer: 'BlockseBlock',
    year: '2026',
    typeLabel: 'WORKSHOP',
    ctaLabel: 'View Certificate',
    note: 'Certificate of Participation — Organized under ChatGPT Codex Hackathon 2026.',
    files: [
      {
        src: '/assets/certifications/other/chatgpt-codex-workshop.jpg',
        type: 'image',
        caption:
          'Certificate of Participation — ChatGPT Codex Technical Workshop, organized under the ChatGPT Codex Hackathon 2026 (BlockseBlock).',
      },
    ],
  },
  {
    id: 'hackerrank-python-basics',
    title: 'Python – Basics',
    issuer: 'HackerRank',
    year: '2026',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'Verified HackerRank credential recorded on resume.',
    files: [],
  },
  {
    id: 'oracle-java-programming',
    title: 'Java Programming',
    issuer: 'Oracle',
    year: '2024',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'Oracle Java Programming certification (separate from Oracle Java Badge).',
    files: [],
  },
  {
    id: 'nptel-industry-4-5',
    title: 'Industry 4.0 and 5.0',
    issuer: 'NPTEL',
    year: '2026',
    typeLabel: 'CERTIFICATE',
    ctaLabel: 'View Certificate',
    note: 'NPTEL Online Certification — Introduction to Industry 4.0 and Industrial IoT / 5.0.',
    files: [],
  },
];
