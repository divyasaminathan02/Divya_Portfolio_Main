/**
 * Hackathons, Competitions & Achievements Data
 * -------------------------------------------------------------------------
 * Supports unlimited photographs, certificates, posters, screenshots, and
 * video recordings per event without modifying any UI components.
 *
 * Asset directories:
 *   public/assets/hackathons/
 *     odoo-2026/ | fintech-esummit/ | guidewire-devtrails/ | amazon-ml/
 *     msme-neuroband/ | freshathon/ | xenathon/ | flipkart/ | adobe/ | other/
 */

export const HACKATHONS_SECTION_META = {
  eyebrow: 'COMPETITIONS / INNOVATION / COLLABORATION',
  mainHeading: 'BEYOND THE CLASSROOM',
  secondaryHeading: 'HACKATHONS & ACHIEVEMENTS',
  introduction:
    'Every challenge has been an opportunity to explore new ideas, collaborate with different minds and turn possibilities into practical solutions. These experiences have shaped the way I approach engineering, innovation and problem-solving.',
};

export const HACKATHONS = [
  /* =========================================================================
     01 — ODOO HACKATHON 2026 (FEATURED EVENT)
     ========================================================================= */
  {
    id: 'odoo-2026',
    index: '01',
    tier: 'featured',
    title: 'Odoo Hackathon 2026',
    organizer: 'Odoo Global Enterprise, Gujarat',
    recognition: 'Top 100 Finalists',
    duration: '36 Hours',
    location: 'Gujarat',
    year: '2026',
    team: 'Participated with three teammates',
    projectName: null,
    ctaLabel: 'Explore Experience',
    folderHint: 'public/assets/hackathons/odoo-2026/',
    summary:
      'An intensive 36-hour hackathon that brought together innovation, teamwork and rapid problem-solving. Alongside three teammates, I participated in this experience and reached the Top 100 finalists.',
    highlights: [
      '36-hour continuous collaborative engineering challenge',
      'Recognized among the Top 100 finalists',
      'Collaborated closely alongside three teammates throughout the build',
      'On-site Gujarat hackathon experience with Odoo Global Enterprise',
    ],
    certificate: {
      src: '/assets/hackathons/odoo-2026/odoo-certificate-laptop.jpg',
      type: 'image',
      title: 'Odoo Hackathon 2026 — Certificate of Participation',
    },
    images: [
      {
        src: '/assets/hackathons/odoo-2026/odoo-team-working.jpg',
        alt: 'Team working on laptops during Odoo Hackathon 2026 in Gandhinagar, Gujarat',
        caption: 'Deep in focus — collaborating side-by-side during the 36-hour Odoo Hackathon in Gujarat.',
      },
      {
        src: '/assets/hackathons/odoo-2026/odoo-gujarat-selfie.jpg',
        alt: 'Gujarat experience selfie with teammates at Odoo Hackathon 2026',
        caption: 'Gujarat hackathon journey with teammates in Gandhinagar.',
      },
      {
        src: '/assets/hackathons/odoo-2026/odoo-certificate-laptop.jpg',
        alt: 'Odoo Hackathon 2026 Certificate of Participation alongside laptop workspace',
        caption: 'Certificate of Participation from Odoo Hackathon 2026 resting beside our development workspace.',
      },
    ],
    videos: [],
  },

  /* =========================================================================
     02 — NATIONAL E-SUMMIT — FINTECH HACKATHON (STAGE PRESENTATION FEATURE)
     ========================================================================= */
  {
    id: 'fintech-esummit',
    index: '02',
    tier: 'presentation',
    title: 'National E-Summit — FinTech Hackathon',
    organizer: 'PSG Institute of Technology, Coimbatore',
    recognition: 'Business Idea Pitching Competition',
    duration: 'National Event',
    location: 'Coimbatore, Tamil Nadu',
    year: '2026',
    team: 'FinSight AI Pitch Team',
    projectName: 'FinSight AI',
    ctaLabel: 'Explore Presentation',
    folderHint: 'public/assets/hackathons/fintech-esummit/',
    summary:
      'An opportunity to take an AI-powered financial intelligence idea beyond the development environment and present it on a national-level platform. We participated with FinSight AI and presented our concept through the business idea pitching competition.',
    highlights: [
      'National E-Summit participation in the FinTech Hackathon track',
      'Presented FinSight AI — an AI-powered financial intelligence concept for NBFCs',
      'Delivered the concept on stage in the business idea pitching competition',
      'Translated technical AI architecture into clear business communication',
    ],
    certificate: {
      src: '/assets/hackathons/fintech-esummit/psg-esummit-certificate.jpg',
      type: 'image',
      title: "E-Summit'26 — FinTech Hackathon Certificate of Participation",
    },
    images: [
      {
        src: '/assets/hackathons/fintech-esummit/psg-stage-presentation.jpg',
        alt: 'Presenting FinSight AI on stage at the National Level FinTech Hackathon with projector in background',
        caption: 'On stage presenting FinSight AI during the National-Level FinTech Hackathon Business Idea Pitching Competition.',
      },
      {
        src: '/assets/hackathons/fintech-esummit/psg-esummit-certificate.jpg',
        alt: "E-Summit'26 FinTech Hackathon Participation Certificate",
        caption: "Certificate of Participation for the FinTech Hackathon at E-Summit'26.",
      },
    ],
    videos: [],
  },

  /* =========================================================================
     03 — GUIDEWIRE DEVTRAILS UNIVERSITY HACKATHON 2026
     ========================================================================= */
  {
    id: 'guidewire-devtrails',
    index: '03',
    tier: 'guidewire',
    title: 'Guidewire DEVTrails University Hackathon 2026',
    organizer: 'Guidewire, EY and National Insurance Academy',
    recognition: 'Certificate of Participation',
    duration: 'Multi-Phase Track',
    location: 'University Hackathon · India',
    year: '2026',
    team: 'Team Bytesblaze',
    projectName: null,
    ctaLabel: 'Explore Journey',
    folderHint: 'public/assets/hackathons/guidewire-devtrails/',
    summary:
      'Participated in the Guidewire DEVTrails University Hackathon 2026 hosted in partnership with Guidewire, EY, and the National Insurance Academy — progressing through the Seed, Scale, and Soar phases.',
    highlights: [
      'Hosted in partnership with Guidewire, EY, and National Insurance Academy',
      'Awarded Certificate of Participation',
      'Completed Seed (March 20), Scale (April 4), and Soar (April 17) phase milestones',
    ],
    progressSnapshot: {
      disclaimer:
        'Historical progress snapshot captured from the uploaded DEVTrails dashboard — presented accurately as recorded at snapshot time, not as a claim of Gold or Diamond tier attainment.',
      phases: [
        { name: 'Seed', date: 'March 20', completed: true },
        { name: 'Scale', date: 'April 4', completed: true },
        { name: 'Soar', date: 'April 17', completed: true },
      ],
      currentPoints: '1,31,000',
      targetPoints: '1,71,951',
      remainingPoints: '40,951',
      progressPercent: Math.round((131000 / 171951) * 100),
      nextMilestone: 'Diamond Tier at 1,71,951 points',
    },
    certificate: {
      src: '/assets/hackathons/guidewire-devtrails/guidewire-certificate.jpg',
      type: 'image',
      title: 'Guidewire DEVTrails University Hackathon 2026 — Certificate of Participation',
    },
    images: [
      {
        src: '/assets/hackathons/guidewire-devtrails/guidewire-progress-dashboard.png',
        alt: 'Guidewire DEVTrails progress dashboard screenshot showing Seed, Scale, and Soar milestones',
        caption: 'Historical progress dashboard snapshot showing completed Seed, Scale, and Soar phases (1,31,000 / 1,71,951 points).',
      },
      {
        src: '/assets/hackathons/guidewire-devtrails/guidewire-certificate.jpg',
        alt: 'Guidewire DEVTrails University Hackathon 2026 Certificate of Participation',
        caption: 'Official Certificate of Participation presented by Guidewire, EY, and the National Insurance Academy.',
      },
    ],
    videos: [],
  },

  /* =========================================================================
     04 — AMAZON ML CHALLENGE
     ========================================================================= */
  {
    id: 'amazon-ml',
    index: '04',
    tier: 'sprint',
    title: 'Amazon ML Challenge',
    organizer: 'Amazon',
    recognition: '72-Hour Challenge Participant',
    duration: '72 Hours',
    durationSub: '3 Days',
    location: 'National Online Challenge',
    year: '2025',
    team: null,
    projectName: null,
    ctaLabel: 'View Details',
    folderHint: 'public/assets/hackathons/amazon-ml/',
    summary:
      'Participated in a 72-hour machine learning challenge that offered an opportunity to engage with problem-solving and machine learning in a competitive environment.',
    highlights: [
      '72 hours (3 days) of continuous competitive machine learning problem-solving',
      'Hands-on exposure to applied data and modeling challenges under time constraints',
    ],
    certificate: null,
    images: [],
    videos: [],
  },

  /* =========================================================================
     05 — MSME IDEA HACKATHON — NEUROBAND
     ========================================================================= */
  {
    id: 'msme-neuroband',
    index: '05',
    tier: 'innovation',
    title: 'MSME Idea Hackathon',
    organizer: 'MSME Innovation Track',
    recognition: 'Project Recommended',
    duration: 'Idea Hackathon',
    location: 'India',
    year: '2025',
    team: null,
    projectName: 'Neuroband — The Silent Communication Helmet',
    ctaLabel: 'View Concept',
    folderHint: 'public/assets/hackathons/msme-neuroband/',
    summary:
      'Participated in the MSME Idea Hackathon with Neuroband, a concept focused on silent communication through an innovative helmet-based solution.',
    highlights: [
      'Concept: Neuroband — The Silent Communication Helmet',
      'Project Recommended recognition as recorded in resume',
      'Presented as a proposed assistive innovation concept (not a deployed commercial product)',
    ],
    certificate: null,
    images: [],
    videos: [],
  },

  /* =========================================================================
     06 — FRESHATHON — VOLTSHARE
     ========================================================================= */
  {
    id: 'freshathon',
    index: '06',
    tier: 'finalist',
    title: 'Freshathon',
    organizer: 'Sri Eshwar College of Engineering',
    recognition: 'Finalist',
    duration: 'Hackathon',
    location: 'Coimbatore',
    year: '2025',
    team: null,
    projectName: 'Voltshare — Airbnb for E-Vehicles',
    ctaLabel: 'View Details',
    folderHint: 'public/assets/hackathons/freshathon/',
    summary:
      'Participated in Freshathon with Voltshare, an idea exploring a shared-access model for electric vehicle resources.',
    highlights: [
      'Selected as a Finalist in Freshathon (2025)',
      'Project concept: Voltshare — Airbnb for E-Vehicles',
    ],
    certificate: null,
    images: [],
    videos: [],
  },

  /* =========================================================================
     07 — XENATHON — AI-ENABLED STREET SAFETY SYSTEM
     ========================================================================= */
  {
    id: 'xenathon',
    index: '07',
    tier: 'finalist',
    title: 'Xenathon',
    organizer: 'Xenathon Hackathon',
    recognition: 'Finalist',
    duration: 'Hackathon',
    location: 'Coimbatore',
    year: '2026',
    team: null,
    projectName: 'AI-Enabled Street Safety System',
    ctaLabel: 'View Details',
    folderHint: 'public/assets/hackathons/xenathon/',
    summary:
      'Developed and presented an AI-enabled street safety concept focused on exploring how intelligent technology can support safer urban environments.',
    highlights: [
      'Selected as a Finalist in Xenathon (2026)',
      'Presented the AI-Enabled Street Safety System concept',
    ],
    certificate: null,
    images: [],
    videos: [],
  },

  /* =========================================================================
     08 — FLIPKART (SELECTION MILESTONE)
     ========================================================================= */
  {
    id: 'flipkart',
    index: '08',
    tier: 'selection',
    title: 'Flipkart',
    organizer: 'Flipkart Engineering Track',
    recognition: 'Selected for the First Round',
    duration: 'Selection Milestone',
    location: 'National Track',
    year: '2025–2026',
    team: null,
    projectName: null,
    ctaLabel: 'View Milestone',
    folderHint: 'public/assets/hackathons/flipkart/',
    summary:
      'Cleared initial screening and was selected for the first round of Flipkart’s competitive student engineering track.',
    highlights: [
      'Selected for the first round',
      'Presented accurately as a selection milestone',
    ],
    certificate: null,
    images: [],
    videos: [],
  },

  /* =========================================================================
     09 — ADOBE (SELECTION MILESTONE + UPLOADED CERTIFICATE)
     ========================================================================= */
  {
    id: 'adobe',
    index: '09',
    tier: 'selection',
    title: 'Adobe',
    organizer: 'Adobe University Hackathon (via Unstop)',
    recognition: 'Selected for the First Round',
    duration: 'Selection Milestone',
    location: 'National Track',
    year: '2026',
    team: null,
    projectName: null,
    ctaLabel: 'View Proof',
    folderHint: 'public/assets/hackathons/adobe/',
    summary:
      'Selected for the first round and participated in the Adobe University Hackathon organized by Adobe (9th August 2026).',
    highlights: [
      'Selected for the first round',
      'Verified Certificate of Participation — Adobe University Hackathon (9th August 2026)',
    ],
    certificate: {
      src: '/assets/hackathons/adobe/adobe-hackathon-certificate.jpg',
      type: 'image',
      title: 'Adobe University Hackathon — Certificate of Participation',
    },
    images: [
      {
        src: '/assets/hackathons/adobe/adobe-hackathon-certificate.jpg',
        alt: 'Adobe University Hackathon Certificate of Participation',
        caption: 'Official Certificate of Participation — Adobe University Hackathon (9th August 2026).',
      },
    ],
    videos: [],
  },
];
