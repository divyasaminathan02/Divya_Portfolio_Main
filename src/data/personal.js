export const PERSONAL_INFO = {
  fullName: 'Sri Divya Dharshini V S',
  shortName: 'Divya V S',
  monogram: 'SD',
  editionYear: '2026',
  degree: 'Bachelor of Technology — Computer Science and Business Systems (CSBS)',
  institution: 'Sri Eshwar College of Engineering',
  location: 'Coimbatore, Tamil Nadu, India',
  timeline: '2024–2028',
  roles: ['AI Engineer', 'Generative AI', 'Full-Stack Developer'],
  headlineTag: 'B.TECH CSBS · SRI ESHWAR COLLEGE OF ENGINEERING',
  heroStatement:
    'Transforming ideas into intelligent experiences through thoughtful engineering and purposeful innovation.',
  aboutHeading: 'A LITTLE ABOUT ME',
  aboutParagraphs: [
    "I'm Sri Divya Dharshini V S, a Computer Science and Business Systems student with a strong interest in Artificial Intelligence, Generative AI and Full-Stack Development.",
    'I enjoy exploring how technology can solve meaningful problems, building practical applications and transforming ideas into intelligent experiences.',
    'Beyond coding, I am interested in analytical thinking, creativity, problem-solving and continuous learning.',
  ],
  portraitImages: [
    {
      src: '/assets/profile/divya-portrait.jpg',
      alt: 'Sri Divya Dharshini V S — Editorial Portrait',
    },
  ],
  aboutPortrait: {
    src: '/assets/profile/divya-about-portrait.jpg',
    alt: 'Sri Divya Dharshini V S — Personal Portrait',
  },
  resumeFile: '/assets/resume/Sri_Divya_Dharshini_Resume.pdf',
  resumeFileName: 'Sri_Divya_Dharshini_Resume.pdf',
  contact: {
    email: 'sridivyadharshini.vs2024csbs@sece.ac.in',
    phone: '+91 6381101132',
    phoneHref: 'tel:+916381101132',
    linkedin: 'https://www.linkedin.com/in/sri-divya-dharshini-saminathan-17a6523a2/',
    github: 'https://github.com/divyasaminathan02',
    leetcode: 'https://leetcode.com/u/Sri_Divya_Dharshini/',
  },
};

export const EDUCATION_DATA = {
  school: {
    eyebrow: 'Where It Began',
    label: 'School Education',
    institution: 'St. Ignatius Convent Higher Secondary School',
    milestones: [
      {
        period: '2021–2022',
        score: '90.6%',
      },
      {
        period: '2023–2024',
        score: '85.9%',
      },
    ],
    reflection:
      'My early academic years built a steady foundation in disciplined study, analytical curiosity, and structured problem-solving — preparing me for the transition into engineering.',
    // Add school photographs into public/assets/academics/ and list them here:
    // { src: '/assets/academics/school-1.jpg', alt: 'St. Ignatius Convent Higher Secondary School', caption: 'Where it began' }
    images: [],
  },
  college: {
    eyebrow: 'My Engineering Journey',
    label: 'College Education',
    institution: 'Sri Eshwar College of Engineering',
    location: 'Coimbatore, Tamil Nadu',
    degree: 'Bachelor of Technology — Computer Science and Business Systems (CSBS)',
    period: '2024–2028',
    cgpa: '8.77',
    cgpaContext: 'Current CGPA — up to the fourth semester',
    journeySummary:
      'Pursuing Computer Science and Business Systems has given me the space to pair core engineering depth with systems-level thinking — turning classroom fundamentals into applied AI prototypes, full-stack products, and collaborative hackathon builds.',
    editorialBlocks: [
      {
        number: '01',
        title: 'MY DISCIPLINE',
        description: 'Computer Science and Business Systems.',
      },
      {
        number: '02',
        title: 'MY TECHNICAL INTERESTS',
        description:
          'Artificial Intelligence, Generative AI, Machine Learning, Full-Stack Development and Software Engineering.',
      },
      {
        number: '03',
        title: 'MY APPROACH',
        description:
          'Analytical thinking, problem-solving, experimentation and practical implementation.',
      },
      {
        number: '04',
        title: 'MY GROWTH',
        description:
          'Academic learning, projects, technical exploration, hackathons and collaborative experiences.',
      },
    ],
    // Add unlimited college photographs into public/assets/academics/:
    // The first photograph displays prominently inside the College feature;
    // additional photographs automatically populate the alternating asymmetrical gallery & expandable view.
    // Example: { src: '/assets/academics/sece-campus.jpg', alt: 'Sri Eshwar College of Engineering', caption: 'Campus life at SECE' }
    images: [],
  },
};
