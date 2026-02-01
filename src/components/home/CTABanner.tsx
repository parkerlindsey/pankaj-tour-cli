import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getCallUrl, getDirectWhatsAppUrl } from '../../utils/whatsapp';
import { COMPANY_INFO } from '../../utils/constants';

export default function CTABanner() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/home/hero.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="relative z-10 container-custom mx-auto px-4 text-center">
        <h2 className="heading-lg text-white mb-4">{t('ctaTitle')}</h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">{t('ctaSubtitle')}</p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={getCallUrl()}
            className="btn-primary flex items-center gap-3 text-lg"
          >
            <Phone className="w-6 h-6" />
            <span>{COMPANY_INFO.primaryPhone}</span>
          </a>
          <a
            href={getDirectWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-lg flex items-center gap-3 transition-all text-lg"
          >
            <MessageCircle className="w-6 h-6" />
            {t('whatsappUs')}
          </a>
        </div>

        <p className="text-gray-400 mt-6 text-sm">{t('available247')}</p>
      </div>
    </section>
  );
}
