import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, Mail, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  // Menu lengkap seperti semula
  const navigationItems = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Profil', href: '#profil' },
    { name: 'Destinasi', href: '#destinasi' },
    { name: 'Paket Wisata', href: '#paket-wisata' },
    { name: 'UMKM', href: '#ekonomi' },
    { name: 'Budaya', href: '#budaya' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'Kontak', href: '#kontak' },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);

      // Update active section based on scroll position
      const sections = navigationItems.map(item => item.href.substring(1));
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-red-900 via-green-900 to-blue-900 text-white py-2 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between">
            <div className="flex items-center space-x-4 animate-fade-in">
              <div className="flex items-center space-x-1">
                <MapPin size={14} />
                <span>Kec. Silungkang, Kota Sawahlunto, Sumbar</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 animate-fade-in">
              <div className="flex items-center space-x-1">
                <Phone size={14} />
                <span>+62 813-xxxx-xxxx</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail size={14} />
                <span>info@silungkangoso.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
            : 'bg-gradient-to-r from-red-900/90 via-green-900/90 to-blue-900/90 backdrop-blur-sm'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3 animate-slide-in-left">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300">
                  <span className={`font-bold text-lg transition-colors duration-300 ${
                    isScrolled ? 'text-red-900' : 'text-red-900'
                  }`}>SO</span>
                </div>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 animate-pulse"></div>
              </div>
              <div className="animate-fade-in-up">
                <h1 className={`text-xl font-bold transition-colors duration-300 ${
                  isScrolled ? 'text-gray-900' : 'text-yellow-400'
                }`}>
                  Desa Wisata
                </h1>
                <p className={`text-sm transition-colors duration-300 ${
                  isScrolled ? 'text-gray-600' : 'text-yellow-200'
                }`}>
                  Silungkang Oso
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 relative group animate-fade-in-down ${
                    activeSection === item.href.substring(1)
                      ? isScrolled 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'bg-yellow-500 text-black shadow-md'
                      : isScrolled
                        ? 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                        : 'text-white hover:text-yellow-300 hover:bg-white/10'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.name}
                  <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    isScrolled ? 'bg-blue-600' : 'bg-yellow-400'
                  }`}></span>
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <Button 
              className={`hidden lg:flex bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-semibold px-6 py-2 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl animate-fade-in-right`}
              onClick={() => scrollToSection('#paket-wisata')}
            >
              Booking Sekarang
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className={`lg:hidden transition-all duration-300 hover:scale-110 ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="relative">
                {isMenuOpen ? (
                  <X size={24} className="animate-spin-in" />
                ) : (
                  <Menu size={24} className="animate-fade-in" />
                )}
              </div>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className={`lg:hidden transition-all duration-500 ease-in-out overflow-hidden ${
            isMenuOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'
          }`}>
            <div className="border-t border-white/20 pt-4">
              <div className="grid grid-cols-2 gap-2">
                {navigationItems.map((item, index) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`text-left p-3 rounded-lg transition-all duration-300 hover:scale-105 animate-slide-in-up ${
                      activeSection === item.href.substring(1)
                        ? isScrolled
                          ? 'bg-blue-600 text-white'
                          : 'bg-yellow-500 text-black'
                        : isScrolled
                          ? 'text-gray-700 hover:bg-gray-100'
                          : 'text-white hover:bg-white/10'
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <Button 
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-semibold transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
                  onClick={() => scrollToSection('#paket-wisata')}
                >
                  Booking Sekarang
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}