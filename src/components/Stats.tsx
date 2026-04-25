
import { stats } from '../data/mock';

const Stats = () => {
  return (
    <section className="relative py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-end mb-16">
          <div className="lg:col-span-7">
            <h2 className="text-[56px] md:text-[80px] lg:text-[96px] font-medium leading-[1] tracking-tight">
              <span className="block text-white">Our Passion</span>
              <span className="block font-serif-italic gradient-peach-text">proven results</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="text-white/60 text-sm">[Since 2015]</div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <div key={i} className="card-dark p-8 lg:p-10 hover:border-[#ff8a4c]/40 transition-colors duration-300">
              <div className="flex items-start gap-2 mb-4">
                <span className="text-[60px] lg:text-[72px] font-medium leading-none text-white">{s.value}</span>
                <span className="text-3xl text-[#ff8a4c] mt-1">{s.suffix}</span>
              </div>
              <p className="text-white/70 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
