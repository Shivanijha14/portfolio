import { useEffect, useRef } from 'react'
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'
import './Experience.css'

const Experience = () => {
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

  const experiences = [
    {
      title: 'Junior Software Engineer',
      company: 'PITLOX',
      location: 'Noida',
      period: 'April 2025 - Present',
      description: [
        'Designed, developed, and managed multiple full-stack web applications using JAVA, .NET, React.js, Node.js, and MySQL',
        'Contributed to building Node.js microservices including OTP, real-time chat, and Firebase authentication modules',
        'Currently developing MERN stack-based platforms such as property, legal, and e-commerce websites',
        'Proficient in creating responsive UIs, RESTful APIs, and managing cloud deployment on AWS'
      ],
      technologies: ['Java', '.NET', 'React.js', 'Node.js', 'MySQL', 'MongoDB', 'Express.js', 'AWS', 'Firebase', 'RESTful API', 'Microservices']
    },
    {
      title: 'Intern - Node.js & Java Developer',
      company: 'BTC Private Limited',
      location: 'Contractual',
      period: 'October 2024 - March 2025',
      description: [
        'Worked on developing a Job Portal using Angular in collaboration with the front-end team',
        'Built backend APIs in Java (Spring Boot) and created microservices in Java and Node.js for features like OTP, SMS, chat, and video calling',
        'Gained hands-on experience in microservice architecture, API integration, and team-based agile development',
        'Collaborated with cross-functional teams to deliver high-quality software solutions'
      ],
      technologies: ['Java', 'Spring Boot', 'Node.js', 'Angular', 'Microservices', 'RESTful API', 'OTP', 'SMS', 'Agile']
    }
  ]

  return (
    <section id="experience" className="experience" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">04.</span>
          Work Experience
        </h2>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className="experience-item"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="experience-icon">
                <FaBriefcase />
              </div>
              
              <div className="experience-content">
                <div className="experience-header">
                  <h3 className="experience-title">{exp.title}</h3>
                  <span className="experience-company">{exp.company}</span>
                </div>
                
                <div className="experience-meta">
                  <span className="meta-item">
                    <FaCalendarAlt /> {exp.period}
                  </span>
                  <span className="meta-item">
                    <FaMapMarkerAlt /> {exp.location}
                  </span>
                </div>
                
                <ul className="experience-description">
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                
                <div className="experience-tech">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
