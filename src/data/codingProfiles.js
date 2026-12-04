/**
 * Coding Profiles Data (Single Source of Truth from Latest Resume)
 * -------------------------------------------------------------------------
 * Update numbers or add profile screenshots inside:
 *   public/assets/beyond-academics/coding/leetcode/
 *   public/assets/beyond-academics/coding/skillrack/
 *   public/assets/beyond-academics/coding/hackerrank/
 *
 * Visit Profile links render ONLY when a real `profileUrl` is provided.
 */

export const CODING_SECTION_META = {
  eyebrow: 'THINK. SOLVE. REPEAT.',
  heading: 'MY PROBLEM-SOLVING JOURNEY',
  introduction:
    'Consistency, curiosity and logical thinking drive my approach to problem-solving. Through coding platforms and competitive programming, I continuously challenge myself to improve my fundamentals and think more efficiently.',
};

export const CODING_PROFILES = {
  leetcode: {
    id: 'leetcode',
    index: '01',
    platform: 'LeetCode',
    handle: 'Sri_Divya_Dharshini',
    targetNumber: 250,
    suffix: '+',
    metricLabel: 'Problems Solved',
    secondaryLabel: 'Global Ranking',
    secondaryValue: '623,554',
    profileUrl: 'https://leetcode.com/u/Sri_Divya_Dharshini/',
    // Add optional profile screenshot(s) in public/assets/beyond-academics/coding/leetcode/
    images: [],
  },
  skillrack: {
    id: 'skillrack',
    index: '02',
    platform: 'Skillrack',
    handle: 'Resume Record',
    targetNumber: 1200,
    suffix: '+',
    metricLabel: 'Problems Solved',
    secondaryLabel: 'Global Rating',
    secondaryValue: '5,79,784',
    // Only set when an actual Skillrack URL is supplied
    profileUrl: null,
    images: [],
  },
  hackerrank: {
    id: 'hackerrank',
    index: '03',
    platform: 'HackerRank',
    handle: 'sridivyadharshi2',
    achievements: [
      { language: 'C Language', stars: 2 },
      { language: 'SQL', stars: 2 },
    ],
    profileUrl: 'https://www.hackerrank.com/profile/sridivyadharshi2',
    images: [],
  },
};
