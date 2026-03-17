import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { ContactModal } from './ContactModal';

const LOGO_URL = "https://customer-assets.emergentagent.com/job_msme-creative-lab/artifacts/thbi9s8o_logo%20colored%404x.png";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'WHAT WE DO', id: 'services' },
    { name: 'WHY US', id: 'why-us' },
    { name: 'HOW WE DO IT', id: 'process' },
    { name: 'TESTIMONIALS', id: 'testimonials' },
  ];

  return (
    <>
      <nav
        data-testid="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-blue-100 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center group"
              data-testid="logo-link"
            >
              <img 
                src={LOGO_URL} 
                alt="Oracle Solutions" 
                className="h-10 md:h-12 w-auto object-contain"
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="nav-link text-base font-semibold"
                  data-testid={`nav-${link.id}`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden md:block">
              <Button
                onClick={() => setIsModalOpen(true)}
                className="btn-primary text-sm"
                data-testid="nav-cta-btn"
              >
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-3 text-[#154360] rounded-lg active:bg-[#154360]/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              data-testid="mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div
            className="md:hidden bg-white border-t border-blue-100 shadow-xl"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col px-4 py-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-[#154360] font-semibold text-base hover:text-[#2980B9] hover:bg-[#E8F6FC] py-3 px-3 rounded-lg transition-colors"
                  data-testid={`mobile-nav-${link.id}`}
                >
                  {link.name}
                </button>
              ))}
              <Button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsModalOpen(true);
                }}
                className="btn-primary mt-3"
                data-testid="mobile-cta-btn"
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Contact Modal */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
