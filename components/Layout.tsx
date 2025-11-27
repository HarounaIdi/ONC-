import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Search, Radio, Shield } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      closeMenu();
    }
  };

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Actualités', path: '/actualites' },
    { name: 'Missions', path: '/missions' },
    { name: 'À Propos', path: '/apropos' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-dore' : 'text-gray-100 hover:text-dore transition-colors';
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-gray-50 text-slate-800">
      {/* Sticky Header with Glassmorphism */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-blue-nuit/95 backdrop-blur-md shadow-md py-3' : 'bg-blue-nuit py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo area */}
            <div className="flex-shrink-0 flex items-center gap-3 group">
              <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
                <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
                   {/* Logo symbolique : Bouclier (Protection/Régulation) + Ondes (Communication) */}
                   <Shield className="text-blue-800 fill-dore absolute inset-0 w-full h-full" strokeWidth={1.5} />
                   <Radio className="text-blue-nuit relative z-10 w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-serif font-bold text-2xl leading-none tracking-tight">ONC<span className="text-dore">.</span></span>
                  <span className="text-gray-400 text-[0.6rem] uppercase tracking-[0.2em] mt-1 hidden sm:block font-medium">Observatoire National</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-10">
              <nav className="flex space-x-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`${isActive(link.path)} text-xs font-bold uppercase tracking-[0.15em] relative group py-2 font-sans`}
                  >
                    {link.name}
                    <span className={`absolute bottom-0 left-0 w-full h-px bg-dore transform origin-left transition-transform duration-300 ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                  </Link>
                ))}
              </nav>

              {/* Desktop Search */}
              <form onSubmit={handleSearch} className="relative group">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="bg-transparent border-b border-blue-700/50 text-white py-1 pl-0 pr-8 text-sm focus:border-dore outline-none w-24 focus:w-48 transition-all duration-300 placeholder-blue-300/50 font-light"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit" 
                  className="absolute right-0 top-0 h-full w-6 flex items-center justify-center text-blue-300 group-focus-within:text-dore transition-colors"
                  aria-label="Rechercher"
                >
                  <Search size={14} />
                </button>
              </form>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                id="mobile-menu-button"
                onClick={toggleMenu}
                className="text-white hover:text-dore focus:outline-none p-2 transition-colors"
                aria-label="Ouvrir le menu"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          id="mobile-menu"
          className={`fixed inset-0 z-40 bg-blue-nuit transform transition-transform duration-300 ease-in-out md:hidden flex flex-col pt-24 px-6 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="mb-8">
             <form onSubmit={handleSearch} className="relative w-full">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="w-full bg-blue-800/30 text-white border-b border-blue-600 py-3 pl-2 pr-10 text-lg font-light focus:border-dore outline-none placeholder-blue-400/50 font-serif"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit" 
                  className="absolute right-2 top-0 h-full px-3 flex items-center justify-center text-blue-300 hover:text-white"
                  aria-label="Rechercher"
                >
                  <Search size={20} />
                </button>
              </form>
          </div>
          <div className="space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={`block text-3xl font-serif font-medium ${location.pathname === link.path ? 'text-dore' : 'text-white'} hover:text-dore transition-colors`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="mt-auto mb-10 pt-8 border-t border-blue-800">
             <div className="flex gap-6 justify-center">
                <a href="#" className="text-gray-400 hover:text-dore transition-colors"><Facebook size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-dore transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-dore transition-colors"><Linkedin size={20} /></a>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-blue-nuit text-white pt-20 pb-10 border-t border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* About Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                 <Shield className="text-dore" size={28} />
                 <span className="font-serif font-bold text-2xl tracking-tight">ONC Niger</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Autorité administrative indépendante garante de la liberté de la presse et de l'accès équitable aux médias.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-dore font-sans font-bold uppercase tracking-[0.2em] text-xs mb-8">Institution</h3>
              <ul className="space-y-4 text-sm text-gray-400 font-light">
                <li><Link to="/missions" className="hover:text-white hover:translate-x-1 transition-all inline-block">Nos Missions</Link></li>
                <li><Link to="/apropos" className="hover:text-white hover:translate-x-1 transition-all inline-block">Gouvernance</Link></li>
                <li><Link to="/actualites" className="hover:text-white hover:translate-x-1 transition-all inline-block">Communiqués</Link></li>
              </ul>
            </div>

             {/* Resources */}
             <div>
              <h3 className="text-dore font-sans font-bold uppercase tracking-[0.2em] text-xs mb-8">Ressources</h3>
              <ul className="space-y-4 text-sm text-gray-400 font-light">
                <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Carte de Presse</Link></li>
                <li><Link to="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Législation</Link></li>
                <li><Link to="/contact" className="hover:text-white hover:translate-x-1 transition-all inline-block">FAQ</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-dore font-sans font-bold uppercase tracking-[0.2em] text-xs mb-8">Contact</h3>
              <ul className="space-y-5 text-sm text-gray-400 font-light">
                <li className="flex items-start gap-4 group">
                  <MapPin size={18} className="mt-0.5 text-blue-400 group-hover:text-dore transition-colors" />
                  <span>Rue de l'Éthique, Plateau<br />Niamey, Niger</span>
                </li>
                <li className="flex items-center gap-4 group">
                  <Mail size={18} className="text-blue-400 group-hover:text-dore transition-colors" />
                  <a href="mailto:contact@onc.ne" className="hover:text-white transition-colors">contact@onc.ne</a>
                </li>
                <li className="flex items-center gap-4 group">
                   <Phone size={18} className="text-blue-400 group-hover:text-dore transition-colors" />
                  <span>+227 20 00 00 00</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-blue-900/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-light uppercase tracking-wider">
            <p>
              &copy; {new Date().getFullYear()} Observatoire National de la Communication.
            </p>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-dore transition-colors">Mentions Légales</a>
              <a href="#" className="hover:text-dore transition-colors">Confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;