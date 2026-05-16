import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta section-padding text-center">
      <div className="container">
        <h2 className="cta-title">Ready to Transform Your Business?</h2>
        <p className="cta-desc">
          Partner with us to implement Microsoft Dynamics solutions tailored for your enterprise. Let's build your digital future together.
        </p>
        <div className="cta-actions">
          <a href="#" className="btn btn-primary cta-btn">Schedule a Consultation</a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
