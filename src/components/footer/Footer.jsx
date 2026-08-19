import React from 'react'
import './footer.css'
import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import logo from '../../assets/canvixlogo.png'

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={logo} alt="Canvix Logo" className="footer-logo-img" />
            <h2 className="footer-titles">Canvix</h2>
          </div>
          <p className="footer-desc">
            We're a team of strategic creator and digital innovator, united focus in our pursuit of mastery and joyful.
          </p>
        </div>

        <div className="footer-nav">
          <h3 className="footer-titles">Pages</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/">Home 2</Link></li>
            <li><Link to="/">About</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/">Portfolio</Link></li>
            <li><Link to="/">Portfolio Single</Link></li>
          </ul>
        </div>

        <div className="footer-nav">
          <h3 className="footer-titles">Utility Pages</h3>
          <ul className="footer-links">
            <li><Link to="/">Style Guide</Link></li>
            <li><Link to="/">Instruction</Link></li>
            <li><Link to="/">License</Link></li>
            <li><Link to="/">Changelog</Link></li>
            <li><Link to="/">Error 404</Link></li>
            <li><Link to="/">Password Protected</Link></li>
          </ul>
        </div>

        <div className="footer-subscribe">
          <h3 className="footer-titles">Subscribe</h3>
          <form className="subscribe-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email here" 
              className="subscribe-input" 
              required 
            />
            <button type="submit" className="subscribe-btn">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-chiziq"></div>

      <div className="footer-bottom">
        <div className="footer-info">
          <h4 className="bottom-title">Copyright by</h4>
          <p className="bottom-desc">Designed by Iconstica.com</p>
        </div>

        <div className="footer-info">
          <h4 className="bottom-title">Contact Us</h4>
          <p className="bottom-desc">+0 12 457 4578</p>
        </div>

        <div className="footer-info">
          <h4 className="bottom-title">Address</h4>
          <p className="bottom-desc">119 Tanglewood Lane Gulfport, MS 39503</p>
        </div>

        <div className="footer-icons">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-btn">
            <FaFacebookF />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-btn">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-btn">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer