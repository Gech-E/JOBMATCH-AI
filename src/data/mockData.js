export const currentUser = {
  id: '1',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@email.com',
  avatar: null,
  title: 'Senior Frontend Developer',
  location: 'San Francisco, CA',
  matchScore: 87,
  profileCompletion: 72,
  skills: ['React', 'TypeScript', 'Node.js', 'Python', 'GraphQL', 'AWS', 'Docker', 'Figma'],
  missingSkills: ['Kubernetes', 'Go', 'Rust', 'Machine Learning'],
  experience: [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      startDate: '2022-01',
      endDate: 'Present',
      description: 'Lead frontend architecture for enterprise SaaS platform serving 50K+ users.'
    },
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      location: 'Remote',
      startDate: '2019-06',
      endDate: '2021-12',
      description: 'Built React-based dashboards and data visualization tools.'
    },
    {
      id: 3,
      title: 'Junior Developer',
      company: 'WebAgency',
      location: 'New York, NY',
      startDate: '2017-03',
      endDate: '2019-05',
      description: 'Developed responsive websites and e-commerce solutions.'
    }
  ],
  education: [
    {
      id: 1,
      degree: 'B.S. Computer Science',
      school: 'UC Berkeley',
      year: '2017'
    }
  ]
};

export const jobs = [
  {
    id: '1',
    title: 'Senior Full Stack Engineer',
    company: 'Google',
    companyLogo: '🟢',
    location: 'Mountain View, CA',
    salary: '$180K - $250K',
    type: 'Full-time',
    remote: 'Hybrid',
    matchScore: 95,
    postedDate: '2 days ago',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'GraphQL'],
    matchedSkills: ['React', 'TypeScript', 'Node.js', 'Python', 'GraphQL'],
    missingSkills: [],
    description: 'Join our team building next-generation cloud infrastructure products used by millions of developers worldwide.',
    whyMatch: 'Your extensive React and TypeScript experience perfectly aligns with this role. Your cloud experience with AWS translates well to GCP.',
    benefits: ['Health & Dental', '401k Match', 'Unlimited PTO', 'Learning Budget']
  },
  {
    id: '2',
    title: 'Lead Frontend Architect',
    company: 'Stripe',
    companyLogo: '🟣',
    location: 'San Francisco, CA',
    salary: '$200K - $280K',
    type: 'Full-time',
    remote: 'Hybrid',
    matchScore: 92,
    postedDate: '1 day ago',
    skills: ['React', 'TypeScript', 'GraphQL', 'Design Systems', 'Performance'],
    matchedSkills: ['React', 'TypeScript', 'GraphQL'],
    missingSkills: ['Design Systems'],
    description: 'Architect and lead the frontend infrastructure powering financial tools for millions of businesses.',
    whyMatch: 'Your senior frontend experience and GraphQL skills make you an excellent fit. Your SaaS background is highly relevant.',
    benefits: ['Equity Package', 'Health Insurance', 'Remote Flexible', 'Conference Budget']
  },
  {
    id: '3',
    title: 'Staff Software Engineer',
    company: 'Netflix',
    companyLogo: '🔴',
    location: 'Los Gatos, CA',
    salary: '$220K - $350K',
    type: 'Full-time',
    remote: 'Onsite',
    matchScore: 88,
    postedDate: '3 days ago',
    skills: ['React', 'Node.js', 'Python', 'AWS', 'Microservices'],
    matchedSkills: ['React', 'Node.js', 'Python', 'AWS'],
    missingSkills: ['Microservices'],
    description: 'Build and scale the streaming platform that serves 250M+ subscribers globally.',
    whyMatch: 'Strong match on core tech stack. Your experience with large-scale applications and AWS aligns well with Netflix\'s infrastructure.',
    benefits: ['Top-of-Market Pay', 'Unlimited PTO', 'Stock Options']
  },
  {
    id: '4',
    title: 'Senior React Developer',
    company: 'Shopify',
    companyLogo: '🟡',
    location: 'Remote',
    salary: '$160K - $220K',
    type: 'Full-time',
    remote: 'Remote',
    matchScore: 85,
    postedDate: '5 days ago',
    skills: ['React', 'TypeScript', 'GraphQL', 'Ruby', 'Docker'],
    matchedSkills: ['React', 'TypeScript', 'GraphQL', 'Docker'],
    missingSkills: ['Ruby'],
    description: 'Help millions of entrepreneurs build their businesses with powerful e-commerce tools.',
    whyMatch: 'Excellent React and TypeScript proficiency. Your Docker experience is a plus. Consider learning Ruby to strengthen your candidacy.',
    benefits: ['Fully Remote', 'Health Benefits', 'Learning Stipend', 'Home Office Budget']
  },
  {
    id: '5',
    title: 'Frontend Platform Engineer',
    company: 'Vercel',
    companyLogo: '⚫',
    location: 'Remote',
    salary: '$170K - $240K',
    type: 'Full-time',
    remote: 'Remote',
    matchScore: 91,
    postedDate: '1 day ago',
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Edge Computing'],
    matchedSkills: ['React', 'TypeScript', 'Node.js'],
    missingSkills: ['Edge Computing'],
    description: 'Build the future of web development. Work on Next.js and the Vercel platform used by millions.',
    whyMatch: 'Your React and Node.js expertise are core requirements. This role would let you work on cutting-edge web technologies.',
    benefits: ['Remote-First', 'Equity', 'Flexible Hours', 'Annual Retreat']
  },
  {
    id: '6',
    title: 'UI Engineering Manager',
    company: 'Figma',
    companyLogo: '🟠',
    location: 'San Francisco, CA',
    salary: '$190K - $260K',
    type: 'Full-time',
    remote: 'Hybrid',
    matchScore: 78,
    postedDate: '1 week ago',
    skills: ['React', 'TypeScript', 'WebGL', 'Team Leadership', 'Performance'],
    matchedSkills: ['React', 'TypeScript'],
    missingSkills: ['WebGL', 'Team Leadership'],
    description: 'Lead a team of UI engineers building the collaborative design platform used by millions.',
    whyMatch: 'Your strong frontend skills and Figma experience make you a cultural fit. Consider gaining leadership experience.',
    benefits: ['Health & Wellness', 'Equity', 'Parental Leave', 'Learning Budget']
  }
];

