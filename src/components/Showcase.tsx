
import { ChevronsRight } from 'lucide-react';
import { projects } from '../data/mock';

const Showcase = () => {
  return (
    <section className="relative py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <h2 className="text-[56px] md:text-[80px] lg:text-[96px] font-medium leading-[1] tracking-tight">
              <span className="block text-white">Our Creative</span>
              <span className="block font-serif-italic gradient-peach-text">showcase</span>
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <a href="#" className="btn-orange-outline">
              <span className="btn-orange inline-flex items-center gap-3 pl-2 pr-7 py-2.5 text-sm font-medium">
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                  <ChevronsRight className="w-4 h-4" />
                </span>
                View Projects
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-20 lg:gap-24">
          {projects.map((p, i) => (
            <div key={i} className={`grid lg:grid-cols-12 gap-10 items-center ${i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
              <div className="lg:col-span-7 group relative overflow-hidden rounded-xl">
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-white text-black text-xs px-4 py-2 rounded-full font-medium">Click to View</span>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="text-[110px] lg:text-[140px] font-medium leading-none text-white/8" style={{color: 'rgba(255,255,255,0.06)'}}>{p.number}</div>
                <h3 className="text-3xl lg:text-[40px] font-medium text-white mt-2 mb-6">{p.title}</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tags.map((t, ti) => (
                    <span key={ti} className="tag-pill">{t}</span>
                  ))}
                </div>
                <p className="text-white/65 leading-relaxed max-w-md">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
