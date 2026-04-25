
import { clients } from '../data/mock';

const Clients = () => {
  const list = [...clients, ...clients, ...clients, ...clients];
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center mb-12">
        <p className="text-white/60 text-sm tracking-wide">Our Renowned Clients</p>
      </div>

      {[0, 1].map((row) => (
        <div key={row} className="relative w-full overflow-hidden py-3" style={{maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)'}}>
          <div className="scroll-marquee" style={{ animationDirection: row === 1 ? 'reverse' : 'normal' }}>
            {list.map((src, i) => (
              <div key={`${row}-${i}`} className="flex-shrink-0 mx-3">
                <div className="card-dark px-10 py-7 min-w-[200px] flex items-center justify-center">
                  <img src={src} alt="client logo" className="h-7 opacity-70 hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Clients;
