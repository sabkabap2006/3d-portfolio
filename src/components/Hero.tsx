
import { ChevronsRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-40 pb-32 overflow-hidden">
      {/* Top subtle glow */}
      <div className="absolute inset-x-0 top-0 h-72 glow-top pointer-events-none" />
      {/* Bottom glow */}
      <div className="absolute inset-x-0 bottom-0 h-80 glow-bottom pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="relative mx-auto max-w-[1080px] dashed-border rounded-sm py-16 px-8">
          <span className="corner-tr" />
          <span className="corner-bl" />

          {/* Floating pills */}
          <div className="hidden md:block absolute -left-6 top-1/2 -translate-y-2">
            <div className="relative">
              <div className="absolute -top-3 left-6 w-3 h-3 border-l-2 border-t-2 border-[#ff8a4c] rotate-45" />
              <div className="bg-[#ff8a4c] text-white text-sm px-5 py-2 rounded-full shadow-lg">Agency</div>
            </div>
          </div>
          <div className="hidden md:block absolute -right-2 top-20">
            <div className="relative">
              <div className="absolute -top-3 right-10 w-3 h-3 border-r-2 border-t-2 border-white rotate-[135deg]" />
              <div className="bg-white text-black text-sm px-5 py-2 rounded-full shadow-lg">Expert</div>
            </div>
          </div>
          <div className="hidden md:block absolute left-1/2 -translate-x-2 -bottom-5">
            <div className="relative">
              <div className="absolute -top-3 left-6 w-3 h-3 border-l-2 border-t-2 border-[#fff5b8] rotate-45" />
              <div className="bg-[#fff5b8] text-black text-sm px-5 py-2 rounded-full shadow-lg">Innovative</div>
            </div>
          </div>

          <h1 className="text-center font-medium leading-[0.95] tracking-tight text-[64px] md:text-[110px] lg:text-[140px]">
            <span className="block text-white">Designing</span>
            <span className="block">
              <span className="text-white">Digital </span>
              <span className="font-serif-italic gradient-peach-text">futures</span>
            </span>
          </h1>

          <p className="text-center text-white/70 text-base md:text-lg max-w-2xl mx-auto mt-10 leading-relaxed">
            Transforming Ideas into Reality Crafting the Digital Future, One Design at a Time Shaping Tomorrow, Today Designing Digital Futures with Innovation and Precision
          </p>
        </div>

        <div className="flex justify-center mt-12">
          <a href="#contact" className="btn-orange-outline">
            <span className="btn-orange inline-flex items-center gap-3 pl-2 pr-7 py-2.5 text-sm font-medium">
              <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                <ChevronsRight className="w-4 h-4" />
              </span>
              Get Started
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
