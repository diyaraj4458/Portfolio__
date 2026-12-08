export interface SocialLinks {
  github: string
  linkedin: string
  email: string
  githubHandle: string
  linkedinHandle: string
}

export interface SkillCategory {
  id: string
  title: string
  subtitle: string
  accent: 'purple' | 'blue' | 'violet' | 'cyan' | 'indigo'
  skills: Array<{
    name: string
    tag?: string
  }>
}

export interface ProjectItem {
  id: string
  title: string
  category: 'Full-Stack (MERN)' | 'AI / ML & Flask'
  stackLabel: string
  previewVariant: 'vtravel' | 'shopez' | 'health-ml' | 'chatbot'
  imageUrl?: string
  problemStatement: string
  description: string
  technologies: string[]
  highlights: string[]
  githubUrl: string
  githubIsPlaceholder?: boolean
  liveDemoUrl?: string
  demoIsPlaceholder?: boolean
}

export interface EducationEntry {
  id: string
  degree: string
  institution: string
  graduationYear: string
  cgpa: string
  highlights: string[]
  coursework: string[]
}

export type RecognitionCategory =
  | 'Technical Certifications'
  | 'Coding Achievements'

export interface RecognitionItem {
  id: string
  category: RecognitionCategory
  title: string
  issuerOrEvent: string
  dateOrMetric: string
  details: string
  credentialUrl?: string
}

export interface StrengthItem {
  id: string
  title: string
  description: string
}

export const profileConfig = {
  name: 'DIYA RAJ',
  displayName: 'Diya Raj',
  initials: 'DR',
  availabilityBadge: 'Open to Entry-Level Opportunities',
  mainTitle: 'Aspiring Software Developer',
  subHeadline: 'B.Tech in Computer Science & Engineering · VIT Bhopal University (2026)',
  graduationYear: '2026',
  cgpa: '8.53',
  leetcodeCount: '400+',
  supportingText:
    'A 2026 Computer Science & Engineering graduate from VIT Bhopal University with a passion for turning ideas into reliable web and AI-powered applications. Backed by 400+ LeetCode problem solutions and hands-on MERN Stack and Flask projects, I am eager to contribute and grow in entry-level software development roles.',
  resumeFilePath: '/Diya-Raj-Resume-Placeholder.pdf',
  resumeFileName: 'Diya-Raj-Resume-Placeholder.pdf',
  socials: {
    github: 'https://github.com/your-github-username',
    linkedin: 'https://www.linkedin.com/in/your-linkedin-profile',
    email: 'diya.raj1511@gmail.com',
    githubHandle: 'github.com/your-github-username',
    linkedinHandle: 'linkedin.com/in/your-linkedin-profile',
  } satisfies SocialLinks,
}

