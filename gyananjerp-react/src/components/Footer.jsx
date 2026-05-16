import React from 'react';
import { Mail, Phone, MapPin, Share2, Globe, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <h2 className="footer-logo">GYANANJ <span className="logo-accent">ERP</span></h2>
            <p className="footer-desc black">
              Trusted Certified Software Solutions for ERP Consulting, Implementation Services and Empowering Digital Transformation journey.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon black"><Share2 size={20} /></a>
              <a href="#" className="social-icon black"><Share2 size={20} /></a>
              <a href="#" className="social-icon black"><Globe size={20} /></a>
              <a href="#" className="social-icon black"><MessageCircle size={20} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#" className="black">About Us</a></li>
              <li><a href="#" className="black">Technology & Solutions</a></li>
              <li><a href="#" className="black">Services</a></li>
              <li><a href="#" className="black">Insights</a></li>
              <li><a href="#" className="black">Industries</a></li>
              <li><a href="#" className="black">Careers</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Our Services</h3>
            <ul className="footer-links">
              <li><a href="#" className="black">Implementation Services</a></li>
              <li><a href="#" className="black">Migration & Upgrades</a></li>
              <li><a href="#" className="black">Training & Support</a></li>
              <li><a href="#" className="black">IT Audit & Compliance</a></li>
              <li><a href="#" className="black">Consulting Services</a></li>
              <li><a href="#" className="black">Financial Services</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact Us</h3>
            <ul className="footer-contact">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span className='black'>Hazaribagh, Jharkhand (India) Headquarters, Innovation Hub - 825301</span>
              </li>
              <li>
                <MapPin size={18} className="contact-icon" />
                <span className='black'>Sultanpur, New Delhi (India), Development Hub - 110030</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <a href="mailto:info@gyananj.in" className="black">info@gyananj.in</a>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <a href="tel:+919312935530" className="black">+91 9312935530</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>&copy; {new Date().getFullYear()} GYANANJ ERP. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#" className="black">Privacy Policy</a>
              <a href="#" className="black">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