export const notifications = [
  {
    id: 1,
    type: 'match',
    title: 'New Job Match!',
    message: 'Senior Full Stack Engineer at Google matches 95% with your profile',
    time: '5 minutes ago',
    read: false,
    icon: '🎯'
  },
  {
    id: 2,
    type: 'application',
    title: 'Application Viewed',
    message: 'Your application for Lead Frontend Architect at Stripe has been viewed',
    time: '2 hours ago',
    read: false,
    icon: '👀'
  },
  {
    id: 3,
    type: 'insight',
    title: 'New AI Insight',
    message: 'Adding Kubernetes to your skills could increase matches by 15%',
    time: '4 hours ago',
    read: true,
    icon: '💡'
  },
  {
    id: 4,
    type: 'application',
    title: 'Interview Scheduled',
    message: 'Netflix has scheduled an interview for Staff Software Engineer',
    time: '1 day ago',
    read: true,
    icon: '📅'
  },
  {
    id: 5,
    type: 'match',
    title: '3 New Matches',
    message: 'We found 3 new jobs matching your profile this week',
    time: '2 days ago',
    read: true,
    icon: '✨'
  },
  {
    id: 6,
    type: 'system',
    title: 'Profile Update Suggestion',
    message: 'Complete your education section to improve match accuracy',
    time: '3 days ago',
    read: true,
    icon: '📝'
  }
];

export const skillGapData = [
  { skill: 'React', level: 95, category: 'Frontend' },
  { skill: 'TypeScript', level: 90, category: 'Frontend' },
  { skill: 'Node.js', level: 85, category: 'Backend' },
  { skill: 'Python', level: 75, category: 'Backend' },
  { skill: 'GraphQL', level: 80, category: 'API' },
  { skill: 'AWS', level: 70, category: 'Cloud' },
  { skill: 'Docker', level: 65, category: 'DevOps' },
  { skill: 'Kubernetes', level: 20, category: 'DevOps' },
  { skill: 'Go', level: 10, category: 'Backend' },
  { skill: 'Machine Learning', level: 15, category: 'AI/ML' }
];

export const learningPaths = [
  {
    id: 1,
    title: 'Kubernetes Mastery',
    provider: 'Udemy',
    duration: '20 hours',
    relevance: 94,
    icon: '🐳',
    description: 'Complete guide to K8s from beginner to production deployment.',
    impact: '+15% more job matches'
  },
  {
    id: 2,
    title: 'System Design Interview',
    provider: 'Educative',
    duration: '40 hours',
    relevance: 89,
    icon: '🏗️',
    description: 'Master distributed systems design for senior engineering roles.',
    impact: '+12% match improvement'
  },
  {
    id: 3,
    title: 'Go Programming Language',
    provider: 'Coursera',
    duration: '30 hours',
    relevance: 82,
    icon: '🔵',
    description: 'Learn Go for building high-performance backend services.',
    impact: '+10% more matches'
  },
  {
    id: 4,
    title: 'ML Engineering Fundamentals',
    provider: 'Fast.ai',
    duration: '60 hours',
    relevance: 76,
    icon: '🧠',
    description: 'Practical ML engineering for software developers.',
    impact: '+8% match improvement'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Alex Rivera',
    role: 'Software Engineer at Meta',
    content: 'JobMatch AI found me my dream role in 2 weeks. The skill gap analysis was incredibly accurate and helped me prepare for interviews.',
    avatar: '👨‍💻',
    rating: 5
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Data Scientist at Amazon',
    content: 'The AI matching is next-level. It understood my experience beyond just keywords and connected me with roles that truly fit.',
    avatar: '👩‍🔬',
    rating: 5
  },
  {
    id: 3,
    name: 'Marcus Chen',
    role: 'Product Manager at Spotify',
    content: 'I was struggling with career direction. The AI insights and career trajectory suggestions gave me clarity and confidence.',
    avatar: '👨‍💼',
    rating: 5
  }
];

export const careerTrajectory = [
  { year: '2017', role: 'Junior Developer', level: 1 },
  { year: '2019', role: 'Frontend Developer', level: 2 },
  { year: '2022', role: 'Senior Frontend Dev', level: 3 },
  { year: '2025', role: 'Lead/Staff Engineer', level: 4, projected: true },
  { year: '2027', role: 'Engineering Manager', level: 5, projected: true }
];

export const chatMessages = [
  {
    id: 1,
    role: 'assistant',
    content: "Hi Sarah! 👋 I'm your AI career assistant. I can help you find jobs, improve your profile, or answer career questions. What would you like to explore today?"
  }
];
