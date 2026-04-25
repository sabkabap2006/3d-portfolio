import "./styles/Work.css";
import { FiArrowUpRight } from "react-icons/fi";

const projects = [
  {
    id: "01",
    title: "Futuristic Frames",
    categories: ["Architecture", "Design", "Visualization"],
    description: "Elegant and sophisticated architectural visualization project.",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "Minimalist Vision",
    categories: ["Product", "Design", "3D Render"],
    description: "A deep dive into minimalist product design and rendering.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "Design Portfolio Website",
    categories: ["Webside", "Design", "Development"],
    description: "High-end portfolio website for a creative design agency.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1964&auto=format&fit=crop"
  }
];

const Work = () => {
  return (
    <section className="work-section" id="work">
      <div className="section-container">
        <div className="work-header">
          <h2 className="work-title">
            Our Creative <br />
            <span className="script-font">showcase</span>
          </h2>
          <button className="btn-secondary">
            View Projects <FiArrowUpRight />
          </button>
        </div>
        <div className="work-list">
          {projects.map((project) => (
            <div key={project.id} className="work-item">
              <div className="work-image-container glass-card">
                <img src={project.image} alt={project.title} className="work-img" />
              </div>
              <div className="work-info">
                <div className="work-number">{project.id}</div>
                <h3 className="work-project-title">{project.title}</h3>
                <div className="work-categories">
                  {project.categories.map((cat) => (
                    <span key={cat} className="work-cat">{cat}</span>
                  ))}
                </div>
                <p className="work-desc">{project.description}</p>
                <button className="work-link">
                  View Detail <FiArrowUpRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
