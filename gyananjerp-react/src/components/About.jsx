import React from 'react';
import { CheckCircle } from 'lucide-react';
import './About.css';

const About = () => {
  const points = [
    'Global & Regional ERP Rollouts',
    'ERP System Re-Implementations & Upgrades',
    'Power Platform Consulting & Implementation',
    'End-User Training and ERP Adoption Support'
  ];

  return (
    <section className="about section-padding">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <img src="/about-image.png" alt="About GYANANJ ERP" className="about-image" />
            <div className="experience-badge">
              <span className="years">5+</span>
              <span className="text">Years of<br />Experience</span>
            </div>
          </div>

          <div className="about-content">
            <div className="section-title left">
              <h2>Why Choose GYANANJ ERP?</h2>
            </div>
            <p className="lead-text">
              We are a trusted Microsoft Certified Partner dedicated to transforming businesses through innovative digital solutions.
            </p>
            <p>
              With expertise in multiple Tier I and Tier II products, our consulting and implementation services are designed to address your unique business challenges. We specialize in implementing and managing Microsoft Dynamics products to drive efficiency and growth.
            </p>

            <ul className="about-list">
              {points.map((point, index) => (
                <li key={index}>
                  <CheckCircle size={20} className="check-icon" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <a href="#" className="btn btn-primary mt-4">Discover More About Us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
