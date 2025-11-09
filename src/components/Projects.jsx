import { useEffect, useRef } from 'react'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const projects = [
    {
      title: 'eProperty Limited',
      description: 'Property listing website developed using MERN stack. Enabling users to rent, buy, and sell properties with implemented property filters, authentication, and real-time listing updates. Focused on seamless UX and responsive layouts for both desktop and mobile users.',
      tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'MERN Stack'],
      liveUrl: 'https://epropertylimited.com/',
      githubUrl: '#',
      image: '🏠'
    },
    {
      title: 'Expert Vakeel',
      description: 'MERN-based legal consultation platform connecting clients with lawyers. Integrated booking, chat, and case management modules for seamless collaboration. Designed user dashboard for clients and lawyers with real-time communication support.',
      tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'MERN Stack'],
      liveUrl: 'https://expert-vakeel.vercel.app/',
      githubUrl: '#',
      image: '⚖️'
    },
    {
      title: 'RideMate Cab',
      description: 'Cab booking web application developed using basic web technologies. Developed responsive and user-friendly front-end interfaces using HTML, CSS, and JavaScript. Implemented structured page layouts including homepage, booking, and contact sections with clean UI design and cross-browser compatibility.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://ridematecab.com/',
      githubUrl: '#',
      image: '🚕'
    },
    {
      title: 'EcoCys',
      description: 'B2B e-commerce platform developed using React.js and Tailwind CSS. Implemented multi-step Vendor Sign-Up process with mobile OTP Verification and credential input flow. Developed detailed Product View page with thumbnails, color/size and review features. Worked on Cart and Wishlist pages with add/remove item functionality and responsive mobile layout.',
      tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
      liveUrl: 'https://www.ecocys.com/',
      githubUrl: '#',
      image: '🌱'
    }
  ]

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">03.</span>
          Featured Projects
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <a
              key={project.title}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
              style={{ animationDelay: `${index * 0.15}s` }}
              aria-label={`View ${project.title} project`}
            >
              <div className="project-image">
                <div className="project-emoji">{project.image}</div>
                <div className="project-overlay">
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`View ${project.title} live`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaExternalLinkAlt />
                  </a>
                  {project.githubUrl !== '#' && (
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`View ${project.title} on GitHub`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaGithub />
                    </a>
                  )}
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <FaExternalLinkAlt className="project-external-icon" />
                </div>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
