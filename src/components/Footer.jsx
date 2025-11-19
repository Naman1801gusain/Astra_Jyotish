import { Link } from 'react-router-dom'
import './Footer.css'

function Footer({ theme }) {
  return (
    <footer className={`footer ${theme}`}>
      <div className="footer-content">
        <div className="footer-section">
          <div className="brand">
            <span className="sparkle">✨</span>
            Astra Jyotish
          </div>
          <p>Ancient wisdom, modern learning. Master astrology, numerology, Ayurveda & spiritual sciences.</p>
          <div className="newsletter">
            <input placeholder="Email address" />
            <button className="primary">Subscribe</button>
          </div>
        </div>
        <div className="footer-section">
          <h4>Platform</h4>
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
        <div className="footer-section">
          <h4>Subjects</h4>
          <Link to="/courses">Vedic Astrology</Link>
          <Link to="/courses">Numerology</Link>
          <Link to="/courses">Ayurveda</Link>
          <Link to="/courses">Palmistry</Link>
        </div>
        <div className="footer-section">
          <h4>Connect</h4>
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">YouTube</a>
          <a href="#">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Astra Jyotish. All rights reserved.</p>
        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

