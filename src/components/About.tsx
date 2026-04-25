
import { ChevronsRight } from 'lucide-react';

const About = () => {
  return (
    <section className="relative py-24">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10 text-center">
        <p className="text-white/60 text-sm mb-6 tracking-wide">About Anuska sahana</p>
        <p className="text-2xl md:text-3xl lg:text-[36px] leading-[1.4] text-white/95 font-light">
          Anuska sahana is not just another design agency it’s a creative and also innovative to helping businesses amplify their growth through exceptional design solutions. At Anuska sahana, the mission is clear to <span className="text-white">craft designs that are stunning but also strategically aligned with the goals and values of our team and clients</span>
        </p>
        <div className="flex justify-center mt-12">
          <a href="#" className="btn-orange-outline">
            <span className="btn-orange inline-flex items-center gap-3 pl-2 pr-7 py-2.5 text-sm font-medium">
              <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                <ChevronsRight className="w-4 h-4" />
              </span>
              About us
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
