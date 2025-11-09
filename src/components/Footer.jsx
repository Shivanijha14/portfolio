import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text">
            <p>Designed & Built by Shivani</p>
            <p className="footer-heart">
              Made with <FaHeart className="heart-icon" /> using React
            </p>
          </div>
          
          <div className="footer-social">
            <a 
              href="https://github.com/Shivanijha14" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a 
              href="https://linkedin.com/in/shivani-kumari-4a67a1223" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a 
              href="mailto:jhashivani1732003@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Shivani. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
