import { MapPin, Navigation, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { COVERAGE_AREAS, POPULAR_ROUTES } from '../utils/constants';
import { openWhatsApp, getCallUrl, getDirectWhatsAppUrl } from '../utils/whatsapp';
import { useSEO, SEO_DATA, generateBreadcrumbSchema } from '../utils/seo';

const regionImages: Record<string, string> = {
  rajasthan: '/images/coverage-areas/new_district_map_of_rajasthan.png',
  uttarakhand: '/images/coverage-areas/uttarakhand.png',
  himachal: '/images/coverage-areas/map_of_himachal_pradesh.png',
  punjab: '/images/coverage-areas/punjab.webp',
  up: '/images/coverage-areas/uttar-pradesh.jpg',
};

const regionNames: Record<string, { en: string; hi: string }> = {
  rajasthan: { en: 'Rajasthan', hi: 'राजस्थान' },
  uttarakhand: { en: 'Uttarakhand', hi: 'उत्तराखंड' },
  himachal: { en: 'Himachal Pradesh', hi: 'हिमाचल प्रदेश' },
  punjab: { en: 'Punjab & Chandigarh', hi: 'पंजाब और चंडीगढ़' },
  up: { en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश' },
};

export default function Coverage() {
  const { t, isHindi } = useLanguage();

  useSEO({
    ...SEO_DATA.coverage,
    canonicalPath: '/coverage',
    structuredData: generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Coverage', path: '/coverage' },
    ]),
  });

  const handleBookRoute = (destination: string) => {
    openWhatsApp({ destination, pickup: 'Delhi' });
  };

  return (
    <>
      <PageHero
        titleKey="navCoverage"
        subtitleKey="coverageSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{t('localCoverage')}</h2>
                  <p className="text-gray-500">Delhi NCR</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6">{t('localCoverageDesc')}</p>
              <div className="flex flex-wrap gap-3">
                {(isHindi ? COVERAGE_AREAS.localHindi : COVERAGE_AREAS.local).map((area) => (
                  <span
                    key={area}
                    className="px-4 py-2 bg-gold-500/10 rounded-full text-gold-600 font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224356.8294936186!2d77.0266271!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Delhi NCR Coverage"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black text-white">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
                <Navigation className="w-6 h-6 text-black" />
              </div>
            </div>
            <h2 className="heading-lg text-white mb-3">{t('outstationCoverage')}</h2>
            <p className="text-gray-400">{t('outstationCoverageDesc')}</p>
            <div className="mt-4 h-1 w-20 bg-gold-500 rounded-full mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {Object.entries(COVERAGE_AREAS.outstation).map(([key, places]) => (
              <div
                key={key}
                className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-gold-500/50 transition-colors group"
              >
                <div className="relative h-32 overflow-hidden">
                  <img
                    src={regionImages[key]}
                    alt={regionNames[key]?.en}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <h3 className="absolute bottom-3 left-3 text-white font-semibold">
                    {isHindi ? regionNames[key]?.hi : regionNames[key]?.en}
                  </h3>
                </div>
                <div className="p-4">
                  <ul className="space-y-2">
                    {places.map((place) => (
                      <li key={place} className="flex items-center gap-2 text-gray-400 text-sm">
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                        {place}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <SectionHeader titleKey="popularRoutes" subtitleKey="popularRoutesSubtitle" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {POPULAR_ROUTES.map((route) => (
              <div
                key={route.key}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => handleBookRoute(route.to)}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gold-500/10 rounded-full flex items-center justify-center">
                    <Navigation className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{t(route.key as any)}</p>
                    <p className="text-xs text-gray-500">{route.from} → {route.to}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <span>{route.distance} {t('km')}</span>
                  <span>{route.duration} {t('hours')}</span>
                </div>
                <button className="w-full btn-secondary !py-2 text-sm">
                  {t('bookNow')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gold-500">
        <div className="container-custom mx-auto px-4 text-center">
          <h2 className="heading-md text-black mb-4">
            {isHindi ? 'अपना गंतव्य नहीं मिला?' : "Can't Find Your Destination?"}
          </h2>
          <p className="text-black/70 mb-8 max-w-2xl mx-auto">
            {isHindi
              ? 'चिंता न करें! हम पूरे भारत में कहीं भी यात्रा की व्यवस्था कर सकते हैं। अपने गंतव्य के साथ हमसे संपर्क करें।'
              : "Don't worry! We can arrange travel anywhere in India. Contact us with your destination."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={getCallUrl()} className="bg-black text-gold-500 font-semibold px-8 py-4 rounded-lg flex items-center gap-2 hover:bg-black/90 transition-colors">
              <Phone className="w-5 h-5" />
              {t('callUs')}
            </a>
            <a
              href={getDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white font-semibold px-8 py-4 rounded-lg flex items-center gap-2 hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              {t('whatsappUs')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
