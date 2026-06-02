import { useState, useEffect } from 'react';
import { ShoppingBag, User, Search, Menu, X, LogOut } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Standard professional luxury styling
  const navClass = `fixed top-0 w-full z-50 transition-all duration-500 ${
    (isScrolled || !isHomePage) 
      ? 'bg-white/95 backdrop-blur-md border-b border-zinc-100 py-6 text-black' 
      : 'bg-transparent border-transparent py-10 text-white'
  }`;

  return (
    <nav className={navClass}>
      <div className="max-w-full mx-auto px-6 md:px-16">
        
        {/* LOGO: Bold, Centered, at the top */}
        <div className="w-full flex justify-center mb-8 md:mb-10">
          <Link to="/" className="text-3xl md:text-5xl font-[1000] tracking-[0.5em] uppercase whitespace-nowrap">
            Street Fleece
          </Link>
        </div>

        {/* HORIZONTAL NAVS: Spaced and Professional */}
        <div className="flex items-center justify-between border-t border-zinc-100/10 pt-6">
          
          {/* Left Side Navigation */}
          <div className="flex-1 hidden lg:flex items-center space-x-14 text-[10px] font-black tracking-[0.4em] uppercase">
            <Link to="/" className="hover:opacity-40 transition-opacity">Home</Link>
            <Link to="/shop" className="hover:opacity-40 transition-opacity">Shop All</Link>
            <Link to="/about" className="hover:opacity-40 transition-opacity">World</Link>
            <Link to="/contact" className="hover:opacity-40 transition-opacity">Contact</Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex-1">
            <button onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} strokeWidth={1} />
            </button>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-8 md:space-x-12 text-[10px] font-black tracking-[0.4em] uppercase">
            <button className="hidden md:block hover:opacity-40 transition-opacity">
              <Search size={18} strokeWidth={1.5} />
            </button>

            <div className="flex items-center">
              {isAuthenticated ? (
                <div className="flex items-center space-x-6">
                  <span className="hidden md:block text-[9px] text-zinc-400 tracking-[0.2em]">{user?.name}</span>
                  <button onClick={() => logout()} className="hover:opacity-40 transition-opacity">
                    <LogOut size={18} strokeWidth={1.5} />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="hover:opacity-40 transition-opacity flex items-center space-x-3">
                  <User size={18} strokeWidth={1.5} />
                  <span className="hidden lg:inline">Account</span>
                </Link>
              )}
            </div>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="flex items-center space-x-3 hover:opacity-40 transition-opacity"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="hidden lg:inline">Cart ({totalItems})</span>
              {totalItems > 0 && (
                <span className="lg:hidden text-[9px] font-black underline">{totalItems}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Full Screen Mobile Drawer */}
      <div className={`fixed inset-0 bg-white z-[100] transition-transform duration-700 ease-in-out text-black ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-8 flex justify-between items-center border-b border-zinc-100">
          <span className="text-[10px] font-black tracking-widest uppercase">Menu</span>
          <button onClick={() => setIsMobileMenuOpen(false)}>
            <X size={30} strokeWidth={1} />
          </button>
        </div>
        <div className="flex flex-col p-12 space-y-10 text-2xl font-light tracking-[0.3em] uppercase">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop All</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>The World</Link>
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          {!isAuthenticated && (
            <Link to="/login" className="pt-10 text-sm font-bold" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
