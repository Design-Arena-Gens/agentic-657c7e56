'use client'

import { FaGithub, FaLinkedin, FaEnvelope, FaReact, FaAngular, FaNodeJs, FaGitAlt } from 'react-icons/fa'
import { SiTypescript, SiJavascript, SiNextdotjs, SiTailwindcss, SiRedux } from 'react-icons/si'
import styles from './page.module.css'

export default function Home() {
  const skills = [
    { name: 'React', icon: <FaReact />, color: '#61DAFB' },
    { name: 'Angular', icon: <FaAngular />, color: '#DD0031' },
    { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
    { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
    { name: 'Next.js', icon: <SiNextdotjs />, color: '#FFFFFF' },
    { name: 'Redux', icon: <SiRedux />, color: '#764ABC' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
    { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
    { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
  ]

  const projects = [
    {
      title: 'E-Commerce Platform',
      tech: 'React, Redux, TypeScript, Stripe API',
      description: 'Full-featured e-commerce platform with cart management, payment integration, and admin dashboard. Implemented responsive design and optimized performance.',
      highlights: ['Real-time inventory', 'Secure payments', 'Admin analytics']
    },
    {
      title: 'Task Management App',
      tech: 'Angular, RxJS, Firebase',
      description: 'Collaborative task management system with real-time updates, drag-and-drop functionality, and team collaboration features.',
      highlights: ['Real-time sync', 'Drag & drop', 'Team collaboration']
    },
    {
      title: 'Analytics Dashboard',
      tech: 'React, Next.js, Chart.js, REST API',
      description: 'Interactive analytics dashboard with data visualization, filtering, and export capabilities. Server-side rendering for optimal SEO.',
      highlights: ['Data visualization', 'SSR/SSG', 'Export features']
    },
    {
      title: 'Social Media App',
      tech: 'Angular, NgRx, WebSocket',
      description: 'Social networking platform with real-time messaging, post sharing, and user profiles. Implemented state management and lazy loading.',
      highlights: ['Real-time chat', 'State management', 'Lazy loading']
    }
  ]

  const experience = [
    {
      role: 'Frontend Developer',
      company: 'Tech Solutions Inc.',
      period: '2023 - Present',
      achievements: [
        'Led migration of legacy Angular app to React, improving performance by 40%',
        'Implemented component library used across 5+ products',
        'Mentored junior developers and conducted code reviews'
      ]
    },
    {
      role: 'Junior Frontend Developer',
      company: 'Digital Innovations',
      period: '2022 - 2023',
      achievements: [
        'Built responsive web applications using React and Angular',
        'Collaborated with UX designers to implement pixel-perfect interfaces',
        'Optimized application bundle size by 30% through code splitting'
      ]
    }
  ]

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Frontend Developer
              <span className={styles.highlight}> with Passion</span>
            </h1>
            <p className={styles.heroSubtitle}>
              3 years of crafting exceptional web experiences with React & Angular
            </p>
            <div className={styles.cta}>
              <a href="#projects" className={styles.btnPrimary}>View Projects</a>
              <a href="#contact" className={styles.btnSecondary}>Get In Touch</a>
            </div>
            <div className={styles.socials}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="mailto:developer@example.com" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.about} id="about">
        <div className="container">
          <h2 className={styles.sectionTitle}>About Me</h2>
          <div className={styles.aboutContent}>
            <p>
              I'm a passionate Frontend Developer with 3 years of experience building modern,
              responsive web applications. My expertise spans both React and Angular ecosystems,
              with a strong focus on creating intuitive user interfaces and optimal user experiences.
            </p>
            <p>
              I thrive on solving complex problems, writing clean and maintainable code, and
              staying current with the latest web technologies. My approach combines technical
              excellence with a keen eye for design and user experience.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className={styles.skills} id="skills">
        <div className="container">
          <h2 className={styles.sectionTitle}>Technical Skills</h2>
          <div className={styles.skillsGrid}>
            {skills.map((skill) => (
              <div key={skill.name} className={styles.skillCard}>
                <div className={styles.skillIcon} style={{ color: skill.color }}>
                  {skill.icon}
                </div>
                <span className={styles.skillName}>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className={styles.experience} id="experience">
        <div className="container">
          <h2 className={styles.sectionTitle}>Experience</h2>
          <div className={styles.timeline}>
            {experience.map((job, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineContent}>
                  <h3 className={styles.jobRole}>{job.role}</h3>
                  <div className={styles.jobMeta}>
                    <span className={styles.company}>{job.company}</span>
                    <span className={styles.period}>{job.period}</span>
                  </div>
                  <ul className={styles.achievements}>
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className={styles.projects} id="projects">
        <div className="container">
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <div className={styles.projectsGrid}>
            {projects.map((project, index) => (
              <div key={index} className={styles.projectCard}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectTech}>{project.tech}</p>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.projectHighlights}>
                  {project.highlights.map((highlight, idx) => (
                    <span key={idx} className={styles.tag}>{highlight}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.contact} id="contact">
        <div className="container">
          <h2 className={styles.sectionTitle}>Let's Work Together</h2>
          <div className={styles.contactContent}>
            <p className={styles.contactText}>
              I'm currently available for freelance work and full-time opportunities.
              If you're looking for a dedicated frontend developer who can bring your
              ideas to life, let's connect!
            </p>
            <div className={styles.contactLinks}>
              <a href="mailto:developer@example.com" className={styles.contactLink}>
                <FaEnvelope />
                <span>developer@example.com</span>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <FaGithub />
                <span>GitHub Profile</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <FaLinkedin />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <p>&copy; 2024 Frontend Developer Portfolio. Built with React & Next.js</p>
        </div>
      </footer>
    </main>
  )
}