export const aboutContent = {
  eyebrow: 'About Me',
  heading: 'Computer Science graduate focused on clean code and practical engineering.',
  paragraphs: [
    'I am Diya Raj, a 2026 B.Tech Computer Science & Engineering graduate from VIT Bhopal University (CGPA: 8.53). I enjoy building modern web applications and exploring how software engineering and machine learning come together to solve real-world problems.',
    'Through my academic journey and personal projects, I have worked across the MERN Stack (MongoDB, Express.js, React, Node.js) to build full-stack web platforms like VTravel Buddy and ShopEZ, as well as Python, Flask, TensorFlow, and Keras for machine learning and NLP projects.',
    'Alongside development, I actively sharpen my data structures and algorithmic thinking—having solved 400+ problems on LeetCode. I am looking for entry-level software developer opportunities where I can learn from experienced engineers, write maintainable code, and make meaningful contributions from day one.',
  ],
  highlights: [
    { label: 'Education', value: 'B.Tech CSE · 2026' },
    { label: 'CGPA', value: '8.53 / 10' },
    { label: 'LeetCode', value: '400+ Solved' },
  ],
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive, component-driven web interfaces',
    accent: 'blue',
    skills: [
      { name: 'React', tag: 'Component UI' },
      { name: 'JavaScript', tag: 'ES6+' },
      { name: 'HTML', tag: 'Semantic' },
      { name: 'CSS', tag: 'Responsive' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Frameworks',
    subtitle: 'Server-side APIs and web application routing',
    accent: 'purple',
    skills: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'REST APIs' },
      { name: 'Flask', tag: 'Python Web' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    subtitle: 'Document and relational data management',
    accent: 'cyan',
    skills: [
      { name: 'MongoDB', tag: 'NoSQL' },
      { name: 'MySQL', tag: 'Relational SQL' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core computer science, OOP, and DSA foundations',
    accent: 'violet',
    skills: [
      { name: 'Java', tag: 'OOP & DSA' },
      { name: 'Python', tag: 'ML & Backend' },
      { name: 'C++', tag: 'Problem Solving' },
      { name: 'C', tag: 'Fundamentals' },
    ],
  },
  {
    id: 'ml-cloud-tools',
    title: 'AI/ML, Cloud & Tools',
    subtitle: 'Machine learning libraries, cloud basics, and workflow tools',
    accent: 'indigo',
    skills: [
      { name: 'TensorFlow', tag: 'Deep Learning' },
      { name: 'Keras', tag: 'NLP Models' },
      { name: 'AWS', tag: 'Cloud Basics' },
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'VS Code', tag: 'IDE' },
      { name: 'Postman', tag: 'API Testing' },
    ],
  },
]

export const projectsData: ProjectItem[] = [
  {
    id: 'vtravel-buddy',
    title: 'VTravel Buddy',
    category: 'Full-Stack (MERN)',
    stackLabel: 'MERN Stack Platform',
    previewVariant: 'vtravel',
    problemStatement:
      'Coordinating trips and finding compatible travel companions often breaks down across scattered chats and unorganized plans.',
    description:
      'A MERN Stack travel matching and trip coordination platform designed to connect travelers and streamline shared trip planning within one full-stack web application.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript'],
    highlights: [
      'Full-stack MERN architecture uniting frontend views, REST APIs, and MongoDB storage',
      'Designed around travel matching and structured trip coordination workflows',
      'Built as a responsive web application using React and modular Express.js routes',
    ],
    githubUrl: 'https://github.com/your-github-username/vtravel-buddy',
    githubIsPlaceholder: true,
    liveDemoUrl: 'https://your-vtravel-buddy-demo.example.com',
    demoIsPlaceholder: true,
  },
  {
    id: 'shopez',
    title: 'ShopEZ',
    category: 'Full-Stack (MERN)',
    stackLabel: 'MERN Stack E-Commerce',
    previewVariant: 'shopez',
    problemStatement:
      'Online shoppers and storefronts need a clean, cohesive interface paired with reliable backend data handling for browsing and ordering products.',
    description:
      'A MERN Stack e-commerce application combining a React storefront with Node.js, Express.js, and MongoDB for product catalog and application state management.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'HTML', 'CSS'],
    highlights: [
      'End-to-end MERN Stack architecture separating UI components from backend API logic',
      'Structured MongoDB data models managed through Express.js and Node.js',
      'Focused on responsive storefront usability across desktop and mobile screens',
    ],
    githubUrl: 'https://github.com/your-github-username/shopez',
    githubIsPlaceholder: true,
    liveDemoUrl: 'https://your-shopez-demo.example.com',
    demoIsPlaceholder: true,
  },
  {
    id: 'kidney-diabetes-prediction',
    title: 'Kidney & Diabetes Prediction',
    category: 'AI / ML & Flask',
    stackLabel: 'Flask & Machine Learning',
    previewVariant: 'health-ml',
    problemStatement:
      'Turning trained machine learning models into accessible tools requires a simple web interface where users can submit clinical inputs and view predictions.',
    description:
      'A Flask and machine learning project built to provide kidney disease and diabetes risk prediction through a Python-powered web application.',
    technologies: ['Python', 'Flask', 'Machine Learning', 'HTML', 'CSS'],
    highlights: [
      'Combines trained machine learning prediction workflows with a lightweight Flask backend',
      'Web-based input interface designed for straightforward parameter submission and output display',
      'Applies Python data processing and model inference in a practical healthcare-themed project',
    ],
    githubUrl: 'https://github.com/your-github-username/kidney-diabetes-prediction',
    githubIsPlaceholder: true,
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    category: 'AI / ML & Flask',
    stackLabel: 'NLP · TensorFlow · Keras · Flask',
    previewVariant: 'chatbot',
    problemStatement:
      'Standard keyword-matching bots struggle with natural user phrasing; an NLP pipeline helps interpret conversational intent more flexibly.',
    description:
      'An NLP-based conversational chatbot powered by TensorFlow and Keras models, served through a Flask web backend for interactive user queries.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'NLP', 'Flask'],
    highlights: [
      'Natural Language Processing pipeline built using TensorFlow and Keras',
      'Flask server integration connecting the trained NLP model to a web chat interface',
      'Demonstrates practical integration of deep learning libraries with Python web development',
    ],
    githubUrl: 'https://github.com/your-github-username/ai-chatbot',
    githubIsPlaceholder: true,
  },
]

export const educationData: EducationEntry[] = [
  {
    id: 'vit-bhopal-btech',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'VIT Bhopal University',
    graduationYear: '2026',
    cgpa: '8.53 CGPA',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Web Technologies',
      'Machine Learning & NLP',
    ],
    highlights: [
      'Graduating in 2026 with an 8.53 CGPA in Computer Science & Engineering',
      '400+ algorithmic problems solved on LeetCode',
      'Applied coursework across full-stack MERN and Python/Flask ML projects',
    ],
  },
]

