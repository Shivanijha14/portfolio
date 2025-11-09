import { useEffect, useRef } from 'react'
import { 
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaNode, FaGitAlt,
  FaPython, FaDocker, FaAws, FaDatabase
} from 'react-icons/fa'
import { SiTypescript, SiMongodb, SiPostgresql, SiExpress } from 'react-icons/si'
import './Skills.css'

const Skills = () => {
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

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: FaReact, level: 90 },
        { name: 'JavaScript', icon: FaJs, level: 90 },
        { name: 'HTML5', icon: FaHtml5, level: 95 },
        { name: 'CSS3', icon: FaCss3Alt, level: 90 },
        { name: 'Angular', icon: FaReact, level: 80 },
        { name: 'Bootstrap', icon: FaCss3Alt, level: 85 },
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: FaNode, level: 90 },
        { name: 'Express.js', icon: SiExpress, level: 85 },
        { name: 'Java', icon: FaPython, level: 85 },
        { name: 'Spring Boot', icon: FaPython, level: 80 },
        { name: 'RESTful API', icon: SiExpress, level: 85 },
        { name: 'Microservices', icon: FaNode, level: 80 },
      ]
    },
    {
      title: 'Database & Tools',
      skills: [
        { name: 'MySQL', icon: FaDatabase, level: 85 },
        { name: 'MongoDB', icon: SiMongodb, level: 80 },
        { name: 'AWS', icon: FaAws, level: 75 },
        { name: 'Git', icon: FaGitAlt, level: 90 },
        { name: 'Firebase', icon: FaAws, level: 80 },
        { name: 'Postman', icon: FaDatabase, level: 85 },
      ]
    }
  ]

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">02.</span>
          Skills & Technologies
        </h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={category.title} className="skill-category" style={{ animationDelay: `${index * 0.2}s` }}>
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill) => {
                  const Icon = skill.icon
                  return (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-header">
                        <div className="skill-icon">
                          <Icon />
                        </div>
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
