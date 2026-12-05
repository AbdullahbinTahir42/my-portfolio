import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion as Motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef(null);

  // Scroll spy for active section detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (location.pathname !== '/') return;

      const current = NAV_ITEMS.findLast(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 120;
      });
      setActiveSection(current?.id ?? 'home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
      className={`fixed left-0 right-0 top-0 z-50 border-b py-3.5 transition-colors duration-200 ${
        scrolled || isOpen || location.pathname !== '/'
          ? 'border-border-subtle bg-bg-base/95 shadow-elevation-low backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="group flex items-center gap-2.5 focus-visible:ring-1 focus-visible:ring-accent rounded-lg"
          aria-label="Abdullah Tahir - Home"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-1 border border-border-medium text-accent font-display font-bold text-sm shadow-inner-light group-hover:border-accent/50 transition-colors">
            AT
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-base tracking-tight text-content-primary">
              Abdullah <span className="text-content-secondary font-medium">Tahir</span>
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-accent font-semibold -mt-0.5">
              Computer Vision & AI Engineer
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1 rounded-full border border-border-subtle bg-surface-1/80 p-1.5 backdrop-blur-sm shadow-inner-light">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <Link
                key={item.id}
                to={item.id === 'home' ? '/' : `/#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent lg:px-4 ${
                  isActive
                    ? 'text-white'
                    : 'text-content-secondary hover:text-content-primary hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <Motion.div
                    layoutId="navbar-active-indicator"
                    className="absolute inset-0 rounded-full bg-accent/20 border border-accent/40 shadow-accent-sm"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right CTA - AI Chat */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/chat"
            aria-current={location.pathname === '/chat' ? 'page' : undefined}
            className="group relative inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent-light transition hover:bg-accent-hover hover:text-white focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Sparkles size={14} className="transition-transform group-hover:rotate-12" />
            <span>AI Assistant</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          ref={menuButtonRef}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={isOpen ? 'mobile-navigation' : undefined}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-border-medium bg-surface-1 text-content-secondary hover:text-content-primary focus-visible:ring-2 focus-visible:ring-accent"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
        {isOpen && (
          <div
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border-subtle bg-bg-base px-6 py-3 shadow-elevation-high md:hidden"
          >
            <nav id="mobile-navigation" aria-label="Main navigation" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  to={item.id === 'home' ? '/' : `/#${item.id}`}
                  onClick={() => setIsOpen(false)}
                  aria-current={activeSection === item.id && location.pathname === '/' ? 'location' : undefined}
                  className={`flex items-center rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                    activeSection === item.id && location.pathname === '/'
                      ? 'bg-accent/15 text-accent-light border border-accent/30'
                      : 'text-content-secondary hover:bg-white/[0.04] hover:text-content-primary'
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="my-2 border-t border-border-subtle pt-3">
                <Link
                  to="/chat"
                  onClick={() => setIsOpen(false)}
                  aria-current={location.pathname === '/chat' ? 'page' : undefined}
                  className="flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/15 px-4 py-2.5 text-sm font-semibold text-accent-light transition hover:bg-accent-hover hover:text-white"
                >
                  <Sparkles size={16} />
                  <span>AI Assistant</span>
                </Link>
              </div>
            </nav>
          </div>
        )}
    </header>
  );
};

export default Navbar;
