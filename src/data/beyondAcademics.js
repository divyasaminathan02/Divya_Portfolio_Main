/**
 * Beyond Academics — Personal Editorial Journal Data
 * -------------------------------------------------------------------------
 * Asset folders:
 *   public/assets/beyond-academics/
 *     chess/
 *     art/
 *     mentoring/
 *     speakers-club/images/
 *     speakers-club/videos/
 *
 * Add unlimited images or videos simply by placing files in the matching
 * folder and appending entries to the arrays below.
 */

export const BEYOND_ACADEMICS = {
  chess: {
    chapter: 'I',
    eyebrow: 'BEYOND CODE — THE STRATEGIC MIND',
    heading: 'A GAME OF STRATEGY',
    roleLabel: 'State-Level Chess Player',
    description:
      'Chess has shaped the way I think beyond the board. It has strengthened my strategic thinking, patience, analytical reasoning and ability to evaluate multiple possibilities before making a move.',
    traits: ['Strategic Thinking', 'Patience', 'Analytical Reasoning'],
    // Drop chess or tournament photographs into public/assets/beyond-academics/chess/
    images: [],
  },

  art: {
    chapter: 'II',
    eyebrow: 'ART & CREATIVE EXPRESSION',
    heading: 'CREATIVITY BEYOND TECHNOLOGY',
    roleLabel: 'Portrait Artist & Sketching',
    description:
      'Alongside engineering and problem-solving, I enjoy expressing creativity through art, especially portrait drawing.',
    // Unlimited artwork entries — captions are optional and only displayed when provided
    images: [
      {
        src: '/assets/beyond-academics/art/artwork-1.jpg',
        alt: 'Original hand-drawn portrait sketch by Sri Divya Dharshini V S',
        caption: null,
        orientation: 'portrait',
      },
      {
        src: '/assets/beyond-academics/art/artwork-2.png',
        alt: 'Original hand-drawn charcoal figure artwork by Sri Divya Dharshini V S',
        caption: null,
        orientation: 'landscape',
      },
      {
        src: '/assets/beyond-academics/art/artwork-3.jpg',
        alt: 'Original hand-drawn monochrome house and landscape sketch by Sri Divya Dharshini V S',
        caption: null,
        orientation: 'landscape',
      },
    ],
  },

  mentoring: {
    chapter: 'III',
    eyebrow: 'STUDENT MENTORING',
    heading: 'LEARNING TOGETHER. GROWING TOGETHER.',
    roleLabel: 'Student Mentor · First-Year Students',
    description:
      'Mentoring first-year students has given me an opportunity to share knowledge, support their learning journey and contribute to a collaborative academic environment.',
    images: [
      {
        src: '/assets/beyond-academics/mentoring/mentoring-session-1.jpg',
        alt: 'Mentoring session with first-year engineering students in computer lab',
        caption: null,
      },
      {
        src: '/assets/beyond-academics/mentoring/mentoring-session-2.jpg',
        alt: 'Guiding first-year students during collaborative lab mentoring session',
        caption: null,
      },
    ],
  },

  speakersClub: {
    chapter: 'IV',
    eyebrow: 'SPEAKERS CLUB',
    heading: 'THE CONFIDENCE TO COMMUNICATE',
    roleLabel: 'Speakers Club Participant',
    description:
      'Being part of Speakers Club has helped me explore communication, expression and confidence beyond technical environments.',
    // Add event photos to public/assets/beyond-academics/speakers-club/images/
    images: [],
    // Add real speech videos (.mp4 / .webm) to public/assets/beyond-academics/speakers-club/videos/
    // Example: { title: 'Stage Talk', src: '/assets/beyond-academics/speakers-club/videos/talk.mp4', poster: null, caption: '' }
    videos: [],
  },
};
