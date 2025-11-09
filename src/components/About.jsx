import { useEffect, useRef } from 'react'
import './About.css'

const About = () => {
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

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">01.</span>
          About Me
        </h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              Hello! I'm Shivani Kumari, a Junior Software Engineer currently working at PITLOX, Noida. 
              I'm a dedicated and adaptable professional with a strong background in designing, developing 
              and maintaining software systems. My expertise spans across full-stack development with 
              proficiency in JAVA, .NET, React.js, Node.js, and various database technologies.
            </p>
            <p>
              I specialize in building MERN stack applications and have hands-on experience in developing 
              microservices, RESTful APIs, and cloud deployment on AWS. My work includes developing 
              property listing websites, legal consultation platforms, and e-commerce solutions. I'm 
              passionate about creating responsive user interfaces and delivering high-quality software 
              solutions that meet project objectives.
            </p>
            <p>
              With experience in both frontend and backend technologies, I bring a comprehensive approach 
              to software development. I'm committed to continuous learning, problem-solving, and 
              contributing positively to team dynamics. Currently pursuing my Bachelor of Technology 
              from Chandigarh University (2021-2025), I combine academic knowledge with practical 
              industry experience.
            </p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-icon">🚀</span>
                <span>Fast Development</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🎨</span>
                <span>Creative Solutions</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">💡</span>
                <span>Problem Solving</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🌟</span>
                <span>Quality Code</span>
              </div>
            </div>
          </div>

          <div className="about-image">
            <div className="image-container">
              <div className="image-placeholder">
                <img 
                  src="/assets/image.jpg" 
                  alt="About Shivani" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="placeholder-content">
                  <span className="placeholder-icon">📸</span>
                  <span className="placeholder-text">Your Photo</span>
                </div>
              </div>
              <div className="image-decoration"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
