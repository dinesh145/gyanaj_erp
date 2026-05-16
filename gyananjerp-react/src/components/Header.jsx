import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ChevronRight, Mail, Phone, Home, Share2, Camera, Handshake } from 'lucide-react';
import './Header.css';

import logo from '../assets/logo.png';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Us', submenu: ['GYANANJ Overview', 'Leadership', 'Why GYANANJ'] },
    {
      name: 'Technology & Solutions',
      isMegaMenu: true,
      megaMenuData: [
        {
          sections: [
            { title: 'Enterprise Solutions', links: ['Microsoft Dynamics 365 Business Central', 'Microsoft Dynamics 365 Finance & Operations', 'Microsoft Dynamics 365 Customer Engagement (CRM)'] },
            { title: 'Business Process Automation', links: ['Microsoft Dynamics 365 - Power Automate'] },
            { title: 'AI-Powered Solutions', links: ['Microsoft Dynamics 365 - Copilot'] }
          ]
        },
        {
          sections: [
            { title: 'Business Analytics', links: ['Microsoft Dynamics 365 - Power BI'] },
            { title: 'Power Apps Development Services', links: ['Microsoft Dynamics 365 - Power Apps'] },
            { title: 'Cloud Computing Solutions', links: ['Microsoft 365', 'Microsoft Cloud Security', 'Microsoft Azure', 'Microsoft Fabric'] }
          ]
        },
        {
          sections: [
            { title: 'GST Solutions', links: ['E-invoice & E-way Bill'] },
            { title: 'Add On Developments', links: ['Custom Development', 'Ready Add-Ons'] }
          ]
        }
      ]
    },
    { name: 'Services', submenu: ['Implementation Services', 'Migration & Upgrade', 'Training and Support', 'Consulting Services', 'Banking & Finance'] },
    { name: 'Digital Transformation', submenu: ['Azure Cloud', 'AWS Cloud', 'System Integration'] },
    { name: 'Industries', submenu: ['Manufacturing', 'Retail', 'Hospitality', 'Banking & Finance'] }
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-inner">
          <div className="top-bar-left">
            <a href="mailto:info@gyananj.in" className="contact-item"><Mail size={14} /> info@gyananj.in</a>
            <span className="divider">|</span>
            <a href="tel:+919312935530" className="contact-item"><Phone size={14} /> +91 9312935530</a>
          </div>
          <div className="top-bar-right">
            <a href="#" className="hiring-link">We are Hiring</a>
            <span className="divider">|</span>
            <div className="top-socials">
              <a href="#" aria-label="LinkedIn"><Share2 size={14} /></a>
              <a href="#" aria-label="Instagram"><Camera size={14} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-nav-wrapper">
        <div className="main-nav">

          <div className="logo">
            <a href="/">
              <img src={logo} alt="GYANANJ ERP" height="45" />
            </a>
          </div>

          <nav className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <ul className="nav-list">
              <li className="nav-item">
                <a href="#" className="home-icon-link">
                  <Home size={18} />
                </a>
              </li>
              {navLinks.map((link, index) => (
                <li key={index} className={`nav-item ${link.isMegaMenu ? 'mega-menu-parent' : 'has-dropdown'}`}>
                  <a href="#">
                    {link.name} <ChevronDown size={14} className="dropdown-icon" />
                  </a>
                  {link.isMegaMenu ? (
                    <div className="mega-menu">
                      <div className="mega-menu-watermark">Trusted Microsoft Solutions Partner</div>
                      <div className="mega-menu-content">
                        {link.megaMenuData.map((col, colIndex) => (
                          <div className="mega-menu-col" key={colIndex}>
                            {col.sections.map((sec, secIndex) => (
                              <div className="mega-menu-section" key={secIndex}>
                                <h4>{sec.title}</h4>
                                <ul>
                                  {sec.links.map((sub, subIndex) => (
                                    <li key={subIndex}><a href="#"><ChevronRight size={14} /> {sub}</a></li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <ul className="dropdown-menu">
                      {link.submenu && link.submenu.map((sub, subIndex) => (
                        <li key={subIndex}><a href="#">{sub}</a></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a href="#" className="connect-text-btn">
              <Handshake size={18} className="connect-icon" /> Connect with Us
            </a>
            <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
