import "./styles/Professionalism.css";
import { FiPlay } from "react-icons/fi";

const Professionalism = () => {
  return (
    <section className="pro-section">
      <div className="section-container">
        <div className="pro-grid">
          <div className="pro-info">
            <h2 className="pro-title">
              Professionalism <br />
              and <span className="script-font">expertise</span>
            </h2>
            <p className="pro-description">
              Our team of dedicated professionals brings years of experience and a deep understanding of design principles to every project. We pride ourselves on our meticulous attention to detail and our ability to deliver high-quality solutions that exceed expectations.
            </p>
            <div className="pro-actions">
              <button className="btn-secondary circle-btn">
                <FiPlay />
              </button>
            </div>
          </div>
          <div className="pro-video-container glass-card">
            <img 
              src="https://images.unsplash.com/photo-1522071823991-b3ed9ed5669b?q=80&w=2071&auto=format&fit=crop" 
              alt="Professional Team" 
              className="pro-image"
            />
            <div className="video-overlay">
              <div className="play-button">
                <FiPlay />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Professionalism;
