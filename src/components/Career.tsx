import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intern</h4>
                <h5>InLighnX Global Pvt Ltd</h5>
              </div>
              <h3>Sep 2025</h3>
            </div>
            <p>
              Worked on real-world projects, applying modern web development stacks and problem solving.
              (Nov 2025)
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CSE B.Tech</h4>
                <h5>Meghnad Saha Institute of Technology</h5>
              </div>
              <h3>2025-29</h3>
            </div>
            <p>
              Pursuing Bachelor of Technology in Computer Science and Engineering.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class XII (CBSE)</h4>
                <h5>School</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Completed Higher Secondary Education with 70%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class X (CBSE)</h4>
                <h5>School</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Completed Secondary Education with an outstanding 91.4%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
