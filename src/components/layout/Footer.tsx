import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMPANY_INFO } from '../../utils/constants';
import { getCallUrl, getDirectWhatsAppUrl } from '../../utils/whatsapp';

const quickLinks = [
  { key: 'navHome', path: '/' },
  { key: 'navAbout', path: '/about' },
  { key: 'navServices', path: '/services' },
  { key: 'navFleet', path: '/fleet' },
  { key: 'navPricing', path: '/pricing' },
  { key: 'navContact', path: '/contact' },
];

const serviceLinks = [
  { key: 'airportTransfer', path: '/services#airport' },
  { key: 'outstationTrips', path: '/services#outstation' },
  { key: 'corporateRental', path: '/services#corporate' },
  { key: 'weddingEvents', path: '/services#wedding' },
  { key: 'localPackages', path: '/services#local' },
];

export default function Footer() {
  const { t, isHindi } = useLanguage();

  return (
    <footer className="bg-black text-white">
      <div className="container-custom mx-auto px-4">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xl">P</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg">{t('companyName')}</h3>
                <p className="text-gold-500 text-xs">{t('since2019')}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t('footerAbout')}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-gold-500">{t('quickLinks')}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-gold-500 transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                    {t(link.key as any)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-gold-500">{t('ourServices')}</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-gold-500 transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                    {t(link.key as any)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-gold-500">{t('contactInfo')}</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={getCallUrl()}
                  className="flex items-start gap-3 text-gray-400 hover:text-gold-500 transition-colors group"
                >
                  <Phone className="w-5 h-5 mt-0.5 text-gold-500 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm">{COMPANY_INFO.primaryPhone}</p>
                    <p className="text-sm">{COMPANY_INFO.secondaryPhone}</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-start gap-3 text-gray-400 hover:text-gold-500 transition-colors group"
                >
                  <Mail className="w-5 h-5 mt-0.5 text-gold-500 group-hover:scale-110 transition-transform" />
                  <span className="text-sm break-all">{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-gray-400 hover:text-gold-500 transition-colors group"
                >
                  <MapPin className="w-5 h-5 mt-0.5 text-gold-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">
                    {isHindi ? COMPANY_INFO.addressHindi : COMPANY_INFO.address}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <Clock className="w-5 h-5 mt-0.5 text-gold-500" />
                <span className="text-sm">{t('workingHoursValue')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-white/10">
          <div className="h-64 rounded-xl overflow-hidden mb-6">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5677!2d77.169728!3d28.654939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03c47c357b39%3A0xd0e6caf97c91933!2sPankaj%20tour%20and%20travels!5e0!3m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pankaj Tour and Travels Location"
            />
          </div>
        </div>

        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {t('copyright')}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/terms" className="text-gray-500 hover:text-gold-500 text-sm transition-colors">
              {t('navTerms')}
            </Link>
            <Link to="/faq" className="text-gray-500 hover:text-gold-500 text-sm transition-colors">
              {t('navFaq')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
