const About = () => {
  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20 space-y-4">
          <p className="text-[11px] tracking-[0.4em] uppercase text-zinc-500 animate-fade-in">Established 2026</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-[0.2em] uppercase">The Philosophy</h1>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8">
            <h2 className="text-xl font-bold tracking-[0.2em] uppercase">Street x Luxury</h2>
            <p className="text-zinc-400 leading-relaxed text-[15px]">
              Street Fleece was born from the tension between the raw energy of urban culture and the uncompromising standards of high-end craftsmanship. We believe that streetwear shouldn't be disposable, and luxury shouldn't be inaccessible.
            </p>
            <p className="text-zinc-400 leading-relaxed text-[15px]">
              Every piece in our collection is meticulously engineered using premium materials—from Italian silk blends to heavyweight Japanese cotton—ensuring that each garment feels as exceptional as it looks.
            </p>
          </div>
          <div className="aspect-[4/5] bg-zinc-900 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800" 
              alt="Craftsmanship" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <div className="aspect-[4/5] bg-zinc-800 overflow-hidden md:order-2">
            <img 
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800" 
              alt="Design" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <div className="space-y-8 md:order-1">
            <h2 className="text-xl font-bold tracking-[0.2em] uppercase">Sustainable Vanguard</h2>
            <p className="text-zinc-400 leading-relaxed text-[15px]">
              We are committed to a future where style and sustainability coexist. By focusing on small-batch production and ethical sourcing, we minimize our environmental footprint while maximizing the longevity of your wardrobe.
            </p>
            <div className="pt-4">
              <button className="text-[11px] font-bold tracking-[0.2em] uppercase border-b border-white pb-2 hover:text-zinc-400 hover:border-zinc-400 transition-all">
                Read our commitment
              </button>
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className="py-20 border-t border-zinc-900 text-center">
          <blockquote className="text-2xl md:text-3xl font-light italic text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            "Street Fleece isn't just a brand; it's a movement towards a more refined, conscious way of living."
          </blockquote>
          <p className="mt-8 text-[11px] tracking-[0.3em] uppercase text-zinc-500">— Founder, Street Fleece</p>
        </div>
      </div>
    </div>
  );
};

export default About;
