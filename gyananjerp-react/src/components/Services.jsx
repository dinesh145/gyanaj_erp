import React from 'react';
import { Database, Cloud, Cog, BarChart, Shield, Code } from 'lucide-react';
import './Services.css';

const Services = () => {
  const serviceItems = [
    {
      icon: <Database size={40} />,
      title: 'Enterprise Solutions',
      desc: 'Microsoft Dynamics 365 Business Central, Finance & Operations, and CRM to streamline your business operations.'
    },
    {
      icon: <Cog size={40} />,
      title: 'Business Process Automation',
      desc: 'Optimize workflows and eliminate manual tasks with Microsoft Power Automate.'
    },
    {
      icon: <Code size={40} />,
      title: 'AI-Powered Solutions',
      desc: 'Leverage Microsoft Dynamics 365 Copilot for intelligent, AI-driven business insights and automation.'
    },
    {
      icon: <BarChart size={40} />,
      title: 'Business Analytics',
      desc: 'Transform data into actionable insights with Microsoft Power BI dashboards and reporting.'
    },
    {
      icon: <Cloud size={40} />,
      title: 'Cloud Computing Solutions',
      desc: 'Secure and scalable infrastructure with Microsoft Azure, Microsoft 365, and Fabric.'
    },
    {
      icon: <Shield size={40} />,
      title: 'IT Audit & Compliance',
      desc: 'Comprehensive security risk assessment, IT controls, and compliance audits for your infrastructure.'
    }
  ];

  return (
    <section className="services section-padding">
      <div className="container">
        <div className="section-title text-center">
          <h2>Our Expertise & Solutions</h2>
          <p>Delivering comprehensive digital transformation solutions tailored to your industry.</p>
        </div>

        <div className="grid grid-3">
          {serviceItems.map((item, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <a href="#" className="service-link">Learn More <span>&rarr;</span></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
