import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getCallUrl, getDirectWhatsAppUrl } from '../../utils/whatsapp';
import LanguageToggle from '../ui/LanguageToggle';

const navLinks = [
  { key: 'navHome', path: '/' },
  { key: 'navAbout', path: '/about' },
  { key: 'navServices', path: '/services' },
  { key: 'navFleet', path: '/fleet' },
  { key: 'navPricing', path: '/pricing' },
  { key: 'navGallery', path: '/gallery' },
  { key: 'navCoverage', path: '/coverage' },
  { key: 'navTestimonials', path: '/testimonials' },
  { key: 'navContact', path: '/contact' },
];

const moreLinks = [
  { key: 'navFaq', path: '/faq' },
  { key: 'navBlog', path: '/blog' },
  { key: 'navTerms', path: '/terms' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const { t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setShowMore(false);
  }, [location]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isOpen
          ? 'bg-black/95 backdrop-blur-md shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container-custom mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xl">P</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-white font-display font-bold text-lg leading-tight">
                {t('companyName')}
              </h1>
              <p className="text-gold-500 text-xs">{t('since2019')}</p>
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-1">
            {navLinks.slice(0, 7).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
                  isActive(link.path)
                    ? 'text-gold-500 bg-gold-500/10'
                    : 'text-white hover:text-gold-500 hover:bg-white/5'
                }`}
              >
                {t(link.key as any)}
              </Link>
            ))}
            <div className="relative">
              <button
                onClick={() => setShowMore(!showMore)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-white hover:text-gold-500 transition-colors rounded-lg hover:bg-white/5"
              >
                More
                <ChevronDown className={`w-4 h-4 transition-transform ${showMore ? 'rotate-180' : ''}`} />
              </button>
              {showMore && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-black/95 backdrop-blur-md rounded-lg shadow-xl border border-white/10 py-2 animate-slide-down">
                  {[...navLinks.slice(7), ...moreLinks].map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`block px-4 py-2 text-sm transition-colors ${
                        isActive(link.path)
                          ? 'text-gold-500 bg-gold-500/10'
                          : 'text-white hover:text-gold-500 hover:bg-white/5'
                      }`}
                    >
                      {t(link.key as any)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle />
            <a
              href={getCallUrl()}
              className="flex items-center gap-2 text-white hover:text-gold-500 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium hidden lg:inline">9871293944</span>
            </a>
            <a
              href={getDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2 !py-2 !px-4"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{t('bookNow')}</span>
            </a>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <div className="md:hidden">
              <LanguageToggle />
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="xl:hidden mt-4 pb-4 border-t border-white/10 pt-4 animate-slide-down">
            <div className="flex flex-col gap-1">
              {[...navLinks, ...moreLinks].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive(link.path)
                      ? 'text-gold-500 bg-gold-500/10'
                      : 'text-white hover:text-gold-500 hover:bg-white/5'
                  }`}
                >
                  {t(link.key as any)}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
              <a
                href={getCallUrl()}
                className="flex items-center gap-2 text-white hover:text-gold-500 transition-colors flex-1 justify-center py-2 border border-white/20 rounded-lg"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">{t('callUs')}</span>
              </a>
              <a
                href={getDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2 !py-2 flex-1 justify-center"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">{t('bookNow')}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
