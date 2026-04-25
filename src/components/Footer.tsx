import { useState } from 'react';
import { Mail, Phone, MapPin, ChevronsRight } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const onSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert('Subscribed: ' + email);
      setEmail('');
    }
  };

  return (
    <footer className="relative pt-20 pb-10 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <a href="/" className="text-white text-3xl font-medium tracking-tight inline-block mb-8">Anuska sahana<span className="text-[#ff8a4c]">.</span></a>
            <h4 className="text-2xl lg:text-3xl font-medium text-white mb-3">Join our Newsletter!</h4>
            <p className="text-white/55 text-sm mb-6 max-w-md">Join our mailing list today and be the first to hear about our latest updates!</p>
            <form onSubmit={onSub} className="flex items-center gap-3 max-w-md">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#ff8a4c] transition-colors" />
              <button type="submit" className="btn-orange w-11 h-11 flex items-center justify-center flex-shrink-0">
                <ChevronsRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="lg:col-span-2">
            <h5 className="text-white/55 text-xs uppercase tracking-widest mb-5">Pages</h5>
            <ul className="space-y-3 text-sm text-white/85">
              {['Home', 'About us', 'Blogs', 'Services', 'Projects', 'Pricing'].map((l) => (
                <li key={l}><a href="#" className="hover:text-[#ff8a4c] transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h5 className="text-white/55 text-xs uppercase tracking-widest mb-5">Inner Pages</h5>
            <ul className="space-y-3 text-sm text-white/85">
              {['Blog Single', 'Service Single', 'Project Single', 'Pricing Single', 'Contact'].map((l) => (
                <li key={l}><a href="#" className="hover:text-[#ff8a4c] transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h5 className="text-white/55 text-xs uppercase tracking-widest mb-5">Contact</h5>
            <ul className="space-y-4 text-sm text-white/85">
              <li className="flex items-start gap-3"><Mail className="w-4 h-4 text-[#ff8a4c] mt-0.5" /><div><p className="text-white/55 text-xs">Email</p><a href="mailto:anuskasahana.Sdm@gmail.com" className="hover:text-[#ff8a4c]">anuskasahana.Sdm@gmail.com</a></div></li>
              <li className="flex items-start gap-3"><Phone className="w-4 h-4 text-[#ff8a4c] mt-0.5" /><div><p className="text-white/55 text-xs">Sales</p><a href="tel:7384641581" className="hover:text-[#ff8a4c]">7384641581</a></div></li>
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-[#ff8a4c] mt-0.5" /><div><p className="text-white/55 text-xs">Visit</p>shapoorji sukhobrishti complex</div></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/45 text-xs text-center">© Copyright 2025 | Design & Developed By <span className="text-white/70">Anuska sahana</span> - <span className="text-white/70">License</span> | Powered By <span className="text-white/70">Webflow</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
