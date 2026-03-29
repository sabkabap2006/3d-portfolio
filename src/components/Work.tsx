import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            { name: "ShopCart", category: "Full-Stack E-Commerce", tools: "MERN Stack", link: "https://shopcartyt-flax.vercel.app/", image: "/images/Shopcart.png" },
            { name: "Amazon Clone", category: "Full-Stack", tools: "MERN Stack", link: "https://clone-e4d08.web.app/", image: "/images/Amazon.png" },
            { name: "Animated website", category: "UI/UX & Design", tools: "Gamified website", link: "https://sayantan-zeta.vercel.app", image: "/images/animated.png" },
            { name: "Puja Special", category: "Webpage", tools: "Frontend", link: "https://puja-website-tan.vercel.app/", image: "/images/puja.png" },
            { name: "Luminolens", category: "Eyewear Website", tools: "Frontend", link: "https://luminolens-phi.vercel.app/", image: "/images/luminolens.png" },
            { name: "Volume Control", category: "AI/ML", tools: "Gestures", link: "#", image: "/images/placeholder.webp" }
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>
                      <a href={project.link} target="_blank" rel="noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
                        {project.name}
                      </a>
                    </h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <a href={project.link} target="_blank" rel="noreferrer">
                <WorkImage image={project.image} alt={project.name} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
