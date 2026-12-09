export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectMedia = {
  type: 'image' | 'video' | 'diagram';
  src?: string;
  title: string;
  description?: string;
  alt?: string;
};

export type ProjectChallenge = {
  challenge: string;
  solution: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
  media?: ProjectMedia;
};

export type ProjectMetric = {
  label: string;
  value: string;
  description?: string;
};

export type Project = {
  // Identity
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  timeline: string;

  // Portfolio organization
  featured: boolean;
  featuredOrder?: number;

  // Technologies
  techStack: string[];

  // Hero / card presentation
  thumbnail?: string;
  heroImage?: string;

  // Core case study
  overview: string;
  context?: string;
  problem: string;
  solution: string;

  // What I specifically contributed
  responsibilities?: string[];

  // Product / design process
  discovery?: string[];
  designProcess?: string[];

  // Technical case study
  architecture?: {
    summary: string;
    decisions?: string[];
    technologies?: string[];
    diagram?: ProjectMedia;
  };

  // Major features
  keyFeatures?: ProjectFeature[];
  // {
  //   title: 'Configurable Tee Time Watches',
  //   description:
  //     'Users can define a course, date range, preferred time window, party size, price range, holes, and transportation preference.'
  // }

  // Problems encountered during development
  challenges?: ProjectChallenge[];

  // Outcome / impact
  results?: {
    summary: string;
    metrics?: ProjectMetric[];
  };

  // Reflection
  lessonsLearned?: string[];

  // Visuals
  media?: ProjectMedia[];
  // {
  //   type: 'image',
  //   src: '/projects/elite-tee-times/search.png',
  //   title: 'Course Search',
  //   description: '...',
  //   alt: 'Elite Tee Times course search screen'
  // }
  // or
  // {
  //   type: 'diagram',
  //   src: '/projects/elite-tee-times/architecture.svg',
  //   title: 'System Architecture'
  // }
  // or 
  // {
  //   type: 'video',
  //   src: '/projects/elite-tee-times/demo.mp4',
  //   title: 'Watch Creation Flow'
  // }

  // External links
  github?: ProjectLink;
  live?: ProjectLink;
};

