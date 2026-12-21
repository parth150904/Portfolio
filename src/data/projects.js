export const projects = [
  {
    id: 'what-the-menu',
    title: 'QR Restaurant Ordering System (WhatTheMenu)',
    category: 'Full-Stack Web App',
    status: 'Live Project',
    statusTone: 'lime',
    shortDescription:
      'A QR-based food ordering web application allowing guests to browse digital menus and place restaurant orders seamlessly.',
    summary:
      'WhatTheMenu brings QR-based menu discovery and restaurant ordering onto the web—giving diners quick menu access via QR code and providing a structured full-stack foundation for menu and order workflows.',
    technologies: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'Live web deployment hosted on Vercel for direct menu & ordering walkthrough',
      'Open source repository available on GitHub for code review',
      'Structured frontend-to-backend flow built around restaurant ordering needs',
    ],
    previewType: 'qr-ordering',
    previewAlt:
      'Architectural interface preview of WhatTheMenu QR Restaurant Ordering System showing a mobile QR menu card and order queue layout.',
    liveUrl: 'https://whats-on-the-menu.vercel.app/',
    sourceUrl: 'https://github.com/codifires/WhatTheMenu',
  },
  {
    id: 'ai-sharing-platform',
    title: 'AI Sharing Platform',
    category: 'AI & Community Platform',
    status: 'In Development',
    statusTone: 'purple',
    shortDescription:
      'A discovery and sharing space being built for organizing AI prompts, workflows, and practical tool setups.',
    summary:
      'Built around making useful AI workflows easy to browse, categorize, and reuse. Focuses on clean card-based discovery, structured prompt metadata, and fast filtering across use cases.',
    technologies: ['React', 'JavaScript', 'Node.js', 'REST APIs', 'AI Workflows'],
    highlights: [
      'Categorized prompt and workflow cards with copy-ready structure',
      'Tag-based filtering and clean reading layout for technical descriptions',
      'Modular frontend architecture prepared for API-backed submissions',
    ],
    previewType: 'ai-sharing',
    previewAlt:
      'Interface preview of the AI Sharing Platform showing categorized AI prompt cards and discovery filters.',
    liveUrl: '',
    sourceUrl: '',
  },
  {
    id: 'smart-auction-india',
    title: 'Smart Auction India',
    category: 'Full-Stack Web Platform',
    status: 'In Development',
    statusTone: 'blue',
    shortDescription:
      'An online auction platform project focused on structured item listings and bidding workflows.',
    summary:
      'Currently in active development to explore clean auction listing flows, structured bid state handling, and clear buyer-seller interface design using full-stack JavaScript technologies.',
    technologies: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'Structured catalog and auction item card layout',
      'Bid workflow and listing state architecture currently in development',
      'Public demo and repository links will be published once ready for review',
    ],
    previewType: 'smart-auction',
    previewAlt:
      'Architectural interface preview of Smart Auction India showing structured auction listing cards and bid state controls.',
    liveUrl: '',
    sourceUrl: '',
  },
  {
    id: 'ai-voiceover-concept',
    title: 'AI Voiceover Concept',
    category: 'AI Audio Prototype',
    status: 'Concept',
    statusTone: 'neutral',
    shortDescription:
      'An early-stage concept exploring script-to-speech pacing, voice profile selection, and timeline cues.',
    summary:
      'A product concept focused on bridging written scripts with synthesized narration controls—allowing creators to preview tone parameters, pacing breaks, and segment timing.',
    technologies: ['React', 'Web Audio API', 'TTS APIs', 'JavaScript'],
    highlights: [
      'Script editor concept paired with segment-level tone and speed controls',
      'Visual waveform and cue-marker layout for timing adjustments',
      'Concept-stage exploration of AI audio UX and API integration',
    ],
    previewType: 'ai-voiceover',
    previewAlt:
      'Concept preview of the AI Voiceover interface displaying script blocks, voice controls, and an audio timeline.',
    liveUrl: '',
    sourceUrl: '',
  },
];
