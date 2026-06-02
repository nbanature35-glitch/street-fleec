import { Mail, Phone, MapPin, Instagram, Twitter } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20 text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-[0.2em] uppercase">Connect</h1>
          <p className="text-[11px] text-zinc-500 tracking-widest uppercase">We're here to assist with your inquiry</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-16">
            <div className="space-y-8">
              <h2 className="text-sm font-bold tracking-[0.3em] uppercase border-b border-zinc-900 pb-4">Client Services</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <Mail size={20} strokeWidth={1.5} className="text-zinc-500 group-hover:text-white transition-colors" />
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Email</p>
                    <p className="text-sm tracking-wide">concierge@streetfleece.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 group">
                  <Phone size={20} strokeWidth={1.5} className="text-zinc-500 group-hover:text-white transition-colors" />
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Phone</p>
                    <p className="text-sm tracking-wide">+1 (888) STREET-FL</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-sm font-bold tracking-[0.3em] uppercase border-b border-zinc-900 pb-4">Studio Location</h2>
              <div className="flex items-start space-x-4">
                <MapPin size={20} strokeWidth={1.5} className="text-zinc-500" />
                <p className="text-sm tracking-wide leading-relaxed">
                  742 Evergreen Terrace<br />
                  Los Angeles, CA 90001<br />
                  United States
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-sm font-bold tracking-[0.3em] uppercase border-b border-zinc-900 pb-4">Social</h2>
              <div className="flex space-x-8">
                <a href="#" className="flex items-center space-x-2 text-zinc-500 hover:text-white transition-colors">
                  <Instagram size={18} strokeWidth={1.5} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Instagram</span>
                </a>
                <a href="#" className="flex items-center space-x-2 text-zinc-500 hover:text-white transition-colors">
                  <Twitter size={18} strokeWidth={1.5} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Twitter</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-zinc-950 p-8 md:p-12 border border-zinc-900">
            <form className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="relative group">
                  <input 
                    type="text" 
                    placeholder="First Name" 
                    className="w-full bg-transparent border-b border-zinc-800 py-3 text-[11px] uppercase tracking-widest outline-none focus:border-white transition-colors placeholder:text-zinc-600"
                  />
                </div>
                <div className="relative group">
                  <input 
                    type="text" 
                    placeholder="Last Name" 
                    className="w-full bg-transparent border-b border-zinc-800 py-3 text-[11px] uppercase tracking-widest outline-none focus:border-white transition-colors placeholder:text-zinc-600"
                  />
                </div>
              </div>
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-transparent border-b border-zinc-800 py-3 text-[11px] uppercase tracking-widest outline-none focus:border-white transition-colors placeholder:text-zinc-600"
                />
              </div>
              <div className="relative group">
                <select 
                  className="w-full bg-transparent border-b border-zinc-800 py-3 text-[11px] uppercase tracking-widest outline-none focus:border-white transition-colors text-zinc-600 appearance-none"
                >
                  <option>General Inquiry</option>
                  <option>Order Support</option>
                  <option>Press & Media</option>
                  <option>Wholesale</option>
                </select>
              </div>
              <div className="relative group">
                <textarea 
                  rows={4}
                  placeholder="Your Message" 
                  className="w-full bg-transparent border-b border-zinc-800 py-3 text-[11px] uppercase tracking-widest outline-none focus:border-white transition-colors placeholder:text-zinc-600 resize-none"
                />
              </div>
              <button className="w-full bg-white text-black py-4 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-zinc-200 transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
