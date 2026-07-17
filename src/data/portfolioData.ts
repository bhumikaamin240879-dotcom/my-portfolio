export interface Project {
  id: string;
  title: string;
  desc: string;
  image: string;
  tags: string[];
  github: string;
  demo?: string; // Optional live demo link
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score?: string;
  details: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verificationUrl?: string;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    titles: string[];
    bio: string;
    aboutText: string[];
    strengths: string[];
    hobbies: string[];
    contact: {
      email: string;
      phone: string;
      location: string;
      github: string;
      linkedin: string;
    };
    avatar: string;
    resumeUrl: string;
  };
  education: EducationItem[];
  skills: SkillGroup[];
  projects: Project[];
  certifications: Certification[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: 'Bhumika Amin',
    titles: [
      'Computer Science (Cyber Security) Student',
      'Python Developer',
      'Cloud Computing Learner'
    ],
    bio: 'Dedicated B.Tech student with a passion for cybersecurity, Python scripting, and cloud infrastructures. Focused on building practical software tools and understanding network security principles.',
    aboutText: [
      'I am currently pursuing my B.Tech degree specializing in Cyber Security. My academic path is driven by a deep curiosity about computer systems, how they communicate, and the methodologies required to secure them.',
      'My technical foundations are anchored in Python development and scripting, operating system internals (Linux/C), and databases. I love building hands-on solutions to understand low-level concepts, such as shell operations or web application architectures.',
      'I am actively learning cloud computing and searching for internship opportunities to apply my technical coursework, collaborate with engineering teams, and gain hands-on industry experience.'
    ],
    strengths: ['Dedicated, quick learner', 'Problem solving', 'Logical thinking'],
    hobbies: ['Listening to music', 'Drawing'],
    contact: {
      email: 'aminbhumika5@acropolis.in',
      phone: '+91 89625-93525',
      location: '256 Annapurna Nagar, Nanakheda, Ujjain, 456010 (MP), India',
      github: 'https://github.com/bhumikaamin240879-dotcom',
      linkedin: 'https://linkedin.com/in/bhumika-amin-4a31a4413'
    },
    avatar: '/cyber_portrait.jpg',
    resumeUrl: '/Bhumika_Amin_Resume.pdf' // Easily replaceable by the user
  },
  education: [
    {
      degree: 'B.Tech in Computer Science (Cyber Security)',
      institution: 'Acropolis Institute of Technology and Research',
      location: 'Indore, Madhya Pradesh, India',
      duration: '2024 - 2028 (Pursuing)',
      details: [
        'Affiliated to RGPV Bhopal, specializing in Cyber Security.',
        'Core coursework includes Programming in C/C++/Python, Data Structures, Databases (SQLite), and Cyber Security Fundamentals.',
        'Active participant in academic labs, coding practices, and technical events.'
      ]
    },
    {
      degree: 'Higher Secondary Certificate (HSC) - Class XII',
      institution: 'Model Higher Secondary School (MP Board)',
      location: 'Madhya Pradesh, India',
      duration: 'Graduated 2024',
      score: '74.40%',
      details: [
        'Focused on Science, Mathematics, and Computer Science concepts.',
        'Established initial foundations in computer programming and logic.'
      ]
    },
    {
      degree: 'Secondary School Certificate (SSC) - Class X',
      institution: "St. Mary's Convent Senior Secondary School (CBSE Board)",
      location: 'Madhya Pradesh, India',
      duration: 'Graduated 2022',
      score: '65.00%',
      details: [
        'Acquired general education and basic foundations in science and mathematics.'
      ]
    }
  ],
  skills: [
    {
      category: 'Programming Languages',
      skills: ['Python', 'C', 'C++']
    },
    {
      category: 'Web Development',
      skills: ['Flask', 'HTML', 'CSS']
    },
    {
      category: 'Cyber Security',
      skills: ['Cyber Security Fundamentals', 'Data Structures']
    },
    {
      category: 'Cloud Computing',
      skills: ['Cloud Computing Concepts', 'Database (SQLite)']
    },
    {
      category: 'Tools',
      skills: ['Git', 'GitHub', 'VS Code']
    },
    {
      category: 'Certifications',
      skills: ['Python Bootcamp – CodeWithHarry']
    }
  ],
  projects: [
    {
      id: 'my-notes',
      title: 'My-Notes App',
      desc: 'A robust notes management and to-do list application designed to allow users to create, edit, delete, and organize tasks and notes efficiently. Focuses on CRUD data operations, clean database integration, and a responsive frontend interface.',
      image: '/projects/my_notes.jpg',
      tags: ['Python', 'Flask', 'HTML', 'CSS', 'SQLite'],
      github: 'https://github.com/bhumikaamin240879-dotcom'
    },
    {
      id: 'bashbox',
      title: 'BashBox - Linux Shell',
      desc: 'A custom Linux shell program built in C that simulates standard terminal operations. Supports execution of basic system commands, pipe networking, input/output redirection, background process execution, and process signal handling controls.',
      image: '/projects/bashbox.jpg',
      tags: ['C', 'Linux', 'System Calls', 'Process Management'],
      github: 'https://github.com/bhumikaamin240879-dotcom'
    },
    {
      id: 'brute-force',
      title: 'Brute Force Attack Simulation',
      desc: 'An educational, web-based simulator designed to demonstrate how password brute-force attacks operate in a safe, sandboxed environment. Helps users visualize password entropy, testing speeds, complexity rules, and overall authentication security.',
      image: '/projects/bruteforce.jpg',
      tags: ['Python', 'Flask', 'HTML', 'CSS'],
      github: 'https://github.com/bhumikaamin240879-dotcom'
    },
    {
      id: 'portfolio',
      title: 'Personal Portfolio Website',
      desc: 'A modern, responsive, and recruiter-friendly developer portfolio designed for internship search. Built from scratch with modular React components, custom Tailwind CSS light-themed gradients, and fluid scroll interactions.',
      image: '/projects/portfolio.jpg',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      github: 'https://github.com/bhumikaamin240879-dotcom'
    }
  ],
  certifications: [
    {
      title: 'Python Bootcamp',
      issuer: 'CodeWithHarry',
      date: 'July 2026',
      credentialId: 'CWH-COMPLETE-PYTHON-BOOTCAMP-LEARN-PYTHON-FROM-SCRATCH-B04CXO0E',
      verificationUrl: 'https://www.codewithharry.com'
    }
  ]
};
