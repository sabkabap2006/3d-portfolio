import { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonials } from '../data/mock';

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];

  const next = () => setIdx((idx + 1) % testimonials.length);
  const prev = () => setIdx((idx - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="rounded-3xl overflow-hidden" style={{background: 'linear-gradient(180deg, #f5e6d3 0%, #ead5b8 100%)'}}>
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-10 lg:p-16 flex flex-col justify-between min-h-[460px]">
              <div>
                <h3 className="text-[44px] md:text-[60px] lg:text-[72px] font-medium leading-[1.05] text-[#1a1a1a] tracking-tight">
                  <span className="block">{t.title}</span>
                  <span className="block font-serif-italic text-[#9a5a3a]">{t.title2}</span>
                </h3>
                <p className="text-[#3a2a1f]/85 mt-8 max-w-md leading-relaxed">{t.text}</p>
              </div>
              <div className="flex items-center gap-3 mt-10">
                <button onClick={prev} className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-white/90 transition-colors">
                  <ArrowLeft className="w-5 h-5 text-[#1a1a1a]" />
                </button>
                <button onClick={next} className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-white/90 transition-colors">
                  <ArrowRight className="w-5 h-5 text-[#1a1a1a]" />
                </button>
                <div className="flex items-center gap-3 ml-6 text-[#1a1a1a]/70 text-sm">
                  {testimonials.map((_, i) => (
                    <span key={i} className={i === idx ? 'text-[#1a1a1a] font-medium' : ''}>{i + 1}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative min-h-[460px] bg-[#d4b896]">
              <img src={t.image} alt="client" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                <Quote className="w-5 h-5 text-[#1a1a1a]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
