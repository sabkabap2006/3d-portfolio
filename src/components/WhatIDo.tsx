import "./styles/WhatIDo.css";
import { FiArrowUpRight } from "react-icons/fi";

const services = [
  {
    id: "01",
    title: "Brand Strategy",
    tags: ["Creative", "Visual Identity", "Portfolio", "Branding Service"],
  },
  {
    id: "02",
    title: "Web Design",
    tags: ["Responsive", "Visual Effects", "Animations", "Interactive UX"],
  },
  {
    id: "03",
    title: "Digital Marketing",
    tags: ["SEO Ranking", "Social Media", "Ads Content", "Content Creation"],
  },
  {
    id: "04",
    title: "UI/UX Design",
    tags: ["Visual Design", "Mobile App", "User Interface", "Prototyping"],
  },
];

const WhatIDo = () => {
  return (
    <section className="services-section" id="services">
      <div className="section-container">
        <div className="services-header">
          <h2 className="services-title">
            Services that <br />
            <span className="script-font">are tailored</span>
          </h2>
          <button className="btn-secondary">
            View Services <FiArrowUpRight />
          </button>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card glass-card">
              <div className="service-number">{service.id}</div>
              <h3 className="service-name">{service.title}</h3>
              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="service-tag">{tag}</span>
                ))}
              </div>
              <div className="service-icon">
                <FiArrowUpRight />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
