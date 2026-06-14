export const projects = [
  {
    id: 1,
    title: 'MediConnect',
    subtitle: 'Microservices Healthcare SaaS Platform',
    description:
      'Architected a microservices healthcare platform with API Gateway, Eureka service discovery, and JWT authentication — enabling independently deployable Patient, Doctor, and Admin modules. Redis caching reduced DB calls by 40%.',
    tech: ['Java 17', 'Spring Boot', 'React.js', 'MySQL', 'Redis', 'Docker', 'Gemini API'],
    github: 'https://github.com/babumatlori',
    live: 'https://mediconnect-babu.vercel.app/',   // add after deployment
    featured: true,
  },
  {
    id: 2,
    title: 'College Event Management System',
    subtitle: 'Full Stack RBAC Platform',
    description:
      'Full-stack event management system with secure authentication and RBAC for Admin, Student, and Faculty roles — digitising registration, approval, and participation workflows with optimised MySQL queries (35% faster API response).',
    tech: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Apache Tomcat'],
    github: 'https://github.com/babumatlori',
    live: '',
    featured: true,
  },
]
