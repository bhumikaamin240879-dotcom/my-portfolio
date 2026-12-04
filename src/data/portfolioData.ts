export interface EducationItem {
  degree: string;
  institution: string;
  boardOrUniversity: string;
  location: string;
  duration: string;
  score?: string;
  highlights: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  description: string;
}

export type CertificateCategory =
  | 'Internship'
  | 'Cyber Security'
  | 'Cloud & AI'
  | 'Programming'
  | 'Competitions & Hackathons';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  image: string;
  credentialId?: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  semester: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  role?: string;
  duration?: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  demoUrl?: string;
  previewKind: 'fixigo' | 'brute-force' | 'my-notes';
}

export interface ExperienceItem {
  id: string;
  type: 'Internship' | 'Competition' | 'Hackathon' | 'Co-Curricular';
  title: string;
  organization: string;
  durationOrDate: string;
  description: string;
  highlights: string[];
  certificateId?: string;
}

export const portfolioData = {
  personal: {
    name: 'Bhumika Amin',
    title: 'B.Tech. Computer Science (Cyber Security) Student',
    headlineRoles: [
      'Cyber Security Enthusiast',
      'Python Developer',
      'B.Tech. CSE (Cyber Security)',
    ],
    shortIntro:
      'Computer Science undergraduate specializing in Cyber Security at Acropolis Institute of Technology & Research (AITR), Indore. Passionate about Cyber Security and Python development, with hands-on experience building security simulations, productivity apps, and foundational coursework in C/C++, DSA, and OOPs.',
    careerGoals:
      'To secure a challenging internship or entry-level role in Cyber Security or Python development where I can apply my foundational knowledge, learn from experienced engineering teams, and contribute to building secure software systems.',
    careerObjective:
      'To secure a challenging position in a reputed organization where I can apply my knowledge, develop new skills, and contribute to the organization\'s success while building a rewarding professional career.',
    photoUrl: '/profile-photo.jpg',
    resumeUrl: '/Bhumika_Amin_Resume.pdf',
    resumeFileName: 'Bhumika_Amin_Resume.pdf',
    location: 'Ujjain & Indore, Madhya Pradesh, India',
    email: 'bhumikaamin240879@acropolis.in',
    phone: '+91 89625-93525',
    github: 'https://github.com/bhumikaamin240879-dotcom',
    linkedin: 'https://www.linkedin.com/in/bhumika-amin-4a31a4413',
  },

  about: {
    introduction: [
      'I am currently pursuing a Bachelor of Technology (B.Tech.) in Computer Science with a specialization in Cyber Security (2024–2028) at Acropolis Institute of Technology & Research, Indore, affiliated with RGPV Bhopal.',
      'My primary areas of interest are Cyber Security and Python development. Alongside my core subjects in C/C++, Data Structures & Algorithms (DSA), and Object-Oriented Programming (OOPs), I have completed Fortinet cybersecurity certifications, a Python Bootcamp, and a virtual part-time internship with ANNAM.AI & Vicharanashala Lab (IIT Ropar).',
      'I actively participate in coding practice, DSA contests, and hackathons while working on academic projects such as Fixigo (5th Sem Minor Project) and security tools like my Brute Force Simulator.',
    ],
    technicalSummary: [
      'C / C++ & Python programming',
      'Data Structures & Algorithms (DSA)',
      'Object-Oriented Programming (OOPs)',
      'Cyber Security Fundamentals',
    ],
    strengths: ['Quick learner', 'Dedicated'],
    softSkills: [
      'Quick learner',
      'Dedicated',
      'Hackathon & team collaboration',
      'Developing public speaking',
    ],
    learningInterests: ['Cyber Security', 'Python Development'],
    hobbies: ['Listening to music', 'Drawing'],
    languages: ['English', 'Hindi', 'Marathi'],
  },

  education: [
    {
      degree: 'B.Tech. in Computer Science (Specialization: Cyber Security)',
      institution: 'Acropolis Institute of Technology & Research (AITR)',
      boardOrUniversity: 'Affiliated to RGPV, Bhopal',
      location: 'Indore, Madhya Pradesh',
      duration: '2024 – 2028 (Pursuing)',
      highlights: [
        'Specializing in Cyber Security alongside core Computer Science fundamentals.',
        'Core focus on C/C++, Python, DSA, OOPs, and Cyber Security Fundamentals.',
        'Active participant in coding practice, DSA contests, and MLH hack days.',
      ],
    },
    {
      degree: 'Higher Secondary Certificate (HSC — Class XII)',
      institution: 'Model Higher Secondary School',
      boardOrUniversity: 'MP Board',
      location: 'Madhya Pradesh',
      duration: '2024',
      score: '74.40%',
      highlights: [
        'Completed senior secondary education under the Madhya Pradesh Board.',
      ],
    },
    {
      degree: 'Secondary School Certificate (SSC — Class X)',
      institution: "St. Mary's Convent Senior Secondary School",
      boardOrUniversity: 'CBSE Board',
      location: 'Madhya Pradesh',
      duration: '2022',
      score: '65.00%',
      highlights: [
        'Completed secondary schooling under the Central Board of Secondary Education.',
      ],
    },
  ] as EducationItem[],

  skills: [
    {
      id: 'cpp',
      name: 'C / C++',
      category: 'Programming Language',
      description: 'Structured programming, memory fundamentals, and algorithmic implementation.',
    },
    {
      id: 'python',
      name: 'Python',
      category: 'Programming Language',
      description: 'Scripting, Flask-based security simulations, and backend logic development.',
    },
    {
      id: 'cyber-security',
      name: 'Cyber Security Fundamentals',
      category: 'Domain Specialization',
      description: 'Threat landscape awareness, authentication security, and defensive concepts.',
    },
    {
      id: 'dsa',
      name: 'DSA',
      category: 'Core Computer Science',
      description: 'Data Structures and Algorithms for efficient computation and coding contests.',
    },
    {
      id: 'oops',
      name: 'OOPs',
      category: 'Core Computer Science',
      description: 'Object-Oriented Programming principles including classes, inheritance, and modularity.',
    },
  ] as SkillItem[],

  projects: [
    {
      id: 'fixigo',
      title: 'Fixigo',
      semester: '5th Sem • Currently Working',
      tagline: 'Minor Project • Cyber Security Focus',
      shortDescription:
        'Currently working on this 5th semester minor project: a smart, secure, and cost-effective personal service platform connecting customers with verified service professionals for reliable home services.',
      fullDescription:
        'Fixigo is my ongoing 5th semester Minor Project. It is designed as a smart, secure, and cost-effective personal service platform that connects customers with verified service professionals for reliable and convenient home services, where I contribute in the Cyber Security role.',
      role: 'Cyber Security',
      duration: '5th Sem (Ongoing)',
      technologies: ['Cyber Security', 'Service Verification', 'System Design'],
      features: [
        'Connects customers with verified home service professionals',
        'Focused on platform security, trust, and cost-effective service access',
        'Currently under active development as my 5th semester minor project',
      ],
      previewKind: 'fixigo',
    },
    {
      id: 'brute-force-simulator',
      title: 'Brute Force Simulator',
      semester: '4th Sem',
      tagline: 'Login Attempt Tracking & Security Alert Simulator',
      shortDescription:
        'Built in my 4th semester using Python and Flask: simulates brute-force login attempts by tracking failed password entries and sending an automated security alert email after 5 consecutive failures.',
      fullDescription:
        'Developed during my 4th semester to demonstrate authentication monitoring and brute-force defense. Built with Python and Flask, the application provides signup, login, and protected dashboard flows while tracking failed login attempts per user (1/5 to 5/5) and automatically dispatching a security alert email via SMTP when 5 failed attempts occur.',
      role: 'Developer',
      duration: '4th Sem',
      technologies: ['Python', 'Flask', 'Flask-Mail', 'HTML / CSS', 'JSON / SQLite'],
      features: [
        'User signup, login, and session-protected dashboard workflows',
        'Tracks consecutive failed password attempts per account (Attempt X/5)',
        'Automatically sends an SMTP email security alert after 5 failed attempts',
        'Demonstrates basic brute-force detection and user notification mechanisms',
      ],
      githubUrl: 'https://github.com/bhumikaamin240879-dotcom/Brute_force',
      previewKind: 'brute-force',
    },
    {
      id: 'my-notes',
      title: 'My Notes',
      semester: '3rd Sem',
      tagline: 'Personal Notes & Task Reminder Web App',
      shortDescription:
        'Built in my 3rd semester: a user-friendly productivity app to create, edit, organize, and manage personal notes along with scheduled reminder alerts for pending tasks.',
      fullDescription:
        'Developed during my 3rd semester as a browser-based productivity dashboard. Users can create and edit personal note cards with customizable font size and color, attach external web links and images, save records in LocalStorage, and receive deadline alerts via Browser Notifications and synthesized Web Audio alarms.',
      role: 'Developer',
      duration: '3rd Sem',
      technologies: ['HTML', 'CSS', 'LocalStorage API', 'Web Audio API'],
      features: [
        'Create, edit, and delete personal notes and scheduled reminders',
        'Live card preview with customizable font size and text color',
        'Attach external web links and image graphics to cards',
        'Automated reminder scanner with audio and notification alerts',
      ],
      githubUrl: 'https://github.com/bhumikaamin240879-dotcom/My_notes',
      previewKind: 'my-notes',
    },
  ] as ProjectItem[],

  certifications: [
    {
      id: 'mern-internship',
      title: 'Certificate of Internship — MERN Stack Development',
      issuer: 'ANNAM.AI & Vicharanashala Lab for Education Design (IIT Ropar)',
      date: '2.5 Months Duration',
      category: 'Internship',
      image: '/certificates/mern-internship-annam-ai.jpg',
      details:
        'Successfully completed a virtual part-time MERN Stack Development Internship for 2.5 months at ANNAM.AI and Vicharanashala Lab for Education Design under the guidance of Dr. Sudarshan Iyengar (Faculty-coordinator) and Dr. Pushpendra P. Singh (Faculty-coordinator).',
    },
    {
      id: 'fortinet-tech-intro',
      title: 'Technical Introduction to Cybersecurity 3.0',
      issuer: 'Fortinet Training Institute',
      date: '07 July 2026',
      category: 'Cyber Security',
      image: '/certificates/fortinet-technical-intro-cybersecurity.jpg',
      details:
        'Completed the Technical Introduction to Cybersecurity 3.0 course offered by Fortinet Training Institute.',
    },
    {
      id: 'fortinet-getting-started',
      title: 'Getting Started in Cybersecurity 3.0',
      issuer: 'Fortinet Training Institute',
      date: '06 July 2026',
      category: 'Cyber Security',
      image: '/certificates/fortinet-getting-started-cybersecurity.jpg',
      details:
        'Completed the Getting Started in Cybersecurity 3.0 foundational course at Fortinet Training Institute.',
    },
    {
      id: 'fortinet-threat-landscape',
      title: 'Introduction to the Threat Landscape 3.0',
      issuer: 'Fortinet Training Institute',
      date: '02 July 2026',
      category: 'Cyber Security',
      image: '/certificates/fortinet-threat-landscape.jpg',
      details:
        'Completed the Introduction to the Threat Landscape 3.0 course covering modern cyber threats at Fortinet Training Institute.',
    },
    {
      id: 'google-cloud-genai',
      title: 'Introduction to Generative AI',
      issuer: 'Google Cloud & Simplilearn SkillUP',
      date: '28 July 2026',
      credentialId: '10521812',
      category: 'Cloud & AI',
      image: '/certificates/google-cloud-gen-ai.jpg',
      details:
        'Declaration of Completion for the Google Cloud powered course "Introduction to Generative AI" on Simplilearn SkillUP.',
    },
    {
      id: 'cwh-python',
      title: 'Complete 2026 Python Bootcamp: Learn Python from Scratch',
      issuer: 'CodeWithHarry',
      date: '03 July 2026',
      credentialId: 'CWH-COMPLETE-PYTHON-BOOTCAMP-LEARN-PYTHON-FROM-SCRATCH-B04CXO0E',
      category: 'Programming',
      image: '/certificates/codewithharry-python-bootcamp.jpg',
      details:
        'Completed the comprehensive Python programming bootcamp covering Python fundamentals from scratch, instructed by Harry.',
    },
    {
      id: 'gdgoc-battle-of-brains',
      title: 'Data Structures & Algorithms Coding Contest (Battle of Brains)',
      issuer: 'GDGoC AITR & Dept. of CSE, Acropolis Institute',
      date: '22 April 2026',
      category: 'Competitions & Hackathons',
      image: '/certificates/gdgoc-battle-of-brains-dsa.jpg',
      details:
        'Certificate of Appreciation awarded for outstanding performance and participation in the Data Structures & Algorithms Coding Contest (Battle of Brains) organized by Google Developer Groups On Campus, AITR.',
    },
    {
      id: 'mlh-summer-of-code',
      title: 'Summer of Code — Hack Day (Powered by MLH)',
      issuer: 'AITR ACM Student Chapter, GDGoC AITR & MLH',
      date: '18 June 2026',
      category: 'Competitions & Hackathons',
      image: '/certificates/mlh-summer-of-code.jpg',
      details:
        'Certificate of Participation for active participation in Summer of Code, a hack day powered by Major League Hacking (MLH) held at Acropolis Institute of Technology & Research, Indore.',
    },
  ] as CertificateItem[],

  experiences: [
    {
      id: 'exp-annam-ai',
      type: 'Internship',
      title: 'MERN Stack Development Intern (Virtual, Part-time)',
      organization: 'ANNAM.AI & Vicharanashala Lab for Education Design (IIT Ropar)',
      durationOrDate: '2.5 Months',
      description:
        'Completed a virtual part-time internship for 2.5 months at ANNAM.AI and Vicharanashala Lab for Education Design under the guidance of Dr. Sudarshan Iyengar.',
      highlights: [
        '2.5-month virtual part-time internship experience',
        'Mentored under IIT Ropar faculty coordinators (Dr. Sudarshan Iyengar & Dr. Pushpendra P. Singh)',
        'Verified by official Certificate of Internship',
      ],
      certificateId: 'mern-internship',
    },
    {
      id: 'exp-dsa-contest',
      type: 'Competition',
      title: 'Battle of Brains — DSA Coding Contest (Certificate of Appreciation)',
      organization: 'Google Developer Groups On Campus (GDGoC), AITR & Dept. of CSE',
      durationOrDate: '22 April 2026',
      description:
        'Recognized with a Certificate of Appreciation for outstanding performance and participation in the campus Data Structures & Algorithms coding contest.',
      highlights: [
        'Applied C/C++, Python, and Data Structures under timed competitive conditions',
        'Awarded Certificate of Appreciation by GDGoC AITR and CSE Department',
      ],
      certificateId: 'gdgoc-battle-of-brains',
    },
    {
      id: 'exp-summer-of-code',
      type: 'Hackathon',
      title: 'Summer of Code — Hack Day Powered by MLH',
      organization: 'AITR ACM Student Chapter & GDGoC AITR',
      durationOrDate: '18 June 2026',
      description:
        'Participated actively in the Major League Hacking (MLH) powered Summer of Code hack day hosted at Acropolis Institute of Technology & Research, Indore.',
      highlights: [
        'Collaborated in a fast-paced hack day environment',
        'Awarded official Certificate of Participation',
      ],
      certificateId: 'mlh-summer-of-code',
    },
    {
      id: 'exp-cocurricular',
      type: 'Co-Curricular',
      title: 'Coding Practice & Technical Community Involvement',
      organization: 'Acropolis Institute of Technology & Research, Indore',
      durationOrDate: '2024 – Present',
      description:
        'Consistent engagement in academic activities, coding practice, hackathons, and technical events alongside B.Tech. coursework.',
      highlights: [
        'Active participant in regular coding practice and technical events',
        'Completed industry certifications across Cyber Security and Python programming',
      ],
    },
  ] as ExperienceItem[],
};
