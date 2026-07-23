import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Project } from '../models/project.model.js';
import { Experience } from '../models/experience.model.js';
import { Skill } from '../models/skill.model.js';
import { Testimonial } from '../models/testimonial.model.js';

dotenv.config();

const sampleProjects = [
  {
    title: 'NexusCloud Enterprise Platform',
    slug: 'nexuscloud-enterprise-platform',
    tagline: 'High-throughput microservices dashboard & real-time telemetry suite',
    description: `A state-of-the-art developer platform designed for multi-region cloud infrastructure management. Features real-time WebSocket metrics streaming, distributed trace analysis, automated canary deployment workflows, and sub-50ms query responses.`,
    thumbnail: {
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      alt: 'NexusCloud Dashboard Screenshot',
    },
    techStack: ['React 19', 'Node.js', 'Express', 'MongoDB', 'GSAP', 'TailwindCSS', 'WebSocket'],
    liveUrl: 'https://demo-project.example.com',
    githubUrl: 'https://github.com/example/nexuscloud',
    featured: true,
    category: 'Fullstack Web App',
    order: 1,
    metrics: { views: 1420, likes: 389, stars: 124 },
  },
  {
    title: 'Aura AI Code Orchestrator',
    slug: 'aura-ai-code-orchestrator',
    tagline: 'Autonomous AI pairing assistant with context-aware AST parsing',
    description: `An intelligent code generation and architectural synthesis system powered by LLMs and vector embeddings. Provides interactive code visualization, real-time security auditing, and automated refactoring pipelines.`,
    thumbnail: {
      url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      alt: 'Aura AI Interface',
    },
    techStack: ['React', 'Python', 'FastAPI', 'MongoDB', 'Framer Motion', 'Zustand'],
    liveUrl: 'https://aura.example.com',
    githubUrl: 'https://github.com/example/aura-ai',
    featured: true,
    category: 'Cloud & AI',
    order: 2,
    metrics: { views: 2890, likes: 612, stars: 450 },
  },
  {
    title: 'PulsePay Global Gateway',
    slug: 'pulsepay-global-gateway',
    tagline: 'Ultra-low latency financial transaction hub handling 10k+ TPS',
    description: `Enterprise payment processing engine engineered with strict ACID compliance, fraud detection neural network integration, multi-currency settlement, and zero-downtime database replication.`,
    thumbnail: {
      url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
      alt: 'PulsePay Gateway',
    },
    techStack: ['React 19', 'Node.js', 'MongoDB', 'Redis', 'Docker', 'TailwindCSS'],
    liveUrl: 'https://pulsepay.example.com',
    githubUrl: 'https://github.com/example/pulsepay',
    featured: true,
    category: 'System Architecture',
    order: 3,
    metrics: { views: 980, likes: 215, stars: 98 },
  },
  {
    title: 'Veloce Motion Engine',
    slug: 'veloce-motion-engine',
    tagline: 'GPU-accelerated layout animation library for modern web applications',
    description: `A lightweight open-source micro-animation and smooth scroll layout engine designed for complex web applications. Outperforms traditional CSS animations with fluid 60fps render cycles.`,
    thumbnail: {
      url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
      alt: 'Veloce Engine Demo',
    },
    techStack: ['JavaScript', 'Canvas API', 'GSAP', 'Lenis', 'Vite'],
    liveUrl: 'https://veloce.example.com',
    githubUrl: 'https://github.com/example/veloce-motion',
    featured: false,
    category: 'Open Source',
    order: 4,
    metrics: { views: 3410, likes: 890, stars: 1200 },
  },
];

const sampleExperiences = [
  {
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
    order: 1,
  },
  {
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
    skillsUsed: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Docker', 'AWS'],
    order: 2,
  },
  {
    role: 'Frontend Performance Specialist',
    company: 'PixelCraft Interactive',
    location: 'Remote',
    type: 'Contract',
    startDate: '2019 - 2021',
    endDate: '2021',
    isCurrent: false,
    highlights: [
      'Built award-winning interactive 3D web experiences with Framer Motion, GSAP, and WebGL.',
      'Pioneered smooth-scrolling physics integration (Lenis) and reactive theme switching across client portfolios.',
    ],
    skillsUsed: ['React', 'GSAP', 'Framer Motion', 'Lenis', 'TailwindCSS', 'CSS3/HTML5'],
    order: 3,
  },
];

const sampleSkills = [
  { name: 'React 19 / Vite', category: 'Frontend', iconName: 'FaReact', proficiency: 98, featured: true, order: 1 },
  { name: 'Node.js / Express', category: 'Backend', iconName: 'FaNodeJs', proficiency: 95, featured: true, order: 2 },
  { name: 'MongoDB / Mongoose', category: 'Database & Cloud', iconName: 'SiMongodb', proficiency: 92, featured: true, order: 3 },
  { name: 'TailwindCSS', category: 'Frontend', iconName: 'SiTailwindcss', proficiency: 96, featured: true, order: 4 },
  { name: 'GSAP & ScrollTrigger', category: 'Frontend', iconName: 'SiGsap', proficiency: 94, featured: true, order: 5 },
  { name: 'Framer Motion', category: 'Frontend', iconName: 'SiFramer', proficiency: 93, featured: true, order: 6 },
  { name: 'Lenis Smooth Scroll', category: 'Frontend', iconName: 'FaScroll', proficiency: 90, featured: true, order: 7 },
  { name: 'Zustand & React Query', category: 'Frontend', iconName: 'FaCodeBranch', proficiency: 94, featured: true, order: 8 },
  { name: 'REST API & WebSockets', category: 'Backend', iconName: 'FaServer', proficiency: 95, featured: true, order: 9 },
  { name: 'Docker & CI/CD', category: 'DevOps & Tools', iconName: 'FaDocker', proficiency: 88, featured: false, order: 10 },
  { name: 'System Architecture', category: 'Architecture & Design', iconName: 'FaLayerGroup', proficiency: 95, featured: true, order: 11 },
];

const sampleTestimonials = [
  {
    author: 'Sarah Jenkins',
    title: 'VP of Engineering',
    company: 'Vanguard Systems',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    quote: 'An extraordinarily rare engineer who combines elite UI architectural craft with deep backend systems expertise. Delivered our enterprise cloud platform weeks ahead of deadline with zero bugs.',
    rating: 5,
    featured: true,
  },
  {
    author: 'Marcus Vance',
    title: 'Founder & CEO',
    company: 'HyperScale Labs',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    quote: 'The level of optimization, micro-animation fluidity, and code modularity brought to our products transformed our user retention. A master of the full stack.',
    rating: 5,
    featured: true,
  },
  {
    author: 'Elena Rostova',
    title: 'Lead Product Designer',
    company: 'PixelCraft Interactive',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    quote: 'Brings design mockups to life with pixel-perfect precision and breathtaking motion physics. Absolutely world-class software craft.',
    rating: 5,
    featured: true,
  },
];

export const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio_db';
    await mongoose.connect(mongoUri);

    console.log('[Seed] Clearing existing collections...');
    await Project.deleteMany({});
    await Experience.deleteMany({});
    await Skill.deleteMany({});
    await Testimonial.deleteMany({});

    console.log('[Seed] Populating sample portfolio data...');
    await Project.insertMany(sampleProjects);
    await Experience.insertMany(sampleExperiences);
    await Skill.insertMany(sampleSkills);
    await Testimonial.insertMany(sampleTestimonials);

    console.log('[Seed] Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`[Seed Error] Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[1]?.endsWith('seed.js')) {
  seedDB();
}
