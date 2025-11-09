import { useEffect, useState } from 'react'
import { FaArrowDown, FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
          <div className="hero-greeting">Hello, I'm</div>
          <h1 className="hero-name">
            <span className="name-highlight">Shivani</span>
          </h1>
          <h2 className="hero-title">Junior Software Engineer</h2>
          <p className="hero-description">
            Dedicated and adaptable professional with background in designing, developing and maintaining software systems. 
            Strong abilities in coding languages, debugging issues and enhancing system performance. Committed to fulfilling 
            project objectives and contributing positively to team dynamics.
          </p>
          
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </button>
          </div>

          <div className="hero-social">
            <a href="https://github.com/Shivanijha14" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/shivani-kumari-4a67a1223" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="mailto:jhashivani1732003@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className={`hero-image ${isVisible ? 'visible' : ''}`}>
          <div className="image-wrapper">
            <div className="image-container">
              <div className="image-placeholder">
                <img 
                  src="/assets/image.jpg" 
                  alt="Shivani" 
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

      <div className="scroll-indicator">
        <FaArrowDown />
      </div>
    </section>
  )
}

export default Hero
