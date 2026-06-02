const Footer = () => {
  return (
    <footer className="bg-white text-black py-20 border-t border-zinc-100">
      <div className="max-w-full mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-16">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <h3 className="text-[14px] font-black tracking-[0.4em] uppercase">Street Fleece</h3>
          <p className="text-zinc-400 text-[10px] font-bold tracking-widest leading-relaxed max-w-xs uppercase">
            A global design studio specializing in luxury craft and elevated streetwear. Los Angeles / Paris / Tokyo.
          </p>
        </div>

        {/* Shop Column */}
        <div className="space-y-6">
          <h4 className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-300">Collections</h4>
          <ul className="space-y-3 text-[10px] font-bold tracking-widest uppercase">
            <li><a href="/shop" className="hover:text-zinc-400 transition-colors">New Arrivals</a></li>
            <li><a href="/shop?cat=hoodies" className="hover:text-zinc-400 transition-colors">The Originals</a></li>
            <li><a href="/shop?cat=joggers" className="hover:text-zinc-400 transition-colors">Tailored Series</a></li>
            <li><a href="/shop?cat=caps" className="hover:text-zinc-400 transition-colors">Accessories</a></li>
          </ul>
        </div>

        {/* Support Column */}
        <div className="space-y-6">
          <h4 className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-300">Client Service</h4>
          <ul className="space-y-3 text-[10px] font-bold tracking-widest uppercase">
            <li><a href="/contact" className="hover:text-zinc-400 transition-colors">Contact Concierge</a></li>
            <li><a href="/shipping" className="hover:text-zinc-400 transition-colors">Shipping & Returns</a></li>
            <li><a href="/faq" className="hover:text-zinc-400 transition-colors">Privacy & Terms</a></li>
            <li><a href="/about" className="hover:text-zinc-400 transition-colors">Our World</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-6">
          <h4 className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-300">Registry</h4>
          <p className="text-zinc-400 text-[10px] font-bold tracking-widest uppercase">Join for exclusive access.</p>
          <div className="flex border-b border-zinc-200 pb-2">
            <input 
              type="email" 
              placeholder="ENTER EMAIL" 
              className="bg-transparent border-none outline-none text-[10px] font-black tracking-widest w-full placeholder:text-zinc-200 uppercase"
            />
            <button className="text-[10px] font-black uppercase tracking-widest hover:text-zinc-400 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-full mx-auto px-6 md:px-10 mt-24 flex flex-col md:flex-row justify-between items-center text-[9px] font-black text-zinc-300 tracking-[0.4em] uppercase">
        <p>© 2026 STREET FLEECE STUDIO. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-10 mt-6 md:mt-0">
          <span className="hover:text-black cursor-pointer transition-colors">Instagram</span>
          <span className="hover:text-black cursor-pointer transition-colors">Twitter</span>
          <span className="hover:text-black cursor-pointer transition-colors">WeChat</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
