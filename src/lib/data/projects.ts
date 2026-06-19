export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  timeline: string;
  techStack: string[];
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  technicalDecisions: string[];
  challenges: { challenge: string; solution: string }[];
  lessonsLearned: string[];
  screenshots: { title: string; description: string }[];
  github?: ProjectLink;
  live?: ProjectLink;
};

export const projects: Project[] = [
  {
    slug: 'elite-tee-times',
    title: 'Elite Tee Times',
    subtitle: 'A product-focused golf tee time discovery and booking experience.',
    role: 'Full-stack product developer',
    timeline: 'Ongoing product project',
    techStack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'API Design', 'UX/UI'],
    overview:
      'Elite Tee Times is an ongoing product project focused on helping golfers find, compare, and act on tee time opportunities through a clear and efficient user experience.',
    problem:
      'Golfers often need to compare availability, course quality, timing, and price across fragmented sources. The product needs to make that decision faster without overwhelming users.',
    solution:
      'The first phase centers on a responsive frontend architecture, reusable search and listing patterns, and a workflow that can later connect to live availability data.',
    keyFeatures: [
      'Search-friendly tee time browsing experience',
      'Course and tee time comparison patterns',
      'Mobile-first layouts for quick decisions',
      'Reusable project architecture for future API integration'
    ],
    technicalDecisions: [
      'Structured the UI around static data first so backend services can be added later',
      'Prioritized reusable listing and detail components',
      'Kept user flows short for mobile users checking availability on the go'
    ],
    challenges: [
      {
        challenge: 'Planning for dynamic availability without overbuilding the first phase.',
        solution:
          'Separated content, layout, and interaction patterns so real availability data can replace static records later.'
      }
    ],
    lessonsLearned: [
      'Product work benefits from clear boundaries between prototype, MVP, and future platform concerns.',
      'A focused workflow can make complex comparison data feel approachable.'
    ],
    screenshots: [
      {
        title: 'Tee time search',
        description: 'Placeholder for search, filtering, and course availability screenshots.'
      },
      {
        title: 'Course detail',
        description: 'Placeholder for a detail view showing course information and available times.'
      }
    ],
    github: { label: 'GitHub placeholder', url: 'https://github.com/' },
    live: { label: 'Live demo placeholder', url: 'https://example.com' }
  },
  {
    slug: 'uvu-capstone-scheduling-tool',
    title: 'UVU Capstone Scheduling Tool',
    subtitle: 'A scheduling system concept for coordinating academic capstone workflows.',
    role: 'Capstone developer and UX collaborator',
    timeline: 'Utah Valley University capstone',
    techStack: ['TypeScript', 'Frontend Engineering', 'UX Research', 'Scheduling Logic'],
    overview:
      'A capstone project built around the practical problem of coordinating students, faculty, availability, and presentation logistics.',
    problem:
      'Capstone scheduling can involve many constraints, stakeholders, and time windows. Manual coordination is slow and error-prone.',
    solution:
      'The tool emphasized structured scheduling flows, clear stakeholder views, and interface patterns that reduce ambiguity around times, roles, and conflicts.',
    keyFeatures: [
      'Availability-centered scheduling flow',
      'Stakeholder-oriented views',
      'Conflict-aware planning concepts',
      'Clear status and coordination patterns'
    ],
    technicalDecisions: [
      'Modeled scheduling data around people, availability, rooms, and time blocks',
      'Used simple UI states to make complex coordination easier to scan',
      'Focused on maintainable frontend logic for capstone demo requirements'
    ],
    challenges: [
      {
        challenge: 'Representing scheduling constraints without making the interface feel heavy.',
        solution:
          'Grouped information by decision point and used progressive detail instead of showing every constraint at once.'
      }
    ],
    lessonsLearned: [
      'Workflow tools need strong information hierarchy as much as they need correct data.',
      'Academic projects are strongest when the demo maps directly to a real pain point.'
    ],
    screenshots: [
      {
        title: 'Scheduling dashboard',
        description: 'Placeholder for a dashboard view of capstone scheduling activity.'
      },
      {
        title: 'Availability flow',
        description: 'Placeholder for availability entry and schedule review screens.'
      }
    ],
    github: { label: 'GitHub placeholder', url: 'https://github.com/' }
  },
  {
    slug: 'desert-focus-productions',
    title: 'Desert Focus Productions',
    subtitle: 'A client-facing web presence for a creative production business.',
    role: 'Freelance web developer',
    timeline: 'Client project',
    techStack: ['Web Design', 'Responsive CSS', 'Content Strategy', 'UX/UI'],
    overview:
      'A professional website project for a production brand, balancing visual credibility with practical service information and clear contact paths.',
    problem:
      'Creative businesses need to show quality quickly while still making services, proof, and contact options easy to understand.',
    solution:
      'The site direction focuses on a clean brand presentation, responsive layouts, project/service sections, and straightforward conversion paths.',
    keyFeatures: [
      'Responsive marketing pages',
      'Service and portfolio presentation',
      'Contact-focused calls to action',
      'Visual placeholders for media and production work'
    ],
    technicalDecisions: [
      'Kept the structure content-first so project media can be updated easily',
      'Used reusable section patterns for services, proof, and calls to action',
      'Prioritized fast-loading layouts and accessible navigation'
    ],
    challenges: [
      {
        challenge: 'Balancing strong visuals with a site that remains easy to maintain.',
        solution:
          'Created repeatable content sections and media placeholders that can grow with the client portfolio.'
      }
    ],
    lessonsLearned: [
      'Client work rewards clear communication and maintainable content structures.',
      'Strong brand presentation still needs practical user paths.'
    ],
    screenshots: [
      {
        title: 'Homepage concept',
        description: 'Placeholder for the production brand homepage.'
      },
      {
        title: 'Portfolio section',
        description: 'Placeholder for featured production work and service details.'
      }
    ],
    live: { label: 'Live site placeholder', url: 'https://example.com' }
  },
  {
    slug: 'next-play-nation',
    title: 'Next Play Nation',
    subtitle: 'A sports media and community platform concept.',
    role: 'Frontend developer and product builder',
    timeline: 'Independent project',
    techStack: ['SvelteKit', 'TypeScript', 'Content Modeling', 'Responsive UI'],
    overview:
      'Next Play Nation explores a sports-focused product experience for publishing, organizing, and engaging with athlete or team-centered content.',
    problem:
      'Sports communities need timely content and simple navigation across teams, stories, media, and updates.',
    solution:
      'The project frames content around reusable card systems, topic pages, and responsive layouts that can later connect to a CMS or publishing backend.',
    keyFeatures: [
      'Content card system',
      'Team and topic page concepts',
      'Mobile-first media layout',
      'CMS-ready content architecture'
    ],
    technicalDecisions: [
      'Separated content data from presentation components',
      'Designed repeatable article and feature patterns',
      'Kept the platform frontend-only for early validation'
    ],
    challenges: [
      {
        challenge: 'Designing for frequent content updates before choosing a backend.',
        solution:
          'Used static content models that mirror the shape of future CMS records.'
      }
    ],
    lessonsLearned: [
      'Editorial products need reusable content primitives early.',
      'A strong card and taxonomy system makes future scale easier.'
    ],
    screenshots: [
      {
        title: 'Content feed',
        description: 'Placeholder for sports story cards and featured content.'
      },
      {
        title: 'Topic page',
        description: 'Placeholder for team, athlete, or topic landing pages.'
      }
    ],
    github: { label: 'GitHub placeholder', url: 'https://github.com/' }
  },
  {
    slug: 'gbcs-group',
    title: 'GBCS Group',
    subtitle: 'Professional software and web work in a business environment.',
    role: 'Intern / software contributor',
    timeline: 'Professional experience',
    techStack: ['Web Development', 'Backend/API Work', 'Team Collaboration', 'Business Systems'],
    overview:
      'GBCS Group represents professional development experience contributing to business-focused software, web, and technical workflows.',
    problem:
      'Business software often requires dependable implementation, maintainable code, and careful alignment with existing processes.',
    solution:
      'Work centered on practical engineering tasks, communication, and building within real organizational constraints.',
    keyFeatures: [
      'Business-focused software support',
      'Frontend and backend development exposure',
      'Professional team collaboration',
      'Maintainability-minded implementation'
    ],
    technicalDecisions: [
      'Followed existing project conventions and business requirements',
      'Balanced implementation work with maintainability',
      'Communicated tradeoffs in a professional development setting'
    ],
    challenges: [
      {
        challenge: 'Learning and contributing inside an existing professional codebase.',
        solution:
          'Focused on reading patterns first, making scoped changes, and asking targeted questions when requirements needed clarification.'
      }
    ],
    lessonsLearned: [
      'Professional engineering is as much about communication and context as code.',
      'Small, reliable improvements compound in business systems.'
    ],
    screenshots: [
      {
        title: 'Professional work placeholder',
        description: 'Placeholder for approved screenshots or sanitized workflow visuals.'
      }
    ]
  }
];

export const featuredProjects = projects.slice(0, 3);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
