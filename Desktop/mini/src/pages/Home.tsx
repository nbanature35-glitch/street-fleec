import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-black text-white w-full h-screen overflow-hidden">
      {/* Ultra-Minimalist Hero Section */}
      <section className="relative w-full h-full flex items-center justify-center">
        
        {/* Full Screen High-Fashion Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1539109132304-972993896197?auto=format&fit=crop&q=80&w=2000" 
            alt="Street Fleece Editorial" 
            className="w-full h-full object-cover object-center grayscale-[10%]"
          />
          {/* Subtle Overlay to ensure button visibility */}
          <div className="absolute inset-0 bg-black/10 z-10" />
        </div>
        
        {/* Centered Action Button */}
        <div className="relative z-20">
          <Link 
            to="/shop" 
            className="inline-block bg-white text-black px-16 py-5 text-[11px] font-[1000] tracking-[0.5em] uppercase hover:bg-black hover:text-white transition-all duration-700 shadow-2xl transform hover:scale-105"
          >
            Shop Now
          </Link>
        </div>

        {/* Minimal Footer Detail for Aesthetic */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-[9px] font-black tracking-[0.4em] uppercase text-white/40">
          Street Fleece Studio © 2026
        </div>
      </section>
    </div>
  );
};

export default Home;
