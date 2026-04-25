import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { FiArrowUpRight } from "react-icons/fi";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <section className="landing-section" id="landingDiv">
      <div className="landing-glow"></div>
      <div className="landing-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Creative Studio
          </div>
          <div className="hero-frame-container">
            <div className="hero-frame"></div>
            <h1 className="hero-title">
              Designing <br />
              <span className="text-gradient">Digital</span> <i className="script-font">futures</i>
            </h1>
          </div>
          <p className="hero-description">
            Transforming your ideas into digital reality. We design and build seamless digital experiences that inspire and scale with your business.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">
              Get started <FiArrowUpRight />
            </button>
            <div className="hero-scroll">
              <div className="scroll-mouse">
                <div className="scroll-dot"></div>
              </div>
              <span>Scroll to explore</span>
            </div>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
};

export default Landing;
