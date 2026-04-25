import { useState } from 'react';
import { ChevronsRight } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { Toaster } from './ui/toaster';

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '' });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast({ title: 'Please fill in name and email', variant: 'destructive' });
      return;
    }
    toast({ title: 'Message sent!', description: 'We will get back to you soon.', variant: 'default' });
    setForm({ name: '', email: '', phone: '', subject: '' });
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-white/60 text-sm mb-3">Contact us</p>
          <h3 className="text-3xl md:text-4xl lg:text-[44px] font-medium text-white">
            Want to get in touch with our services?<br />
            <span className="font-serif-italic gradient-peach-text">Send us Email!</span>
          </h3>
        </div>

        <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-x-10 gap-y-3">
          <div>
            <label className="text-white/55 text-xs uppercase tracking-wider">Name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="input-line" placeholder="Your name" />
          </div>
          <div>
            <label className="text-white/55 text-xs uppercase tracking-wider">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="input-line" placeholder="Email Address" />
          </div>
          <div>
            <label className="text-white/55 text-xs uppercase tracking-wider">Phone</label>
            <input type="tel" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} className="input-line" placeholder="Your phone" />
          </div>
          <div>
            <label className="text-white/55 text-xs uppercase tracking-wider">Subject</label>
            <input type="text" value={form.subject} onChange={(e) => setForm({...form, subject: e.target.value})} className="input-line" placeholder="Subject" />
          </div>

          <div className="md:col-span-2 mt-10 flex justify-center">
            <button type="submit" className="btn-orange-outline">
              <span className="btn-orange inline-flex items-center gap-3 pl-2 pr-7 py-2.5 text-sm font-medium">
                <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                  <ChevronsRight className="w-4 h-4" />
                </span>
                Send Message
              </span>
            </button>
          </div>
        </form>
      </div>
      <Toaster />
    </section>
  );
};

export default Contact;