export const projects: Project[] = [
  // ------------------------------------------------------- Elite Tee Times -------------------------------------------------------
  {
    slug: 'elite-tee-times',
    title: 'Elite Tee Times',
    subtitle: 'A mobile-first platform that identifies golf course tee times matching user preferences and enables fast, one-tap booking confirmation.',
    role: 'Full-Stack Mobile Developer',
    timeline: `November 2025 – <a class="text-ocean" href="/work">Present</a>`,

    featured: true,
    featuredOrder: 1,

    techStack: [
      'React Native',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Prisma'
    ],

    thumbnail: '/projects/elite-tee-times/ett-thumbnail.png',
    heroImage: '/projects/elite-tee-times/ett-hero.png',

    overview: 
      `Elite Tee Times is a mobile-first platform designed to help golfers find tee times that fit their preferences without repeatedly searching for 
      availability. Users create personalized watches based on criteria such as course, date, time, price, and group size, and the system evaluates 
      available tee times to surface relevant matches. The platform is being developed around a semi-automated booking experience, where matching 
      opportunities are prepared for quick review and confirmation while the golfer retains control over the final booking.`,

    context:
      `Elite Tee Times began as a client project for a golf-focused mobile product concept. Working directly with the stakeholder, I have been responsible 
      for translating the initial product vision into a functional application—from planning user flows and interface designs to developing the React Native 
      frontend, NestJS API, database architecture, and core matching system. The project is being developed iteratively, with features designed, implemented, 
      and tested as the product moves toward live tee time integrations and a production-ready release.`,

    problem:
      `Finding a desirable tee time can be a manual and time-sensitive process. Traditional booking flows require golfers to actively search available courses 
      and filter through dates, times, pricing, and other constraints to find an option that fits their needs. When availability changes or a preferred time is 
      unavailable, the burden remains on the golfer to check again. Elite Tee Times was designed to shift that process from repeated manual searching to a proactive 
      system that can watch for opportunities based on each golfer’s preferences.`,

    solution:
      `Elite Tee Times uses a watch-based system that allows golfers to define what they are looking for instead of repeatedly searching for it. Users create 
      personalized watches using criteria such as course, date range, time window, price, group size, holes, and transportation preference. The backend evaluates 
      available tee time data against those criteria and generates relevant matches for the user. The current implementation uses seeded and test tee time data to 
      develop and validate this workflow, with the system designed to eventually monitor live availability, notify users when matches appear, and prepare booking-ready 
      opportunities for quick user confirmation.`,

    responsibilities: [
      'Translate stakeholder requirements into product flows, technical requirements, and implementation plans',
      'Design and develop the cross-platform mobile experience with React Native and TypeScript',
      'Build and maintain the NestJS REST API, including watches, courses, tee times, matches, rounds, and user features',
      'Design and manage the PostgreSQL data model and relationships using Prisma',
      'Develop and test watch-based tee time matching, filtering, recommendation, and notification workflows'
    ],

    discovery: [
      `Worked directly with the stakeholder to define the core product concept, target booking workflow, user preferences, and requirements for a semi-automated tee 
      time experience`,
      `Mapped the information and interactions required across course discovery, watches, matches, notifications, rounds, and booking to determine the frontend and 
      backend capabilities needed to support the product`
    ],

    designProcess: [
      'Translated the initial product requirements into user flows and high-fidelity Figma prototypes before implementing the mobile experience in React Native',
      'Iteratively refined screens and interactions alongside backend development so features such as search, filtering, watch creation, match results, and notifications remained consistent with the underlying data and API behavior'
    ],

    architecture: {
      summary:
        'Elite Tee Times is structured as a mobile-first full-stack application with a React Native client communicating with a modular NestJS REST API. The backend separates product domains such as users, courses, watches, tee times, matches, notifications, and rounds into dedicated services while Prisma manages access to the PostgreSQL data layer. The core workflow connects user-defined watches to available tee time data, allowing the backend to evaluate preferences, persist generated matches, and return relevant opportunities to the mobile experience.',

      decisions: [
        'Separated major product domains into dedicated NestJS modules, controllers, and services to keep API responsibilities isolated as the application grows',
        'Modeled users, courses, watches, tee times, matches, and rounds as related PostgreSQL entities so matching and booking workflows can operate on structured relational data',
        'Separated watch criteria from generated matches so user preferences can persist independently while individual tee time opportunities move through their own match lifecycle'
      ],

      technologies: [
        'React Native',
        'TypeScript',
        'NestJS',
        'PostgreSQL',
        'Prisma'
      ],

      diagram: {
        type: 'diagram',
        src: '/projects/elite-tee-times/ett-architecture.png',
        title: 'System Architecture',
        description:
          'High-level view of the mobile client, API, relational data layer, and watch-to-match workflow that form the core Elite Tee Times system.',
        alt: 'Elite Tee Times system architecture showing the React Native mobile client, NestJS API, PostgreSQL database, and watch matching workflow'
      }
    },

    keyFeatures: [
      {
        title: 'Personalized Tee Time Watches',
        description:
          `Golfers can create course-specific watches using criteria such as date range, time window, price, party size, holes, and walking or riding preference. 
          Watches persist these preferences so users do not have to repeatedly recreate the same search.`
      },
      {
        title: 'Watch-Based Match Generation',
        description:
          `The backend evaluates available tee times against active watch criteria and generates matches when an opportunity satisfies the golfer’s preferences. 
          Matches are tracked independently from watches, allowing each opportunity to move through its own lifecycle as it is surfaced, reviewed, booked, 
          dismissed, or expires.`
      },
      {
        title: 'Streamlined Booking Workflow',
        description:
          `Matching tee times are designed to become booking-ready opportunities that users can quickly review and confirm while retaining control over the final 
          booking. This semi-automated approach reduces the steps between finding an opening and securing a tee time without booking on the golfer’s behalf without 
          confirmation.`
      }
    ],

    challenges: [
      {
        challenge:
          'Designing flexible matching logic that could evaluate multiple watch preferences without tightly coupling the system to a single search flow.',
        solution:
          'The watch and match systems were separated so persistent user preferences could be evaluated independently against tee time records. Matching logic accounts for criteria such as course, date and time windows, party size, holes, transportation, and price while creating dedicated Match records for qualifying opportunities. This structure also leaves room for future scoring and ranking logic without changing how watches themselves are stored.'
      },
      {
        challenge:
          'Preventing overlapping recommendation experiences from surfacing redundant tee time information across watches, matches, and personalized sections of the application.',
        solution:
          'The recommendation experience was refined by giving each section a distinct responsibility and separating direct watch matches from broader recommendations. Backend responses and frontend presentation logic were adjusted so highly relevant watch-based opportunities could be prioritized without simply repeating the same information throughout the interface.'
      },
      {
        challenge:
          'Keeping the mobile experience and backend data model aligned as product requirements and user flows continued to evolve during development.',
        solution:
          'Frontend flows, API contracts, DTOs, Prisma models, and service logic were iterated together rather than treating the interface and backend as separate systems. As features such as search, watches, matches, rounds, and notifications evolved, their supporting data structures and endpoints were refined to keep the product behavior consistent across the stack.'
      }
    ],

    results: {
      summary:
        'Elite Tee Times is currently in active development, with the core full-stack foundation and primary watch-to-match workflow implemented and being tested. The application now supports course discovery, configurable watches, persisted tee time and match data, dynamic match generation, rounds, and an expanding set of account and notification features. Seeded and mock tee time data are being used to validate product flows and backend behavior before introducing live availability, external notification services, and booking-provider integrations.',

      metrics: [
        {
          label: 'Core Platform',
          value: 'Full Stack',
          description:
            'React Native mobile client connected to a NestJS API and PostgreSQL data layer through Prisma.'
        },
        {
          label: 'Matching Workflow',
          value: 'Implemented',
          description:
            'User-defined watches can be persisted and evaluated against tee time data to generate qualifying matches.'
        },
        {
          label: 'Development Status',
          value: 'Active',
          description:
            'Core product flows are being implemented and validated before live data and external service integrations are introduced.'
        }
      ]
    },

    lessonsLearned: [
      `Product decisions and technical architecture are tightly connected. Features such as watches, matching, recommendations, and notifications 
      required me to consider the user experience, API behavior, and data model together rather than treating frontend and backend development as 
      separate concerns.`,

      `Building beyond basic CRUD workflows strengthened my understanding of relational data modeling and backend system design. Managing persistent 
      watch criteria, generated matches, tee time availability, and state changes required thinking carefully about how data moves through the application 
      over time.`,

      `Iterative development has been essential as the product has evolved. Working directly from stakeholder requirements taught me to design systems that 
      can adapt as workflows change, while continually refining frontend interactions, API contracts, database relationships, and business logic without 
      losing consistency across the application.`
    ],

    media: [
      {
        type: 'image',
        src: '/projects/elite-tee-times/project_visuals/course_discovery.png',
        title: 'Course Discovery & Tee Time Browsing',
        description:
          'High-fidelity prototype showing the course discovery flow, including personalized recommendations, course search, expanded recommendation results, and course-specific tee time availability.',
        alt: 'Elite Tee Times high-fidelity prototype showing course discovery, search results, recommendations, and course-specific tee times'
      },
      {
        type: 'image',
        src: '/projects/elite-tee-times/project_visuals/watch_experience.png',
        title: 'Personalized Watch System',
        description:
          'High-fidelity prototype showing global and course-specific watch management alongside the configurable preferences used to define matching tee time opportunities.',
        alt: 'Elite Tee Times high-fidelity prototype showing global watches, course-specific watches, and the Create Watch configuration experience'
      },
      {
        type: 'image',
        src: '/projects/elite-tee-times/project_visuals/rounds_and_notifications.png',
        title: 'Rounds & Notifications',
        description:
          'High-fidelity prototype showing how upcoming and past rounds are organized, how golfers can review booking details, and how time-sensitive activity is surfaced through the in-app notification experience.',
        alt: 'Elite Tee Times high-fidelity prototype showing upcoming rounds, round details, past rounds, and notifications'
      },
    ],

    // github: {
    //   label: 'GitHub (Private Repository)',
    //   url: 'https://github.com/Andyrooooo/EliteTeeTimes'
    // },

    // live: {
    //   label: 'Live Demo (not yet available)',
    //   url: 'https://example.com'
    // }
  },

  // ------------------------------------------------------- UVU Capstone Project -------------------------------------------------------
  {
    slug: 'uvu-capstone-scheduling-tool',
    title: 'UVU Capstone Scheduling Tool',
    subtitle: 'A semester-aware scheduling tool designed to simplify course planning for UVU instructors and department schedulers.',
    role: 'Sole Developer',
    timeline: 'August 2023 - May 2024',

    featured: true,
    featuredOrder: 2,

    techStack: [
      'SvelteKit',
      'TypeScript',
      'Node.js',
      'MongoDB',
      'Tailwind CSS',
      'Vite',
      'Event Calendar'
    ],

    thumbnail: '/projects/uvu-capstone/uvu_thumbnail.png',
    heroImage: '/projects/uvu-capstone/hero-placeholder.jpg',

    overview:
      'Placeholder overview explaining the purpose and scope of the UVU capstone project.',

    context:
      'Placeholder context explaining the academic setting, team structure, stakeholders, and project requirements.',

    problem:
      'Placeholder explanation of the scheduling or coordination problem addressed by the project.',

    solution:
      'Placeholder explanation of the system that was designed and built.',

    responsibilities: [
      'Placeholder responsibility',
      'Placeholder responsibility',
      'Placeholder responsibility'
    ],

    discovery: [
      'Placeholder research or discovery insight',
      'Placeholder research or discovery insight'
    ],

    designProcess: [
      'Placeholder design process step',
      'Placeholder UX or product decision'
    ],

    architecture: {
      summary:
        'Placeholder explanation of the technical architecture used for the capstone project.',

      decisions: [
        'Placeholder technical decision',
        'Placeholder technical decision'
      ],

      technologies: [
        'Placeholder Technology',
        'Placeholder Technology',
        'Placeholder Technology'
      ]
    },

    keyFeatures: [
      {
        title: 'Placeholder Feature One',
        description:
          'Placeholder explanation of a major capstone feature.'
      },
      {
        title: 'Placeholder Feature Two',
        description:
          'Placeholder explanation of another major capstone feature.'
      }
    ],

    challenges: [
      {
        challenge:
          'Placeholder description of a major capstone challenge.',
        solution:
          'Placeholder explanation of how the team or developer solved it.'
      }
    ],

    results: {
      summary:
        'Placeholder summary of the project outcome, final presentation, or delivered functionality.'
    },

    lessonsLearned: [
      'Placeholder lesson learned during the capstone.',
      'Placeholder lesson learned during the capstone.'
    ],

    media: [
      {
        type: 'image',
        src: '/projects/uvu-capstone/dashboard-placeholder.jpg',
        title: 'Placeholder Screen',
        description:
          'Placeholder description of a capstone application screen.',
        alt: 'Placeholder UVU capstone application screen'
      }
    ],

    github: {
      label: 'GitHub',
      url: 'https://github.com/'
    }
  },

  {
    slug: 'desert-focus-productions',
    title: 'Desert Focus Productions',
    subtitle: 'Placeholder subtitle describing the client website project.',
    role: 'Placeholder role',
    timeline: 'Placeholder timeline',

    featured: true,
    featuredOrder: 3,

    techStack: [
      'Placeholder Technology',
      'Placeholder Technology',
      'Placeholder Technology'
    ],

    thumbnail: '/projects/desert-focus/thumbnail-placeholder.jpg',
    heroImage: '/projects/desert-focus/hero-placeholder.jpg',

    overview:
      'Placeholder overview describing the Desert Focus Productions client project.',

    context:
      'Placeholder context explaining the client, business needs, project scope, and working relationship.',

    problem:
      'Placeholder explanation of the business or website problem the client needed solved.',

    solution:
      'Placeholder explanation of the website solution that was designed and implemented.',

    responsibilities: [
      'Placeholder responsibility',
      'Placeholder responsibility',
      'Placeholder responsibility'
    ],

    discovery: [
      'Placeholder client discovery insight',
      'Placeholder content or UX research insight'
    ],

    designProcess: [
      'Placeholder design decision',
      'Placeholder development or usability decision'
    ],

    architecture: {
      summary:
        'Placeholder technical overview of how the Desert Focus Productions site was structured.',

      decisions: [
        'Placeholder technical decision',
        'Placeholder technical decision'
      ],

      technologies: [
        'Placeholder Technology',
        'Placeholder Technology',
        'Placeholder Technology'
      ]
    },

    keyFeatures: [
      {
        title: 'Placeholder Feature One',
        description:
          'Placeholder explanation of an important website feature.'
      },
      {
        title: 'Placeholder Feature Two',
        description:
          'Placeholder explanation of another important website feature.'
      }
    ],

    challenges: [
      {
        challenge:
          'Placeholder description of a client, design, or development challenge.',
        solution:
          'Placeholder explanation of how the challenge was resolved.'
      }
    ],

    results: {
      summary:
        'Placeholder summary of the delivered website and any measurable or qualitative impact.'
    },

    lessonsLearned: [
      'Placeholder lesson learned from client work.',
      'Placeholder lesson learned from building the website.'
    ],

    media: [
      {
        type: 'image',
        src: '/projects/desert-focus/home-placeholder.jpg',
        title: 'Placeholder Screen',
        description:
          'Placeholder description of the Desert Focus Productions website.',
        alt: 'Placeholder Desert Focus Productions website screen'
      }
    ],

    live: {
      label: 'Live Site',
      url: 'https://example.com'
    }
  },

  {
    slug: 'next-play-nation',
    title: 'Next Play Nation',
    subtitle: 'Placeholder subtitle describing the Next Play Nation project.',
    role: 'Placeholder role',
    timeline: 'Placeholder timeline',

    featured: false,

    techStack: [
      'Placeholder Technology',
      'Placeholder Technology',
      'Placeholder Technology'
    ],

    thumbnail: '/projects/next-play-nation/thumbnail-placeholder.jpg',
    heroImage: '/projects/next-play-nation/hero-placeholder.jpg',

    overview:
      'Placeholder overview explaining the Next Play Nation project and your contribution.',

    context:
      'Placeholder context explaining the organization, internship, team, or product environment.',

    problem:
      'Placeholder explanation of the primary problem or business need addressed.',

    solution:
      'Placeholder explanation of the work completed and how it addressed the problem.',

    responsibilities: [
      'Placeholder responsibility',
      'Placeholder responsibility',
      'Placeholder responsibility'
    ],

    discovery: [
      'Placeholder research or discovery item'
    ],

    designProcess: [
      'Placeholder product or frontend decision',
      'Placeholder collaboration or development decision'
    ],

    architecture: {
      summary:
        'Placeholder technical explanation of the Next Play Nation implementation.',

      decisions: [
        'Placeholder technical decision',
        'Placeholder technical decision'
      ],

      technologies: [
        'Placeholder Technology',
        'Placeholder Technology',
        'Placeholder Technology'
      ]
    },

    keyFeatures: [
      {
        title: 'Placeholder Feature One',
        description:
          'Placeholder explanation of a key contribution or feature.'
      },
      {
        title: 'Placeholder Feature Two',
        description:
          'Placeholder explanation of another key contribution or feature.'
      }
    ],

    challenges: [
      {
        challenge:
          'Placeholder description of a development or team challenge.',
        solution:
          'Placeholder explanation of how it was handled.'
      }
    ],

    results: {
      summary:
        'Placeholder summary of the work delivered or impact of the project.'
    },

    lessonsLearned: [
      'Placeholder lesson learned during the project.',
      'Placeholder lesson learned while working with the team.'
    ],

    media: [
      {
        type: 'image',
        src: '/projects/next-play-nation/placeholder.jpg',
        title: 'Placeholder Screen',
        description:
          'Placeholder description of an approved Next Play Nation visual.',
        alt: 'Placeholder Next Play Nation project screen'
      }
    ],

    github: {
      label: 'GitHub',
      url: 'https://github.com/'
    }
  },

  {
    slug: 'gbcs-group',
    title: 'GBCS Group',
    subtitle: 'Placeholder subtitle describing the professional development work.',
    role: 'Placeholder role',
    timeline: 'Placeholder timeline',

    featured: false,

    techStack: [
      'Placeholder Technology',
      'Placeholder Technology',
      'Placeholder Technology'
    ],

    thumbnail: '/projects/gbcs/thumbnail-placeholder.jpg',
    heroImage: '/projects/gbcs/hero-placeholder.jpg',

    overview:
      'Placeholder overview describing the work completed at GBCS Group.',

    context:
      'Placeholder context explaining the internship, team structure, business environment, and project scope.',

    problem:
      'Placeholder explanation of the technical or business problem involved in the work.',

    solution:
      'Placeholder explanation of your contribution and the resulting solution.',

    responsibilities: [
      'Placeholder responsibility',
      'Placeholder responsibility',
      'Placeholder responsibility'
    ],

    discovery: [
      'Placeholder discovery or requirements item'
    ],

    designProcess: [
      'Placeholder engineering or collaboration process item'
    ],

    architecture: {
      summary:
        'Placeholder description of the technical environment or codebase involved.',

      decisions: [
        'Placeholder technical decision',
        'Placeholder technical decision'
      ],

      technologies: [
        'Placeholder Technology',
        'Placeholder Technology'
      ]
    },

    keyFeatures: [
      {
        title: 'Placeholder Contribution One',
        description:
          'Placeholder explanation of an important development contribution.'
      },
      {
        title: 'Placeholder Contribution Two',
        description:
          'Placeholder explanation of another development contribution.'
      }
    ],

    challenges: [
      {
        challenge:
          'Placeholder description of a professional development challenge.',
        solution:
          'Placeholder explanation of how you approached and resolved it.'
      }
    ],

    results: {
      summary:
        'Placeholder summary of the outcome or impact of your contribution.'
    },

    lessonsLearned: [
      'Placeholder professional lesson learned.',
      'Placeholder engineering lesson learned.'
    ],

    media: [
      {
        type: 'image',
        src: '/projects/gbcs/placeholder.jpg',
        title: 'Placeholder Visual',
        description:
          'Placeholder for approved or sanitized imagery related to the GBCS Group work.',
        alt: 'Placeholder GBCS Group project visual'
      }
    ]
  }
];

export const featuredProjects = projects.filter((project) => project.featured).sort((a, b) => (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER));

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
