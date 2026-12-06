// Professional Data for Ranjan Kumar Shaw
// Full Stack Developer • Software Engineer

export const portfolioData = {
  about: {
    meta: 'PROFILE • ENGINEERING PHILOSOPHY',
    title: 'ABOUT ME',
    mainHeading: 'Architecting Scalable Systems & Modern Full-Stack Solutions.',
    paragraphs: [
      'I am Ranjan Kumar Shaw, a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, with a strong focus on Full-Stack Development and Software Engineering. I build end-to-end, high-performance web applications, reliable backend architectures, and intelligent digital systems.',
      'My engineering foundation unites modern frontend engineering (React, Next.js, TypeScript, state management, 3D/Canvas interfaces) with robust server-side architectures (Node.js, Express, FastAPI, RESTful APIs, relational & NoSQL databases). Grounded in core Computer Science principles and Applied AI, I build scalable, testable, and production-ready software.'
    ],
    profileCard: {
      name: 'RANJAN KUMAR SHAW',
      degree: 'B.Tech — Computer Science & Engineering',
      specialization: 'Artificial Intelligence & Machine Learning',
      institution: 'Techno India University, West Bengal',
      location: 'Kolkata, India'
    }
  },

  skills: {
    meta: 'TECHNICAL MATRIX • CORE CAPABILITIES',
    title: 'SKILLS & TECH STACK',
    note: 'Comprehensive technical competencies across programming languages, AI/ML pipelines, full-stack systems, and core engineering fundamentals.',
    categories: [
      {
        name: 'Programming Languages',
        skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'Java', 'C / C++', 'SQL', 'PHP', 'HTML5 / CSS3']
      },
      {
        name: 'AI / Machine Learning',
        skills: [
          'TensorFlow',
          'PyTorch',
          'Scikit-learn',
          'Computer Vision',
          'Vision-Language Models',
          'Data Preprocessing',
          'Feature Engineering',
          'Prompt Engineering'
        ]
      },
      {
        name: 'Frontend Engineering',
        skills: [
          'React.js',
          'Next.js',
          'Redux Toolkit',
          'Tailwind CSS',
          'Three.js / WebGL',
          'Vite',
          'RESTful Client APIs',
          'Responsive UI/UX'
        ]
      },
      {
        name: 'Backend & Systems Architecture',
        skills: ['Node.js', 'Express.js', 'FastAPI', 'RESTful API Design']
      },
      {
        name: 'Databases',
        skills: ['PostgreSQL', 'MySQL', 'MongoDB']
      },
      {
        name: 'DevOps, Cloud & Tooling',
        skills: ['Microsoft Azure', 'Docker & Containers', 'Git & GitHub CI/CD']
      },
      {
        name: 'Computer Science Fundamentals',
        skills: ['Data Structures & Algorithms (DSA)', 'Object-Oriented Programming (OOP)']
      }
    ]
  },

  projects: {
    meta: 'FEATURED REPOSITORIES • FULL-STACK SYSTEMS',
    title: 'SELECTED PROJECTS',
    items: [
      {
        featured: true,
        badge: '⚡ AI-POWERED CODING MENTOR',
        name: 'CodeAcharya',
        subtitle: 'Interactive Coding Challenges, Monaco IDE & AI Viva Assessment Platform',
        description: 'CodeAcharya is an AI-powered coding mentor designed to help students improve their programming skills through interactive coding challenges, AI-generated hints and explanations, and AI-based viva assessments. It features an integrated Monaco code editor, support for multiple programming languages, and a focused learning environment with performance tracking and personalized feedback. Built using React, Vite, and Gemini API, CodeAcharya combines hands-on coding practice with AI-driven learning to make programming more engaging and effective.',
        tech: ['React', 'Vite', 'Gemini API', 'Monaco Editor', 'JavaScript', 'Multi-Language', 'AI Viva'],
        github: 'https://github.com/heyranjanshaw07/CodeAcharya'
      },
      {
        badge: '👥 ENTERPRISE FULL-STACK HRMS',
        name: 'StaffFlow',
        subtitle: 'Scalable Human Resource Management & Automated Workflow System',
        description: 'A production-grade full-stack enterprise web application delivering end-to-end workforce management. Implements strict Role-Based Access Control (RBAC), secure JWT session authentication, normalized PostgreSQL relational schemas, automated payroll & attendance computation engines, and an integrated real-time conversational HR assistant.',
        tech: ['JavaScript', 'TypeScript', 'Node.js', 'Express.js', 'React', 'PostgreSQL', 'JWT Auth', 'REST APIs'],
        github: 'https://github.com/JavaJasmine/Human-Resource-Management-System'
      },
      {
        badge: '🧬 FULL-STACK BIO-COMPUTING PLATFORM',
        name: 'JeevaDrishti',
        subtitle: 'High-Throughput Optical Microscopy & Automated Vision Analysis System',
        description: 'An end-to-end full-stack medical analysis platform engineered with a reactive React frontend and a high-concurrency FastAPI microservice. Features asynchronous image processing queues, zero-shot cell segmentation pipelines, relational PostgreSQL schemas for clinical metadata tracking, and optimized REST APIs for low-latency laboratory diagnostic workflows.',
        tech: ['Python', 'JavaScript', 'React', 'FastAPI', 'PostgreSQL', 'Docker', 'Computer Vision', 'REST APIs'],
        github: 'https://github.com/heyranjanshaw07/JeevaDrishti'
      },
      {
        badge: '🛡️ DISTRIBUTED SYSTEMS & INTELLIGENCE',
        name: 'KAVACH',
        subtitle: 'National Cyber Threat Intelligence & Multi-Service Forensic Platform',
        description: 'A distributed, microservices-driven security intelligence platform built to ingest, monitor, and mitigate complex digital financial fraud and synthetic media threats in real time. Features modular service architecture, event-driven threat ingestion, graph database analytics for perpetrator tracing, geospatial threat telemetry, and token-based RBAC security protocols.',
        tech: ['Python', 'JavaScript', 'Node.js', 'React', 'Graph DB', 'GIS Mapping', 'Microservices', 'WebSockets', 'REST APIs'],
        github: 'https://github.com/heyranjanshaw07/Kavach'
      },
      {
        badge: '🌍 GEOSPATIAL FULL-STACK PLATFORM',
        name: 'TravelMind',
        subtitle: 'Real-Time Routing Engine & Interactive Travel Intelligence Platform',
        description: 'A real-time, data-intensive travel application combining location intelligence, graph route optimization, and interactive map interfaces. Engineered with a responsive React frontend, centralized state management, distributed geospatial RESTful API consumers, and dynamic caching mechanisms for multi-stop transit computations.',
        tech: ['JavaScript', 'React', 'Node.js', 'REST APIs', 'Geospatial Algorithms', 'Leaflet / Mapbox', 'Tailwind CSS'],
        github: 'https://github.com/JavaJasmine/TravelMind'
      },
      {
        badge: '🔐 CRYPTOGRAPHIC SOFTWARE SYSTEM',
        name: 'Qvault',
        subtitle: 'Post-Quantum Cryptography Shield & Decentralized Storage Suite',
        description: 'A zero-knowledge security-centric web application engineered to protect sensitive data against emerging computational threats. Leverages client-side Web Crypto APIs (AES-256-GCM), Shamir/XOR secret-sharing threshold algorithms, decentralized IPFS file distribution, and post-quantum ML-KEM key exchange protocols.',
        tech: ['JavaScript', 'TypeScript', 'Web Crypto API', 'AES-256-GCM', 'IPFS', 'Data Security', 'Distributed Systems'],
        github: 'https://github.com/heyranjanshaw07/Qvault'
      },
      {
        badge: '🌱 ANALYTICS & EVENT-DRIVEN PLATFORM',
        name: 'EcoPulse',
        subtitle: 'Urban Environmental Telemetry & Impact Intelligence Dashboard',
        description: 'A full-stack environmental monitoring and analytics suite processing multi-source sensory data for air quality, noise pollution, and carbon metrics. Implements modular React component architectures, interactive time-series visualizations using Recharts, geospatial heatmap rendering, and predictive data processing pipelines.',
        tech: ['JavaScript', 'React', 'Tailwind CSS', 'Recharts', 'Node.js', 'REST APIs', 'Data Processing'],
        github: 'https://github.com/heyranjanshaw07/EcoPulse'
      }
    ]
  },

  achievements: {
    meta: 'COMPETITIVE HONORS • 2026',
    title: 'ACHIEVEMENTS',
    counter: '4 Hackathon Victories',
    year: '2026',
    items: [
      {
        icon: '🏆',
        place: 'Winner (1st Place)',
        event: 'OM-Tech Hackathon 2026',
        desc: 'Secured 1st place by architecting and delivering an end-to-end full-stack software platform with real-time analytics under tight 24-hour hackathon constraints.'
      },
      {
        icon: '🏆',
        place: 'Winner (1st Place)',
        event: 'IoT Exposition 2026',
        desc: 'Top recognition for engineering an integrated full-stack telemetry platform and robust hardware-software communication protocols.'
      },
      {
        icon: '🥈',
        place: 'Runner-up',
        event: 'Mechnovate 2026',
        desc: 'Recognized for software engineering excellence, modular service design, and seamless full-stack API integration.'
      },
      {
        icon: '🥉',
        place: '2nd Runner-up',
        event: 'Vibe-Athon',
        desc: 'Awarded for rapid full-stack prototyping, interactive UX design, and robust backend deployment.'
      }
    ]
  },

  experience: {
    meta: 'PROFESSIONAL EXPERIENCE & ENGINEERING LEADERSHIP',
    title: 'EXPERIENCE & INTERNSHIPS',
    items: [
      {
        org: 'TECHNOTHON',
        role: 'Full-Stack Platform Developer',
        period: '2026',
        description: 'Engineered core platform services, automated registration portals, and backend API endpoints for high-traffic hackathon operations. Optimized database queries, implemented responsive UI components, and maintained 99.9% uptime during peak concurrent submissions.'
      },
      {
        org: 'TECHNOTHON',
        role: 'Technical Lead & Community Manager',
        period: '2026',
        description: 'Spearheaded technical developer outreach, organized engineering workshops, and led platform rollout across collegiate tech communities, mentoring junior developers in Git workflows and full-stack best practices.'
      },
      {
        org: 'IBM SKILLS NETWORK',
        role: 'Software & AI Systems Intern',
        period: 'FEBRUARY 2026',
        description: 'Completed an intensive technical internship focusing on software engineering principles, automated data processing pipelines, scalable algorithms, and integrating intelligent services into backend architectures.'
      }
    ]
  },

  certifications: {
    meta: 'INDUSTRY ACCREDITATIONS • CLOUD & SYSTEMS',
    title: 'CERTIFICATIONS',
    items: [
      {
        issuer: 'Microsoft Azure',
        code: 'AZ-900',
        title: 'Azure Fundamentals',
        badge: 'CLOUD ARCHITECTURE'
      },
      {
        issuer: 'Microsoft Azure',
        code: 'AZ-104',
        title: 'Azure Administrator Associate',
        badge: 'INFRASTRUCTURE & SYSADMIN'
      },
      {
        issuer: 'Microsoft Azure',
        code: 'DP-900',
        title: 'Azure Data Fundamentals',
        badge: 'DATA SYSTEMS & SQL'
      },
      {
        issuer: 'Microsoft Azure',
        code: 'AI-900',
        title: 'Azure AI Fundamentals',
        badge: 'INTELLIGENT SYSTEMS'
      },
      {
        issuer: 'Microsoft Azure',
        code: 'AI-102',
        title: 'Azure AI Engineer Associate',
        badge: 'AI SERVICES & INTEGRATION'
      },
      {
        issuer: 'IBM Skills Network',
        code: 'IBM-SWE-AI',
        title: 'Software & Machine Learning Virtual Internship',
        badge: 'SYSTEMS & PIPELINES'
      }
    ]
  },

  research: {
    meta: 'SPECIALIZATIONS & SYSTEM INQUIRY',
    title: 'ENGINEERING & RESEARCH INTERESTS',
    statement: 'Designing resilient full-stack architectures, high-throughput distributed systems, and intelligent digital products that solve real-world problems at scale.',
    domains: [
      'Full-Stack Architecture',
      'Distributed Systems & Microservices',
      'Database Design & Query Optimization',
      'RESTful & GraphQL API Design',
      'System Design & Scalability',
      'Cloud Computing & DevOps',
      'Modern Web Performance',
      'Applied AI & Machine Learning'
    ]
  },

  resume: {
    meta: 'CURRICULUM VITAE • VERIFIED PROFILE',
    title: 'MY RESUME',
    description: 'Explore my education, technical skills, projects, achievements and professional software engineering experience.',
    highlights: [
      'B.Tech in Computer Science & Engineering (Full-Stack & Software Engineering focus)',
      'Proficient across Python, Java, JavaScript (ES6+), TypeScript, C/C++, React, Node.js, FastAPI & PostgreSQL',
      'Awarded in 4 Hackathons (OM-Tech, IoT Expo, Mechnovate, Vibe-Athon) for rapid software system delivery',
      '5x Microsoft Azure Certified + IBM Technical Internship',
      'Architect of production-grade systems: StaffFlow HRMS, JeevaDrishti Platform, and KAVACH Intelligence Suite'
    ]
  },

  contact: {
    meta: 'COMMUNICATION PORTAL • DIRECT INQUIRIES',
    title: "LET'S BUILD SOMETHING EXTRAORDINARY.",
    subtext: 'Open to Software Engineering roles, Full-Stack internships, freelance system architecture, and tech collaborations.',
    channels: [
      { label: 'EMAIL', value: 'iranjankrshaw@gmail.com', href: 'mailto:iranjankrshaw@gmail.com' },
      { label: 'LINKEDIN', value: 'linkedin.com/in/ranjan-kumar-shaw-2949b133a', href: 'https://www.linkedin.com/in/ranjan-kumar-shaw-2949b133a/' },
      { label: 'GITHUB', value: 'github.com/heyranjanshaw07', href: 'https://github.com/heyranjanshaw07' }
    ]
  }
};
