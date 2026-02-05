import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (path.startsWith('/#')) {
      const targetId = path.substring(2); // Remove '/#'
      
      if (location.pathname === '/') {
        // We are already home, just scroll
        const el = document.getElementById(targetId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 80; // offset for navbar
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      } else {
        // Navigate home and tell it to scroll
        navigate('/', { state: { targetId } });
      }
    } else {
      // Standard route navigation
      navigate(path);
    }
  };

  const navLinks = [
    { name: 'About Us', path: '/#about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Location', path: '/#location' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-cream/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl font-serif font-bold text-stone-850 tracking-tight">Fresh as a Daisy</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className="text-stone-850 hover:text-coffee-500 px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider transition-colors cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <Link to="/admin/login" className="text-stone-400 hover:text-stone-850 text-xs uppercase tracking-widest ml-4">
              Admin
            </Link>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-850 hover:text-coffee-700 p-2 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cream border-t border-stone-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className="text-stone-850 hover:bg-coffee-100 block px-3 py-2 rounded-md text-base font-medium text-center cursor-pointer"
              >
                {link.name}
              </a>
            ))}
             <Link to="/admin/login" className="text-stone-400 block px-3 py-2 text-center text-xs uppercase">
              Admin Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;