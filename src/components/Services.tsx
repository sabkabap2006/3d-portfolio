import { useState } from 'react';
import { ChevronsRight, Plus } from 'lucide-react';
import { services } from '../data/mock';

const Services = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <section className="relative py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <h2 className="text-[56px] md:text-[80px] lg:text-[96px] font-medium leading-[1] tracking-tight">
              <span className="block text-white">Services that</span>
              <span className="block font-serif-italic gradient-peach-text">are tailored</span>
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <a href="#" className="btn-orange-outline">
              <span className="btn-orange inline-flex items-center gap-3 pl-2 pr-7 py-2.5 text-sm font-medium">
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                  <ChevronsRight className="w-4 h-4" />
                </span>
                View Service
              </span>
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="card-dark p-7 lg:p-8 flex flex-col justify-between min-h-[400px] cursor-pointer transition-all duration-300 hover:border-[#ff8a4c]/40"
            >
              <div>
                <div className="text-white/40 text-sm mb-6">{s.number}</div>
                <h3 className="text-2xl lg:text-[28px] font-medium text-white leading-tight mb-6">{s.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((tag, ti) => (
                    <span key={ti} className="tag-pill text-xs">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="mt-8">
                <span className={`inline-flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 ${hovered === i ? 'bg-[#ff8a4c] rotate-90' : 'bg-[#ff8a4c]/90'}`}>
                  <Plus className="w-5 h-5 text-white" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
