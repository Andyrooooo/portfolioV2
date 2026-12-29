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
  fullSrc?: string;
  previewRatio?: string;
  placeholderAspectRatio?: string;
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
  thumbnailAlt?: string;
  thumbnailAspectRatio?: string;
  heroImage?: string;
  heroImageAlt?: string;

  // Core case study
  overview: string;
  context?: string;
  problem: string;
  solution: string;

  // What I specifically contributed
  responsibilities?: string[];

  // Product / design process
  discovery?: string[];
  discoveryMedia?: ProjectMedia[];
  designProcess?: string[];
  designProcessMedia?: ProjectMedia[];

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
        previewRatio: '2 / 3',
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
    thumbnailAlt: 'Utah Valley University seal surrounded by green squares and red and green cross marks',
    thumbnailAspectRatio: '16 / 9',
    heroImage: '/projects/uvu-capstone/uvu-hero.png',
    heroImageAlt: 'Academic Scheduling Aid weekly calendar with color-coded course blocks, a filter panel, and the Add Schedules form',

    overview:
      "The Academic Scheduling Aid was a two-semester capstone for Utah Valley University's Digital Media department. We built a functional MVP that gave instructors and department schedulers one place to import, view, and manage course schedules during academic pre-scheduling.",

    context:
      'I was the sole developer on a five-person team with two UX/UI designers and two project managers. We worked in sprints, using team meetings, faculty discussions, and progress reviews to refine the MVP scope.',

    problem:
      'The existing pre-scheduling workflow was difficult to navigate and gave instructors limited ways to see how classes fit into a week. Some instructors relied on printed schedules to review course information.',

    solution:
      'We centralized course data in a weekly scheduler. Instructors and schedulers could build focused views by instructor, room, or course, then update entries or share a visual copy of the schedule.',

    responsibilities: [
      'I selected the stack, designed the MongoDB data model, and built the SvelteKit frontend and backend.',
      'I built the CSV import pipeline, adapted Event Calendar for academic meeting patterns, and implemented filtering and schedule management.',
      'I worked with designers and faculty to evaluate feasibility, troubleshoot deployment and integration issues, and document the application for handoff.'
    ],

    discovery: [
      'We interviewed stakeholders and studied how instructors reviewed existing schedules. Those findings shaped the personas, interface requirements, and MVP scope.',
      'I evaluated calendar libraries and reviewed the department’s CSV format to see how course records could be represented in a weekly view.'
    ],
    discoveryMedia: [
      {
        type: 'image',
        src: '/projects/uvu-capstone/project_visuals/uvu-visual-4.png',
        title: 'Instructor Persona and Research Findings',
        description:
          'Instructor persona and research conclusions identifying scheduling pain points, user needs, and proposed interface improvements.',
        alt: 'Research board pairing an instructor persona with scheduling pain points, user needs, and proposed interface improvements'
      }
    ],

    designProcess: [
      'During the first semester, the design team developed wireframes and high-fidelity Figma prototypes while I researched calendar libraries, evaluated technical feasibility, and explored approaches to processing academic schedule data.',
      'During the second semester, I focused on application development and integration while the team used faculty feedback, usability testing, and eye-tracking findings to refine the interface and scheduling workflows.'
    ],
    designProcessMedia: [
      {
        type: 'image',
        src: '/projects/uvu-capstone/project_visuals/uvu-visual-3.png',
        title: 'Requirements and Early Wireframes',
        description:
          "Early functional requirements and low-fidelity wireframes used to establish the scheduler's layout and core functionality.",
        alt: 'Early requirements alongside low-fidelity wireframes for the weekly scheduler and its controls'
      },
      {
        type: 'image',
        src: '/projects/uvu-capstone/project_visuals/uvu-visual-2.png',
        title: 'Annotated Interface Specifications',
        description:
          'Annotated interface specifications documenting the intended behavior of scheduling controls, filtering, and manual class creation.',
        alt: 'Scheduler mockups with annotations explaining proposed filter controls and manual class creation'
      },
      {
        type: 'image',
        src: '/projects/uvu-capstone/project_visuals/uvu-visual-1.png',
        title: 'High-Fidelity Interface Designs',
        description:
          'High-fidelity Figma designs exploring the weekly scheduler, filtering controls, and predefined and custom class scheduling workflows.',
        alt: 'Figma screens showing a weekly course calendar, filters, and proposed flows for scheduling predefined and custom classes'
      }
    ],

    architecture: {
      summary:
        'SvelteKit and TypeScript power the frontend and server-side application, with MongoDB storing schedule events, semester metadata, and reference data. A SvelteKit endpoint receives uploaded CSV files, parses and transforms course records, expands meeting patterns into individual calendar events, and persists the results. Svelte writable stores distribute shared application data across frontend components, while the filter component supplies matching events to Event Calendar for weekly visualization.',

      decisions: [
        'I kept CSV parsing and data transformation on the server and used a consistent set of core calendar event fields across imported and manually created schedules.',
        'I used semester metadata to configure a representative weekly view of academic course meeting patterns.',
        'I consolidated backend processing into SvelteKit server routes and adopted MongoDB for persistent storage, reducing architectural complexity and eliminating reliance on project-local JSON files.'
      ],

      technologies: [
        'SvelteKit',
        'TypeScript',
        'MongoDB',
        'Event Calendar'
      ],

      diagram: {
        type: 'diagram',
        src: '/projects/uvu-capstone/project_visuals/uvu-visual-5.png',
        previewRatio: '16 / 9',
        title: 'System Architecture and Data Flow',
        description:
          'Three-layer architecture illustrating the SvelteKit frontend, server-side CSV processing and schedule management, MongoDB persistence, and application data flow.',
        alt: 'Data flow diagram connecting the SvelteKit scheduler interface, server routes for CSV parsing and schedule management, and MongoDB schedule storage'
      }
    },

    keyFeatures: [
      {
        title: 'Filter-Driven Schedule Views',
        description:
          'Searchable multi-select filters let users choose instructors, classrooms, and courses. The calendar starts empty and displays matching events once users apply their filters.'
      },
      {
        title: 'CSV Import and Semester Setup',
        description:
          'Users select a file in the department’s supported CSV format, receive upload feedback, and see confirmation when the import finishes. The imported semester and year configure the calendar.'
      },
      {
        title: 'Manual Schedule Creation',
        description:
          'Users enter a class name, instructor, course identifier, classroom, semester, meeting days, start time, and duration. The app calculates the end time and creates calendar events for the selected days.'
      },
      {
        title: 'Inline Schedule Editing',
        description:
          'Users can edit individual fields on event cards, confirm or cancel changes, and remove events from the schedule management view.'
      },
      {
        title: 'JPEG Export and Printing',
        description:
          'Users can save the displayed calendar as a JPEG or print the visual schedule through the browser.'
      }
    ],

    challenges: [
      {
        challenge:
          'Representing academic meeting patterns in a date-based calendar.',
        solution:
          'I converted patterns such as MWF and TR into individual events on the corresponding days of a representative week and used semester metadata to configure the calendar.'
      },
      {
        challenge:
          'Managing deployment and persistence as the architecture evolved.',
        solution:
          'I started with Node.js scripts that wrote JSON files, then tried separate processing services, API endpoints, and serverless approaches. After encountering cross-origin, synchronization, and filesystem persistence issues, I consolidated processing in SvelteKit server routes and moved persistent data to MongoDB.'
      },
      {
        challenge:
          'Normalizing course data from the department’s schedule CSV.',
        solution:
          'I built a parser around the stakeholder-provided schema to extract course details, interpret meeting days, calculate event times, and produce records the calendar could display.'
      }
    ],

    results: {
      summary:
        'We successfully completed the defined MVP requirements and demonstrated the application during our final capstone presentation. Faculty feedback recognized our understanding of the scheduling problem, structured UX process, functional demonstration, and incorporation of eye-tracking research. The project was subsequently handed off to the next capstone team with its source code, Figma designs, database access, documentation, and supporting assets. Potential future enhancements included broader spreadsheet compatibility, optional schedule conflict detection, and further refinement of the scheduling interface.'
    },

    lessonsLearned: [
      'Evaluating third-party libraries against real-world data structures and domain-specific requirements is essential to making informed technical decisions.',
      'Application architecture should evolve alongside project requirements, particularly when deployment, persistence, and maintainability introduce new constraints.',
      'Successful product development requires balancing technical feasibility, user experience, stakeholder expectations, and long-term maintainability.'
    ]
  },

  {
    slug: 'desert-focus-productions',
    title: 'Desert Focus Productions',
    subtitle: 'A custom WordPress redesign integrating online booking, payments, and client inquiry workflows for a commercial media production company.',
    role: 'Sole Designer & Full-Stack Developer',
    timeline: 'Started November 2024',

    featured: true,
    featuredOrder: 3,

    techStack: [
      'WordPress',
      'React',
      'Tailwind CSS',
      'PHP',
      'MySQL',
      'JavaScript',
      'Node.js',
      'Vite',
      'Vercel',
      'Google OAuth 2.0',
      'Gmail API',
      'Amelia',
      'GitHub Pages',
      'Figma'
    ],

    thumbnail: '/projects/desert-focus-productions/dfp-thumbnail-5.png',
    heroImage: '/projects/desert-focus-productions/dfp-hero.png',

    overview:
      "Desert Focus Productions provides commercial photography and video production services for small businesses and real estate professionals. As the sole designer and developer, I rebuilt the company's website using a custom WordPress theme, integrating online booking, payments, dynamic portfolio content, and custom email functionality.",

    context:
      "The engagement began with a request to add online payments. It expanded into a redesign of the site's navigation, service pages, portfolios, and inquiry workflows, with WordPress retained as the underlying platform.",

    problem:
      'The original website featured a dated visual design and grouped both customer segments under generalized service and portfolio pages. The company needed a modernized website that better represented its media production services, provided clearer navigation for each audience, and supported online booking and payments.',

    solution:
      'I built a responsive WordPress theme that routes small business visitors to relevant work and a consultation form, and real estate visitors to property media examples and online booking.',

    responsibilities: [
      'I audited the original site, reorganized its navigation, and designed the replacement in Figma.',
      'I built the custom theme and reusable React components, integrated booking, payment, and SEO plugins, and implemented database-backed blog and portfolio content.',
      'I developed and deployed the consultation email API, maintained email delivery after launch, and documented how the client could update dynamic content.'
    ],

    discovery: [
      'I reviewed the existing page structure, service descriptions, portfolio, and contact flow as the scope expanded beyond payments.',
      'I mapped what each audience needed to see before making an inquiry or booking, then used those paths to organize navigation and content.'
    ],

    designProcess: [
      'I prototyped the redesign in Figma, giving photography and video more space and using image cards to lead visitors into the relevant portfolio.',
      'I replaced the standalone contact page with a reusable form available from the global navigation and adapted the layouts for desktop, tablet, and mobile.'
    ],

    architecture: {
      summary:
        "The website uses a custom WordPress theme combining PHP templates with React and Tailwind CSS, supported by Vite for frontend development. MySQL stores dynamic blog and portfolio records, while GitHub Pages hosts associated image assets. The Amelia booking and payment interface is embedded within a dedicated PHP page template using the plugin's shortcode.",

      decisions: [
        'I implemented email processing through an independently hosted Node.js API on Vercel, separating custom email delivery logic from the WordPress theme. The endpoint processes HTTP POST requests and delivers formatted consultation submissions through the Gmail API using Google OAuth 2.0.',
        'I integrated Amelia into a dedicated PHP page template to provide booking and payment functionality without developing a custom scheduling or payment processing system.',
        'I implemented environment variable validation, HTTP method handling, CORS configuration, preflight request handling, and success and error responses to support communication between the website and the email API.'
      ],

      technologies: [
        'WordPress',
        'React',
        'MySQL',
        'Node.js',
        'Vercel',
        'Gmail API'
      ]
    },

    keyFeatures: [
      {
        title: 'Audience-Specific Navigation and Portfolios',
        description:
          'Small business and real estate visitors have dedicated service and portfolio pages, allowing prospective clients to explore photography and video content relevant to their needs.'
      },
      {
        title: 'Online Booking and Payments',
        description:
          'Real estate customers can schedule services and make payments online through Amelia, integrated into the custom WordPress theme.'
      },
      {
        title: 'Small Business Consultations',
        description:
          'The consultation form collects contact and business details, services of interest, project goals, budget, and additional notes. The custom Node.js email API delivers structured submissions to the business owner.'
      },
      {
        title: 'Global Contact Component',
        description:
          'A reusable contact form accessible through the global navigation allows visitors to submit general inquiries without navigating to a separate contact page.'
      },
      {
        title: 'Dynamic Blog and Portfolio Content',
        description:
          'Blog and portfolio records are stored in MySQL, with associated image assets hosted through GitHub Pages. Content can be updated independently of the theme layout through the documented database workflow.'
      },
      {
        title: 'Interactive Homepage',
        description:
          "The homepage incorporates a carousel of image cards with category overlays that direct visitors to the corresponding portfolio pages. Service information and testimonials provide additional context about the company's offerings."
      }
    ],

    challenges: [
      {
        challenge:
          'Integrating a JavaScript frontend with WordPress templates and plugins.',
        solution:
          'I initially explored Svelte and Tailwind CSS. When scaffolding and configuration stalled, I switched to React and worked through the theme integration so I could implement the Figma designs alongside the PHP templates and plugins.'
      },
      {
        challenge:
          'Restoring email delivery after post-launch OAuth authentication failures.',
        solution:
          "The original Vercel endpoint sent messages through Nodemailer with Google OAuth. I kept the Vercel endpoint and frontend request flow and replaced the delivery code with Google's API client. Sending directly through the Gmail API with OAuth credentials restored delivery."
      },
      {
        challenge:
          'Handing over dynamic content within the available project time.',
        solution:
          'I documented how to add, update, and remove blog and portfolio entries through the database workflow. Content updates still required technical steps, making a dedicated admin interface a candidate for future work.'
      }
    ],

    results: {
      summary:
        'The project resulted in a complete redesign and deployment of a publicly accessible WordPress website. The redesigned platform introduced dedicated service and portfolio experiences for two customer segments, integrated online booking and payments, custom consultation and contact workflows, and database-driven blog and portfolio content. Following deployment, I maintained the custom email integration and restored its functionality after authentication issues disrupted email delivery.'
    },

    lessonsLearned: [
      'I learned to evaluate frontend tools against the platform they need to run on and use existing plugins for workflows such as booking and payments.',
      "Maintaining the site after launch taught me to isolate faults in external services and preserve working integrations during repairs. The content handoff also showed me how early decisions about editing workflows affect a client's ability to maintain the site."
    ],

    media: [
      {
        type: 'image',
        src: '/projects/desert-focus/home-placeholder.jpg',
        title: 'Production Homepage',
        description:
          'Implemented homepage showing the category carousel and entry points to the service and portfolio pages.',
        alt: 'Desert Focus Productions production homepage'
      }
    ],

    live: {
      label: 'Live Site',
      url: 'https://desertfocusproductions.com/'
    }
  },

  {
    slug: 'next-play-nation',
    title: 'Next Play Nation',
    subtitle:
      'A custom WordPress website integrating React, PHP, and MySQL to support athletic programs, dynamic event discovery, and community engagement.',
    role: 'Web Developer Intern',
    timeline: 'February 2025 – July 2025',

    featured: false,

    techStack: [
      'WordPress',
      'PHP',
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Vite',
      'MySQL',
      'AJAX'
    ],

    thumbnail: '/projects/next-play-nation/thumbnail-placeholder.jpg',
    heroImage: '/projects/next-play-nation/hero-placeholder.jpg',

    overview:
      'Next Play Nation is a nonprofit sports organization focused on athletic development, mentorship, and community engagement. The organization needed a centralized digital platform to showcase its sports programs, promote events, provide educational resources, and connect athletes with opportunities. As the Web Developer Intern, I was responsible for translating stakeholder requirements into a responsive website, beginning with discovery and information architecture and progressing through high-fidelity design, frontend development, and backend integration. The final implementation combined a custom WordPress theme with React components, Tailwind CSS, and database-driven functionality.',

    context:
      'The project initially began in February 2025 with an anticipated release timeline of approximately one year. The original implementation strategy involved building the website within WordPress using Elementor. During the internship, organizational priorities shifted as leadership established new partnerships and sought to provide investors and prospective partners with greater visibility into the organization\'s programs and initiatives. Near the end of May, the stakeholder established a firm July 30 delivery deadline. At the time, I was working approximately 20 hours per week on the internship and was still completing the high-fidelity designs. I completed the designs approximately two weeks before the deadline and transitioned directly into development. To accommodate the shortened implementation window, I moved away from Elementor and adopted a custom WordPress theme architecture that provided greater development flexibility and control.',

    problem:
      'The organization needed to communicate a broad range of programs, services, and community initiatives through a single cohesive website. The platform needed to accommodate athletes exploring sports programs and training opportunities, families researching events, sponsors and donors interested in supporting the organization, and volunteers looking for ways to participate. The primary challenge was organizing these different content types and audience needs into an accessible, responsive experience while supporting dynamic content and future organizational growth.',

    solution:
      'I designed and developed an eight-page website organized around the organization\'s primary programs, resources, events, and community initiatives. The implementation used a custom WordPress theme with React-powered page sections, responsive Tailwind CSS layouts, and PHP-based AJAX handlers connected to MySQL. This approach supported modular frontend development, interactive event browsing, database-backed content retrieval, and contact form processing while retaining WordPress as the underlying website and content-management environment.',

    responsibilities: [
      'Conducted stakeholder discovery and documented project requirements.',
      'Established the website\'s information architecture and sitemap.',
      'Designed responsive, high-fidelity prototypes in Figma.',
      'Developed a custom WordPress theme integrating React, PHP, Tailwind CSS, and Vite.',
      'Structured MySQL content tables and implemented custom AJAX handlers.',
      'Developed interactive event filtering and dynamic content rendering functionality.',
      'Implemented contact form processing, database persistence, and email notifications.',
      'Adapted the development strategy to accommodate changing stakeholder requirements and an accelerated deadline.',
      'Documented local development setup, WordPress theme installation, page configuration, and database requirements.'
    ],

    discovery: [
      'The project began with stakeholder discovery to establish organizational goals, identify the website\'s primary audiences, and determine the content and functionality required to support the organization\'s initiatives.',
      'I documented these findings in a discovery summary and created a sitemap that established the website\'s information architecture.',
      'The resulting structure consisted of eight primary pages including Home, About, Programs & Sports, Events & Workshops, Get Involved, Resources for Athletes, Media, and Contact.',
      'Each page was organized into dedicated content sections based on its purpose and audience needs.',
      'Planning also considered future event registration, payment functionality, sponsorship opportunities, and additional athletic programs. These considerations informed the website structure without requiring every planned feature to be implemented during the internship.'
    ],

    designProcess: [
      'Created high-fidelity Figma prototypes for the website\'s eight primary pages, establishing the visual direction and content hierarchy before development.',
      'Designed mobile and desktop layouts using consistent typography, spacing, reusable cards, and content presentation patterns.',
      'Adapted navigation, component positioning, and interaction patterns to accommodate different screen sizes.',
      'Used the completed prototypes as the implementation reference during the accelerated development phase.'
    ],

    architecture: {
      summary:
        'The website combined a custom WordPress theme with a modular React frontend. PHP handled page templates, backend communication, and database operations, while React managed interactive interfaces and dynamic content presentation.',

      decisions: [
        'WordPress provided the underlying website environment, with custom PHP templates responsible for page structure, theme configuration, and backend functionality.',
        'Page-level React components composed independently maintained section components, separating page organization from individual interface behavior.',
        'Tailwind CSS provided consistent styling and breakpoint-specific layouts, while React handled interactive behavior and state management.',
        'PHP conditionally loaded assets from the Vite development server or enqueued compiled JavaScript and CSS using the production build manifest.',
        'Custom WordPress AJAX handlers accessed dedicated MySQL tables through WordPress\'s $wpdb interface. The handlers were registered for authenticated and unauthenticated visitors, returning JSON responses that React consumed through the Fetch API.',
        'The events table included id, event_type, sport_type, title, tip_off, closed_reg, time, location, location_two, image_path, summary, and details. This structure supported event categorization, scheduling information, location details, imagery, summaries, and longer-form event descriptions.',
        'The resources table included id, header_image, title, quick_desc, description, pdf, content_image, link_title, and link. This allowed resources to contain introductory imagery, short descriptions, longer content, downloadable PDFs, supporting images, and external links.',
        'The contact messages table included id, name, email, phone, subject, message, and created_at. This provided persistent storage for contact form submissions.'
      ],

      technologies: [
        'WordPress',
        'PHP',
        'React',
        'JavaScript',
        'Tailwind CSS',
        'Vite',
        'MySQL',
        'AJAX'
      ]
    },

    keyFeatures: [
      {
        title: 'Modular React Component Architecture',
        description:
          'Organized the frontend into page-level components composed of independently maintained section components. This supported reusable interface patterns, consistent page composition, and faster layout adjustments during the shortened implementation timeline.'
      },
      {
        title: 'Dynamic Events & Workshops System',
        description:
          'Developed a database-driven event browsing interface with combined date-range, event type, and sport type filtering. React maintained the original dataset and filtered results separately, allowing users to refine results without additional database requests. The interface included dynamically generated filter options, filter clearing, loading indicators, empty-result handling, and responsive event detail views. Desktop layouts used a two-column browsing experience, while mobile and tablet layouts presented event details through a slide-up panel.'
      },
      {
        title: 'Database-Driven Content Retrieval',
        description:
          'Implemented 14 custom WordPress AJAX retrieval handlers connecting React components to dedicated MySQL tables. These handlers supported events, educational resources, leadership profiles, sponsors, testimonials, galleries, league updates, and other organizational content. Separating content storage from presentation allowed database records to be rendered dynamically without hardcoding each entry into frontend components.'
      },
      {
        title: 'Contact Form & Email Integration',
        description:
          'Developed a React contact form that submitted data asynchronously to a custom PHP AJAX handler. The backend verified a WordPress nonce, sanitized and validated incoming data, and attempted database persistence and email notification as separate operations. The frontend provided required-field feedback, phone number formatting, loading indicators, a disabled submission button to reduce repeated submissions, success and error messages, network error handling, and form reset following a successful response.'
      },
      {
        title: 'Responsive Navigation & Interactive Components',
        description:
          'Implemented responsive navigation, smooth scrolling between sports sections, and device-specific interaction patterns using React state, component references, event handling, and Tailwind CSS.'
      },
      {
        title: 'Custom Content Rendering Utility',
        description:
          'Developed a reusable React utility that interpreted predefined formatting markers within database-backed text. The utility supported line-break normalization, bold text, conditional section borders, embedded images, and horizontally scrollable image carousels. This allowed richer content to remain stored in text-based database fields while keeping rendering logic separate from the underlying data.'
      }
    ],

    challenges: [
      {
        challenge:
          'The accelerated July 30 deadline significantly reduced the available implementation time while the website designs were still being completed. The original Elementor-based approach introduced customization restrictions and additional development friction, particularly within the limitations of its free version.',
        solution:
          'I transitioned to a custom WordPress theme using React and Tailwind CSS, providing direct control over page composition, responsive layouts, and interactive functionality. This approach better aligned with my existing development experience and allowed me to move from the completed designs into implementation without relying on Elementor\'s available widgets and layout controls.'
      },
      {
        challenge:
          'The website required interactive React components while retaining WordPress and PHP as the underlying website environment. This required coordinating frontend asset loading, PHP page templates, component rendering, and communication with WordPress backend functionality.',
        solution:
          'I integrated React into the custom theme and configured Vite to support development and production asset loading. PHP handled the theme templates and asset configuration, while React handled page composition and interactive frontend behavior. Custom WordPress AJAX handlers provided the communication layer between the frontend and database-backed content.'
      },
      {
        challenge:
          'Event descriptions and other long-form content required more flexible presentation than displaying plain database text. The content needed to support formatting, section separation, and embedded imagery without hardcoding each individual record into React components.',
        solution:
          'I developed a reusable content formatting utility that interpreted predefined text markers and converted them into React elements. The utility supported formatted text, conditional section borders, embedded images, and image carousels while allowing the underlying content to remain stored as text.'
      },
      {
        challenge:
          'The contact form required multiple operations to work together, including frontend validation, asynchronous submission, server-side validation, database persistence, and email notification. The interface also needed to provide appropriate feedback when individual operations succeeded or failed.',
        solution:
          'I implemented a React submission workflow connected to a custom WordPress AJAX handler. The backend validated and sanitized incoming data, attempted database persistence and email sending separately, and returned a structured response reflecting the operation outcomes. React used the response to update submission feedback and reset the form when appropriate.'
      }
    ],

    results: {
      summary:
        'The project progressed from stakeholder discovery and responsive interface design to the implementation of a custom, database-driven WordPress website. Despite a significantly shortened development timeline, I implemented the primary website pages, interactive event browsing, dynamic content retrieval, and contact submission functionality. Event registration and payment integration remained planned future features, intended to support athletic event registration and product purchases. Subsequent production adoption and organizational usage could not be verified.',
      metrics: [
        {
          label: '',
          value: 'Custom Theme Implementation',
          description:
            'Integrated React, PHP, Tailwind CSS, and Vite into a custom WordPress theme, providing greater control over frontend development and responsive presentation.'
        },
        {
          label: '',
          value: 'Database-Driven Functionality',
          description:
            'Connected React components to MySQL through custom WordPress AJAX handlers, supporting dynamic content retrieval, interactive event filtering, and contact submission processing.'
        },
        {
          label: '',
          value: 'Adaptation to Changing Requirements',
          description:
            'Transitioned from an Elementor-based implementation to a custom development workflow in response to a significantly shortened project timeline.'
        }
      ]
    },

    lessonsLearned: [
      'Learned to evaluate development tools based on customization requirements and delivery constraints rather than relying on the initially selected platform.',
      'Recognized the importance of establishing information architecture and reusable design patterns before implementation.',
      'Gained practical experience integrating modern frontend technologies into an existing CMS environment.',
      'Developed a stronger understanding of asynchronous communication, server-side validation, and independent backend operation failures.',
      'Learned to prioritize essential functionality and adapt technical decisions when stakeholder expectations and project timelines changed.'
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
    ]
  },

  {
    slug: 'gbcs-group',
    title: 'GBCS Group — Proposal Workflow System',
    subtitle:
      'Frontend development of an internal proposal management platform designed to support collaborative workflows, task coordination, and progress tracking.',
    role: 'Frontend Developer Intern',
    timeline: 'March 2024 – June 2024',
    featured: false,
    techStack: [
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'REST APIs',
      'Postman'
    ],
    thumbnail: '/projects/gbcs/thumbnail-placeholder.jpg',
    heroImage: '/projects/gbcs/hero-placeholder.jpg',
    overview:
      'During my internship with GBCS Group, I contributed to the frontend development of an internal proposal management platform designed to support collaborative proposal preparation and workflow coordination. The application provided interfaces for reviewing proposal information, tracking completion progress, managing question assignments, and coordinating responsibilities across team members. My work focused on transforming static interface designs into functional, data-driven components connected to existing backend services. This involved developing interactive dashboards, implementing workflow management interfaces, integrating REST APIs, and creating reusable frontend components within a collaborative development environment.',
    context:
      'GBCS Group operates within the fleet advisory and technology space. As a frontend developer intern, I worked remotely alongside a team of frontend developers, backend developers, and other project contributors to develop an internal software platform. Development involved interpreting existing interface designs, technical documentation, and backend API structures while collaborating with team members to clarify requirements and implement functionality. The team used GitHub-based development workflows, peer code reviews, regular progress meetings, and shared task tracking to coordinate development. Due to confidentiality agreements, proprietary source code, internal documentation, and original application interfaces are not publicly available. This case study focuses on my individual contributions, technical challenges, and development experience without disclosing confidential implementation details.',
    problem:
      'The proposal management platform required functional interfaces capable of organizing proposal information, tracking completion progress, and supporting collaboration between individuals responsible for preparing and reviewing proposal responses. Existing static interface designs needed to be translated into interactive components that accurately represented backend data and supported changing workflow states. This required interpreting complex business requirements, understanding relationships between proposal information and individual assignments, and ensuring that frontend behavior remained consistent with the available backend services.',
    solution:
      'I contributed to the development of interactive proposal dashboards and workflow management interfaces using React and TypeScript. These interfaces integrated REST API data to display proposal metadata, completion progress, statuses, assignments, deadlines, and other relevant workflow information. Expandable components and editable modal interfaces were implemented to support detailed proposal interactions while maintaining an organized dashboard experience. I also developed a reusable authentication and access-error component to provide consistent feedback when users encountered authorization-related issues. Throughout development, I collaborated with frontend and backend developers to clarify requirements, troubleshoot integration issues, and maintain consistency between interface behavior and backend responses.',
    responsibilities: [
      'Develop interactive proposal dashboards and workflow management interfaces using React, TypeScript, and Tailwind CSS.',
      'Integrate existing REST APIs to retrieve and display proposal information, progress indicators, assignments, and workflow states.',
      'Implement reusable frontend components, expandable interfaces, and editable modal interactions.',
      'Validate API responses and troubleshoot authentication and integration issues using Postman.',
      'Interpret technical documentation, Figma designs, and API structures to translate business requirements into functional application behavior.',
      'Participate in GitHub development workflows, pull requests, peer code reviews, and iterative development practices.',
      'Support team coordination through progress tracking, technical discussions, and regular development meetings.'
    ],
    discovery: [
      'Reviewed existing technical documentation, interface designs, and API structures to understand proposal management requirements and the relationships between different workflow elements.',
      'Collaborated with frontend and backend developers to clarify incomplete requirements, identify expected application behavior, and determine how existing backend services could support the intended interfaces.',
      'Examined API responses using Postman to understand available data structures, authentication requirements, and integration behavior before implementing frontend functionality.'
    ],
    designProcess: [
      'Translated existing Figma designs and static interface prototypes into functional React components connected to backend data.',
      'Refined component behavior to accommodate dynamic proposal information, expandable content, editable workflow states, and user interactions.',
      'Incorporated feedback from peer code reviews and cross-functional discussions to improve component consistency, maintainability, and alignment with project requirements.'
    ],
    architecture: {
      summary:
        'The application used a component-based React frontend that communicated with existing backend services through REST APIs. My contributions focused on the presentation and interaction layers, including proposal dashboards, workflow components, modal interfaces, and reusable error-handling functionality. Frontend components transformed API response data into structured visual representations of proposal information, progress, assignments, and workflow states. Component reuse and consistent interaction patterns helped support maintainability across the application.',
      decisions: [
        'Organized complex proposal information into reusable frontend components to separate presentation responsibilities and support maintainability.',
        'Used expandable interfaces and modal interactions to provide access to detailed workflow information without unnecessarily increasing dashboard complexity.',
        'Integrated existing authenticated REST APIs to connect frontend interactions with backend-managed proposal information and workflow states.',
        'Developed a reusable authentication and access-error component to provide consistent feedback across multiple areas of the application.'
      ],
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'REST APIs'
      ]
    },
    keyFeatures: [
      {
        title: 'Interactive Proposal Dashboard',
        description:
          'Developed dynamic proposal dashboard components that displayed proposal metadata, completion progress, workflow statuses, timestamps, and available actions. Expandable interfaces allowed users to access additional proposal information while maintaining an organized overview of ongoing work.'
      },
      {
        title: 'Proposal Workflow & Assignment Management',
        description:
          'Implemented interfaces for reviewing proposal questions, displaying assigned team members, tracking deadlines, and managing workflow states. Editable modal interactions supported changes to proposal-related information and individual responsibilities within the collaborative preparation process.'
      },
      {
        title: 'Reusable Authentication & Access Error Handling',
        description:
          'Developed a reusable frontend component for displaying authentication and access-related errors. The component provided a consistent approach to communicating authorization issues and was adopted by other frontend developers for use within the application.'
      }
    ],
    challenges: [
      {
        challenge:
          'Interpreting complex and sometimes incomplete business requirements across extensive technical documentation, existing interface designs, and backend API structures.',
        solution:
          'Reviewed available documentation and designs alongside actual API responses to establish the intended relationships between proposal information, assignments, and workflow states. Collaborated with frontend and backend developers to clarify uncertainties and translate requirements into functional interface behavior.'
      },
      {
        challenge:
          'Connecting static interface designs to dynamic backend data while maintaining consistent presentation and interaction behavior across different proposal and workflow states.',
        solution:
          'Developed reusable React components that could accommodate changing API data, expandable content, progress indicators, and editable workflow information. Used Postman to validate API responses and troubleshoot integration issues, helping distinguish frontend implementation problems from backend data or authentication issues.'
      },
      {
        challenge: 'Maintaining consistent development progress within a distributed team working across interconnected frontend and backend responsibilities.',
        solution:
          'Participated in regular development meetings, peer code reviews, and shared task tracking to communicate progress and identify dependencies. Took initiative in coordinating discussions, assisting teammates, and clarifying implementation requirements when additional collaboration was needed.'
      }
    ],
    results: {
      summary:
        'The internship resulted in functional frontend contributions to the internal proposal management platform, including interactive dashboards, proposal workflow interfaces, editable modal components, and reusable error-handling functionality. The reusable authentication and access-error component was adopted by other frontend developers, demonstrating the value of creating components that could support functionality beyond an individual development assignment. The experience also strengthened my ability to contribute within an established development team, integrate with existing backend services, interpret complex requirements, and deliver frontend functionality through collaborative development practices.',
      metrics: [
        {
          label: 'Dashboard Development',
          value: 'Data-Driven',
          description: 'Transformed static interface designs into interactive proposal dashboards connected to existing REST API data.'
        },
        {
          label: 'Component Reusability',
          value: 'Team Adoption',
          description: 'Developed a reusable authentication and access-error component adopted by other frontend developers.'
        },
        {
          label: 'Development Environment',
          value: 'Collaborative',
          description: 'Contributed within a cross-functional development team using GitHub workflows, peer code reviews, and iterative development practices.'
        }
      ]
    },
    lessonsLearned: [
      'Developing within an existing software platform strengthened my understanding of how frontend components must accommodate established API contracts, data structures, and business requirements rather than being designed in isolation.',
      'Working with complex and evolving requirements taught me the importance of validating assumptions through technical documentation, API testing, and direct communication with other developers before implementing functionality.',
      'Building reusable components reinforced the value of considering maintainability and shared development needs beyond the immediate requirements of an individual feature.',
      'Collaborating within a distributed development team improved my ability to communicate technical progress, incorporate code-review feedback, coordinate dependencies, and contribute to a shared codebase.'
    ],
    media: [
      {
        type: 'diagram',
        title: 'Conceptual Architecture',
        description: 'Non-confidential diagram showing proposal workflow components and their connection to existing REST APIs.'
      },
      {
        type: 'image',
        src: '/projects/gbcs/placeholder.jpg',
        title: 'Placeholder Visual',
        description: 'Placeholder for approved or sanitized imagery related to the GBCS Group work.',
        alt: 'Placeholder GBCS Group project visual'
      }
    ]
  }
];

export const featuredProjects = projects.filter((project) => project.featured).sort((a, b) => (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER));

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
