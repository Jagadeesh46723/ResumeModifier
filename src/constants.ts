
import { ResumeData } from './types';

export const INITIAL_RESUME: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    linkedin: '',
    website: '',
    location: '',
    title: '',
  },
  visibleSections: {
    summary: true,
    experience: true,
    education: true,
    skills: true,
    projects: true,
    certifications: false,
    awards: false,
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  awards: [],
};

export const PLACEHOLDER_RESUME: ResumeData = {
  personalInfo: {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '(555) 123-4567',
    linkedin: 'linkedin.com/in/johndoe',
    website: 'github.com/johndoe',
    location: 'San Francisco, CA',
    title: 'Senior Full Stack Engineer',
  },
  visibleSections: {
    summary: true,
    experience: true,
    education: true,
    skills: true,
    projects: true,
    certifications: true,
    awards: true,
  },
  summary: 'Results-driven Senior Software Engineer with over 7 years of experience in designing and deploying scalable web applications and microservices. Proven track record of optimizing system performance by 40% and leading cross-functional teams to deliver high-impact projects on time. Expert in modern JavaScript ecosystems, cloud architecture, and agile methodologies. Passionate about mentoring junior developers and driving engineering best practices.',
  experience: [
    {
      id: '1',
      company: 'TechFlow Solutions',
      position: 'Senior Software Engineer',
      startDate: '2021-03',
      endDate: 'Present',
      description: [
        'Architected and led the migration of a legacy monolithic application to a microservices architecture using Node.js and Docker, improving system scalability and reducing deployment time by 50%.',
        'Managed a cross-functional team of 6 developers, conducting code reviews, facilitating daily stand-ups, and implementing CI/CD pipelines that increased deployment frequency by 200%.',
        'Optimized PostgreSQL database queries and implemented Redis caching strategies, resulting in a 30% reduction in average API response times and improved user retention.'
      ]
    },
    {
      id: '2',
      company: 'WebWorks Inc.',
      position: 'Software Developer',
      startDate: '2018-06',
      endDate: '2021-02',
      description: [
        'Developed and maintained client-facing e-commerce platforms using React, Redux, and TypeScript, serving over 50,000 daily active users with 99.9% uptime.',
        'Collaborated closely with UX/UI designers to implement responsive, accessible front-end components, increasing mobile conversion rates by 15%.',
        'Integrated third-party payment gateways (Stripe, PayPal) and built secure authentication flows using OAuth2 and JWT.'
      ]
    },
    {
      id: '3',
      company: 'Creative Bits Agency',
      position: 'Junior Web Developer',
      startDate: '2016-05',
      endDate: '2018-05',
      description: [
        'Built and deployed custom WordPress themes and plugins for diverse SMB clients, ensuring cross-browser compatibility and SEO optimization.',
        'Assisted in the development of a hybrid mobile application using React Native, enabling the company to expand its service offerings.',
        'Automated regression testing using Selenium, reducing manual QA time by 10 hours per sprint.'
      ]
    }
  ],
  education: [
    {
      id: '1',
      institution: 'University of California, Berkeley',
      degree: 'M.S. Computer Science',
      startDate: '2014-09',
      endDate: '2016-05',
      description: 'Specialized in Distributed Systems and Artificial Intelligence. Thesis on optimizing load balancing in cloud environments.'
    },
    {
      id: '2',
      institution: 'University of California, Davis',
      degree: 'B.S. Computer Science',
      startDate: '2010-09',
      endDate: '2014-05',
      description: 'Graduated with Honors (GPA 3.8). Vice President of the ACM Student Chapter.'
    }
  ],
  skills: [
    'JavaScript (ES6+)', 'TypeScript', 'React', 'Node.js', 'Next.js', 
    'Python', 'AWS (EC2, S3, Lambda)', 'Docker', 'Kubernetes', 
    'GraphQL', 'PostgreSQL', 'Redis', 'CI/CD (Jenkins, GitHub Actions)', 
    'Agile/Scrum', 'System Design'
  ],
  projects: [
    {
      id: 'p1',
      name: 'CloudScale Dashboard',
      description: 'A real-time analytics dashboard for monitoring cloud infrastructure health and costs.',
      technologies: ['React', 'D3.js', 'AWS CloudWatch API', 'Serverless'],
      link: 'github.com/johndoe/cloudscale'
    },
    {
      id: 'p2',
      name: 'TaskMaster Pro',
      description: 'Collaborative project management tool featuring real-time updates and team chat.',
      technologies: ['Vue.js', 'Firebase', 'Socket.io', 'Tailwind CSS'],
      link: 'taskmaster.io'
    }
  ],
  certifications: [
    {
      id: 'c1',
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023'
    },
    {
      id: 'c2',
      name: 'Certified Kubernetes Administrator (CKA)',
      issuer: 'The Linux Foundation',
      date: '2022'
    }
  ],
  awards: [
    {
      id: 'a1',
      title: 'Employee of the Year',
      issuer: 'TechFlow Solutions',
      date: '2022',
      description: 'Awarded for outstanding contribution to the microservices migration project.'
    }
  ]
};

export const MOCK_OPTIMIZATION = {
    score: 85,
    feedback: ["Great quantification of achievements", "Add more action verbs"],
    missingKeywords: ["React", "TypeScript"],
    optimizedResume: INITIAL_RESUME
}

export const SAMPLE_RESUME_TEXT = `
John Doe
Senior Software Engineer
San Francisco, CA
john.doe@example.com
(555) 123-4567

Summary:
Innovative Senior Software Engineer with 7+ years of experience. Expert in React, Node.js, and cloud architecture.

Experience:
Senior Software Engineer at TechFlow Solutions (2021-Present)
- Led migration to microservices, reducing deployment time by 50%.
- Mentored team of 6 developers.
- Optimized database queries, improving response times by 30%.

Software Developer at WebWorks Inc. (2018-2021)
- Developed e-commerce platforms for 50k+ daily users.
- Increased mobile conversion rates by 15%.

Junior Web Developer at Creative Bits (2016-2018)
- Built custom websites and plugins.

Education:
MS Computer Science, UC Berkeley (2014-2016)
BS Computer Science, UC Davis (2010-2014)

Skills:
JavaScript, React, Node.js, AWS, Docker, Python, SQL

Certifications:
AWS Certified Solutions Architect - Amazon Web Services (2023)
Certified Kubernetes Administrator - Linux Foundation (2022)

Awards:
Employee of the Year (2022) - TechFlow Solutions
`;
