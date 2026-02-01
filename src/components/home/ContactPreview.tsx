import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMPANY_INFO } from '../../utils/constants';
import { getCallUrl, getDirectWhatsAppUrl } from '../../utils/whatsapp';

export default function ContactPreview() {
  const { t, isHindi } = useLanguage();

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-gold-500 font-medium text-sm uppercase tracking-wider">
              {t('navContact')}
            </span>
            <h2 className="heading-lg text-gray-900 mt-2 mb-6">{t('contactTitle')}</h2>
            <p className="text-gray-600 mb-8">{t('contactSubtitle')}</p>

            <div className="space-y-6">
              <a
                href={getCallUrl()}
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                  <Phone className="w-6 h-6 text-gold-500 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{t('phone')}</p>
                  <p className="text-gray-600">{COMPANY_INFO.primaryPhone}</p>
                  <p className="text-gray-600">{COMPANY_INFO.secondaryPhone}</p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                  <Mail className="w-6 h-6 text-gold-500 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{t('email')}</p>
                  <p className="text-gray-600 break-all">{COMPANY_INFO.email}</p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-gold-500/10 rounded-lg flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                  <MapPin className="w-6 h-6 text-gold-500 group-hover:text-black transition-colors" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{t('address')}</p>
                  <p className="text-gray-600">
                    {isHindi ? COMPANY_INFO.addressHindi : COMPANY_INFO.address}
                  </p>
                </div>
              </a>
            </div>

            <div className="flex gap-4 mt-8">
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                {t('contactTitle')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={getDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg flex items-center gap-2 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                {t('whatsappUs')}
              </a>
            </div>
          </div>

          <div className="h-[400px] rounded-2xl overflow-hidden shadow-xl">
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
      </div>
    </section>
  );
}