export const recognitionCategories: RecognitionCategory[] = [
  'Technical Certifications',
  'Coding Achievements',
]

export const recognitionData: RecognitionItem[] = [
  {
    id: 'ibm-gen-ai',
    category: 'Technical Certifications',
    title: 'IBM Generative AI',
    issuerOrEvent: 'IBM',
    dateOrMetric: 'Verified Certification',
    details:
      'Completed certification covering generative AI concepts, foundational models, and practical applications.',
    credentialUrl: 'https://your-credential-link.example.com/ibm-genai',
  },
  {
    id: 'mern-stack-cert',
    category: 'Technical Certifications',
    title: 'MERN Stack Certification',
    issuerOrEvent: 'Full-Stack Web Development',
    dateOrMetric: 'Verified Certification',
    details:
      'Completed structured training across MongoDB, Express.js, React, and Node.js full-stack application development.',
    credentialUrl: 'https://your-credential-link.example.com/mern-stack',
  },
  {
    id: 'leetcode-400',
    category: 'Coding Achievements',
    title: '400+ Problems Solved on LeetCode',
    issuerOrEvent: 'LeetCode',
    dateOrMetric: '400+ Solved',
    details:
      'Consistent practice in data structures, algorithms, recursion, dynamic programming, trees, and problem-solving patterns.',
    credentialUrl: 'https://leetcode.com/u/your-leetcode-username',
  },
]

export const strengthsData: StrengthItem[] = [
  {
    id: 'learn',
    title: 'Strong Willingness to Learn',
    description:
      'Motivated to absorb engineering best practices, team workflows, and constructive code reviews as I start my career.',
  },
  {
    id: 'problem-solving',
    title: 'Problem-Solving Mindset',
    description:
      'Built through 400+ LeetCode problems—breaking complex requirements into structured, testable logic.',
  },
  {
    id: 'fundamentals',
    title: 'Programming Fundamentals',
    description:
      'Solid academic grounding in Java, C, C++, Python, OOP, DBMS, and core data structures from my B.Tech CSE curriculum.',
  },
  {
    id: 'responsive-web',
    title: 'Responsive Web Applications',
    description:
      'Hands-on experience building full-stack MERN applications like VTravel Buddy and ShopEZ with clean UI and REST APIs.',
  },
  {
    id: 'new-tech',
    title: 'Exploring New Technologies',
    description:
      'Curious beyond a single stack—exploring Flask, TensorFlow, Keras, and AWS alongside modern JavaScript web tools.',
  },
  {
    id: 'collaboration',
    title: 'Adaptability & Collaboration',
    description:
      'Comfortable with Git/GitHub version control, Postman API testing, and adapting quickly in collaborative team environments.',
  },
]

export const contactConfig = {
  heading: "Let's Connect and Build Something Great!",
  subheading:
    'I am a 2026 Computer Science & Engineering graduate actively seeking entry-level software developer and frontend developer roles. Let’s connect!',
  availabilityNote: 'Open to Entry-Level Software & Frontend Developer Roles (2026)',
  formEndpointConfigured: true,
}
