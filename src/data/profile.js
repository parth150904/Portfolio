/**
 * Converts a Google Drive share URL into a direct file download URL when possible.
 * Returns empty string for empty inputs and preserves other valid URLs unchanged.
 */
export function toDirectDownloadUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  const filePathMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (filePathMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${filePathMatch[1]}`;
  }

  const openIdMatch = trimmed.match(/drive\.google\.com\/open\?id=([^&#]+)/i);
  if (openIdMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${openIdMatch[1]}`;
  }

  return trimmed;
}

const RAW_RESUME_URL =
  'https://drive.google.com/file/d/1ZsLm_LoiQDNB-DIJwLTSoJJKok_fz-vA/view?usp=sharing';

/**
 * Centralized personal profile, bio, education, strengths, and verified links for Parth Patel.
 * Update missing contact/profile URLs here; all UI sections consume this single source of truth.
 */
export const profile = {
  name: 'Parth Patel',
  brandMark: 'PP',
  shortRole: 'Full-Stack & AI',
  heroBadge: 'Full-Stack Developer',
  positioning: 'Full-Stack Developer | AI Application Builder',
  heroHeadline: {
    prefix: 'I build',
    highlight: 'useful',
    suffix: 'digital products.',
  },
  heroSummary:
    'Computer Engineering developer focused on full-stack web apps, API integration, and practical AI-powered applications.',
  bio: {
    heading: 'Computer Engineering & Practical Building',
    intro:
      'I am a Computer Engineering graduate/student from Silver Oak University, Ahmedabad, interested in Full-Stack Development and AI Application Development.',
    paragraphs: [
      'I enjoy building practical web applications, integrating APIs, working across frontend and backend functionality, and using AI tools to develop useful digital products.',
      'My focus is on writing clean, maintainable code, testing features carefully, and representing each project accurately at its real stage of development.',
    ],
  },
  education: {
    college: 'Silver Oak University, Ahmedabad',
    degree: 'Computer Engineering',
    experienceLevel: 'Fresher',
  },
  location: 'Ahmedabad, Gujarat, India',
  availability:
    'Fresher · Open to suitable Full-Stack Developer and AI Application Developer opportunities',
  strengths: [
    'React and JavaScript',
    'Node.js and Express.js',
    'MongoDB',
    'Frontend-to-backend API integration',
    'AI application development',
    'Practical problem-solving and application testing',
  ],
  /**
   * Direct personal contact & profile links.
   * Keep href empty until verified so no placeholder links ship to production.
   */
  directLinks: [
    {
      id: 'email',
      label: 'Email',
      value: 'patelparth15504@gmail.com',
      href: 'mailto:patelparth15504@gmail.com',
      pendingText: '',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/parth150904',
      href: 'https://github.com/parth150904',
      pendingText: '',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/patelparth1509',
      href: 'https://www.linkedin.com/in/patelparth1509/',
      pendingText: '',
    },
    {
      id: 'resume',
      label: 'Resume',
      value: RAW_RESUME_URL ? 'Download Resume (PDF)' : '',
      href: toDirectDownloadUrl(RAW_RESUME_URL),
      isDownload: true,
      pendingText: 'Google Drive resume link ready to be added',
    },
  ],
};
