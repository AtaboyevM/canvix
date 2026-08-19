import React from "react";
import {
  HiOutlineMail,
  HiOutlinePhoneMissedCall,
  HiOutlineLocationMarker,
} from "react-icons/hi";
import contactMap from '../../assets/contactmap.png'
import './contact.css'

const Contact = () => {
  return (
    <div>
      <section className="Contact-Wrapper">
        <div className="left-inputs">
          <form action="/">
            <label htmlFor="#name">First Name</label>
            <input type="text" id="name" />
            <label htmlFor="Lastname">Last Name</label>
            <input type="text" id="Lastname" />
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" />
            <label htmlFor="call">Phone</label>
            <input type="tel" id="call" />
            <label htmlFor="textarea">Massage</label>
            <textarea id="textarea"></textarea>
            <button className="contact-btn" type="submit">
              Submit Now
            </button>
          </form>
        </div>
        <div className="right-title">
          <h2 className="LetsContact">Let's Talk</h2>
          <p className="lets-desc">
            We collaborate with thousands of creators, entrepreneurs and
            complete legends.
          </p>
          <div className="Line"></div>
          <div className="social-icons">
            <div>
              <HiOutlineMail />
            </div>
            <h3>Our Email</h3>
            <span>hello@example.com</span>
          </div>

          <div className="social-icons">
            <div>
              <HiOutlinePhoneMissedCall />
            </div>
            <h3>Call Us</h3>
            <span>+1234567892</span>
          </div>

          <div className="social-icons">
            <div>
              <HiOutlineLocationMarker />
            </div>
            <h3>Find Us</h3>
            <span>Open Google Maps</span>
          </div>
        </div>
      </section>
      <section className="Contact-Maps"><img src={contactMap} alt="" /></section>
    </div>
  );
};

export default Contact;
