import { Phone, MessageCircle, Shield, Star, Clock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getCallUrl, getDirectWhatsAppUrl } from '../../utils/whatsapp';
import BookingForm from '../ui/BookingForm';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/home/hero1.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" />
      </div>

      <div className="relative z-10 container-custom mx-auto px-4 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-4 py-1.5 bg-gold-500/20 border border-gold-500 rounded-full text-gold-500 text-sm font-medium flex items-center gap-2">
                <Shield className="w-4 h-4" />
                {t('since2019')}
              </span>
              <span className="px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-white text-sm font-medium flex items-center gap-2">
                <Star className="w-4 h-4 text-gold-500" />
                {t('rating')}
              </span>
              <span className="px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-white text-sm font-medium flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold-500" />
                {t('available247')}
              </span>
            </div>

            <h1 className="heading-xl text-white mb-6 leading-tight">
              {t('heroTitle')}
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={getDirectWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                {t('whatsappUs')}
              </a>
              <a
                href={getCallUrl()}
                className="btn-secondary flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                {t('callUs')}
              </a>
            </div>

            <div className="mt-10 pt-10 border-t border-white/10">
              <p className="text-gray-400 text-sm mb-4">Trusted by thousands across Delhi NCR</p>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gold-500">6+</p>
                  <p className="text-xs text-gray-400">{t('yearsExperience')}</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="text-center">
                  <p className="text-3xl font-bold text-gold-500">5000+</p>
                  <p className="text-xs text-gray-400">{t('happyCustomers')}</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="text-center">
                  <p className="text-3xl font-bold text-gold-500">25K+</p>
                  <p className="text-xs text-gray-400">{t('tripsCompleted')}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20 animate-slide-up">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-black" />
              </span>
              {t('quickBooking')}
            </h3>
            <BookingForm dark />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
