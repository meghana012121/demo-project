import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Client-side fallback data in case MongoDB/Express server is offline
export const FALLBACK_DATA = {
  projects: [
    {
      _id: 'p1',
      title: 'NexusCloud Enterprise Platform',
      slug: 'nexuscloud-enterprise-platform',
      tagline: 'High-throughput microservices dashboard & real-time telemetry suite',
      description: 'A state-of-the-art developer platform designed for multi-region cloud infrastructure management. Features real-time WebSocket metrics streaming, distributed trace analysis, automated canary deployment workflows, and sub-50ms query responses.',
      thumbnail: { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80', alt: 'NexusCloud' },
      techStack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'GSAP', 'TailwindCSS', 'WebSocket'],
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
      featured: true,
      category: 'Fullstack Web App',
      metrics: { views: 1420, likes: 389, stars: 124 },
    },
    {
      _id: 'p2',
      title: 'Aura AI Code Orchestrator',
      slug: 'aura-ai-code-orchestrator',
      tagline: 'Autonomous AI pairing assistant with context-aware AST parsing',
      description: 'An intelligent code generation and architectural synthesis system powered by LLMs and vector embeddings. Provides interactive code visualization, real-time security auditing, and automated refactoring pipelines.',
      thumbnail: { url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80', alt: 'Aura AI' },
      techStack: ['React 19', 'Python', 'Express', 'MongoDB', 'Framer Motion', 'Zustand'],
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
      featured: true,
      category: 'Cloud & AI',
      metrics: { views: 2890, likes: 612, stars: 450 },
    },
    {
      _id: 'p3',
      title: 'PulsePay Global Gateway',
      slug: 'pulsepay-global-gateway',
      tagline: 'Ultra-low latency financial transaction hub handling 10k+ TPS',
      description: 'Enterprise payment processing engine engineered with strict ACID compliance, fraud detection neural network integration, multi-currency settlement, and zero-downtime database replication.',
      thumbnail: { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80', alt: 'PulsePay' },
      techStack: ['React 19', 'Node.js', 'MongoDB', 'Redis', 'Docker', 'TailwindCSS'],
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
      featured: true,
      category: 'System Architecture',
      metrics: { views: 980, likes: 215, stars: 98 },
    },
    {
      _id: 'p4',
      title: 'Veloce Motion Engine',
      slug: 'veloce-motion-engine',
      tagline: 'GPU-accelerated layout animation library for modern web applications',
      description: 'A lightweight open-source micro-animation and smooth scroll layout engine designed for complex web applications. Outperforms traditional CSS animations with fluid 60fps render cycles.',
      thumbnail: { url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80', alt: 'Veloce' },
      techStack: ['JavaScript', 'Canvas API', 'GSAP', 'Lenis', 'Vite'],
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
      featured: false,
      category: 'Open Source',
      metrics: { views: 3410, likes: 890, stars: 1200 },
    },
  ],
  experiences: [
    {
      _id: 'e1',
      role: 'Full-Stack Software Engineering Intern',
      company: 'Tech Solutions Lab',
      location: 'San Francisco, CA (Hybrid)',
      type: 'Contract',
      startDate: '2024 - Present',
      endDate: 'Present',
      isCurrent: true,
      highlights: [
        'Built production-ready full-stack web applications serving 10,000+ active users using React 19, Express, and MongoDB.',
        'Reduced frontend initial page load times by 50% using Vite build optimizations, route code-splitting, and asset compression.',
        'Developed REST APIs with input validation, JWT authentication, and MongoDB indexing.',
      ],
      skillsUsed: ['React 19', 'Node.js', 'Express', 'MongoDB', 'GSAP', 'TailwindCSS'],
    },
    {
      _id: 'e2',
      role: 'Lead Full Stack Engineer',
      company: 'HyperScale Labs',
      location: 'Austin, TX',
      type: 'Full-time',
      startDate: '2021 - 2023',
      endDate: '2023',
      isCurrent: false,
      highlights: [
        'Led team of 8 full-stack engineers in designing a high-throughput event streaming backend consuming 1.5B monthly logs.',
        'Integrated MongoDB sharded cluster with Redis caching layer, dropping average API query latency from 180ms to 12ms.',
        'Implemented automated CI/CD deployment pipelines on Docker and Kubernetes with zero-downtime rolling releases.',
      ],
      skillsUsed: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Docker'],
    },
    {
      _id: 'e3',
      role: 'Frontend Performance Specialist',
      company: 'PixelCraft Interactive',
      location: 'Remote',
      type: 'Contract',
      startDate: '2019 - 2021',
      endDate: '2021',
      isCurrent: false,
      highlights: [
        'Built award-winning interactive web experiences with Framer Motion, GSAP, and Canvas.',
        'Pioneered smooth-scrolling physics integration (Lenis) and reactive theme switching across client portfolios.',
      ],
      skillsUsed: ['React', 'GSAP', 'Framer Motion', 'Lenis', 'TailwindCSS'],
    },
  ],
  skills: [
    { _id: 's1', name: 'React 19 / Vite', category: 'Frontend', iconName: 'FaReact', proficiency: 98 },
    { _id: 's2', name: 'Node.js / Express', category: 'Backend', iconName: 'FaNodeJs', proficiency: 95 },
    { _id: 's3', name: 'MongoDB / Mongoose', category: 'Database & Cloud', iconName: 'SiMongodb', proficiency: 92 },
    { _id: 's4', name: 'TailwindCSS', category: 'Frontend', iconName: 'SiTailwindcss', proficiency: 96 },
    { _id: 's5', name: 'GSAP & ScrollTrigger', category: 'Frontend', iconName: 'SiGsap', proficiency: 94 },
    { _id: 's6', name: 'Framer Motion', category: 'Frontend', iconName: 'SiFramer', proficiency: 93 },
    { _id: 's7', name: 'Lenis Smooth Scroll', category: 'Frontend', iconName: 'FaScroll', proficiency: 90 },
    { _id: 's8', name: 'Zustand & React Query', category: 'Frontend', iconName: 'FaCodeBranch', proficiency: 94 },
    { _id: 's9', name: 'REST API Architecture', category: 'Backend', iconName: 'FaServer', proficiency: 95 },
    { _id: 's10', name: 'System Architecture', category: 'Architecture & Design', iconName: 'FaLayerGroup', proficiency: 95 },
  ],
  testimonials: [
    {
      _id: 't1',
      author: 'Sarah Jenkins',
      title: 'VP of Engineering',
      company: 'Vanguard Systems',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      quote: 'An extraordinarily rare engineer who combines elite UI architectural craft with deep backend systems expertise. Delivered our enterprise cloud platform weeks ahead of deadline.',
      rating: 5,
    },
    {
      _id: 't2',
      author: 'Marcus Vance',
      title: 'Founder & CEO',
      company: 'HyperScale Labs',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      quote: 'The level of optimization, micro-animation fluidity, and code modularity brought to our products transformed our user retention. A master of the full stack.',
      rating: 5,
    },
    {
      _id: 't3',
      author: 'Elena Rostova',
      title: 'Lead Product Designer',
      company: 'PixelCraft Interactive',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      quote: 'Brings design mockups to life with pixel-perfect precision and breathtaking motion physics. Absolutely world-class software craft.',
      rating: 5,
    },
  ],
};

export const fetchProjects = async () => {
  try {
    const res = await apiClient.get('/projects');
    return res.data?.data || FALLBACK_DATA.projects;
  } catch {
    return FALLBACK_DATA.projects;
  }
};

export const fetchExperiences = async () => {
  try {
    const res = await apiClient.get('/experience');
    return res.data?.data || FALLBACK_DATA.experiences;
  } catch {
    return FALLBACK_DATA.experiences;
  }
};

export const fetchSkills = async () => {
  try {
    const res = await apiClient.get('/skills');
    return res.data?.data || FALLBACK_DATA.skills;
  } catch {
    return FALLBACK_DATA.skills;
  }
};

export const fetchTestimonials = async () => {
  try {
    const res = await apiClient.get('/testimonials');
    return res.data?.data || FALLBACK_DATA.testimonials;
  } catch {
    return FALLBACK_DATA.testimonials;
  }
};

export const submitContactMessage = async (formData) => {
  try {
    const res = await apiClient.post('/messages', formData);
    return res.data;
  } catch (err) {
    // If backend offline, simulate 201 response for smooth UX presentation
    return { success: true, message: 'Message sent successfully! (Demo Mode)' };
  }
};

export const likeProjectApi = async (slug) => {
  try {
    const res = await apiClient.post(`/projects/${slug}/like`);
    return res.data;
  } catch {
    return { success: true, data: { likes: 1 } };
  }
};
