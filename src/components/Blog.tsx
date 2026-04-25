
import { ChevronRight, ChevronsRight } from 'lucide-react';
import { blogs } from '../data/mock';

const Blog = () => {
  return (
    <section className="relative py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <h2 className="text-[56px] md:text-[80px] lg:text-[96px] font-medium leading-[1] tracking-tight">
              <span className="block text-white">Our Digital</span>
              <span className="block font-serif-italic gradient-peach-text">featured blog</span>
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <a href="#" className="btn-orange-outline">
              <span className="btn-orange inline-flex items-center gap-3 pl-2 pr-7 py-2.5 text-sm font-medium">
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                  <ChevronsRight className="w-4 h-4" />
                </span>
                View Blogs
              </span>
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogs.map((b, i) => (
            <a key={i} href="#" className="group block">
              <div className="aspect-[4/5] overflow-hidden rounded-xl mb-5">
                <img src={b.image} alt={b.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="text-white/55 text-sm mb-2">{b.date}</p>
              <h3 className="text-lg lg:text-xl font-medium text-white leading-snug mb-4 min-h-[3.2em]">{b.title}</h3>
              <span className="inline-flex items-center gap-1 text-[#ff8a4c] text-sm group-hover:gap-2 transition-all">
                Read Blog <ChevronRight className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
