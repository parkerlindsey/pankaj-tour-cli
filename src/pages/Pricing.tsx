import { Check, Phone, MessageCircle, Info, Calculator } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { VEHICLES } from '../utils/constants';
import { getCallUrl, getDirectWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';
import { useSEO, SEO_DATA, generateBreadcrumbSchema } from '../utils/seo';

const pricingPhilosophy = {
  titleEn: 'Our Pricing Philosophy',
  titleHi: 'हमारी मूल्य निर्धारण नीति',
  descEn: 'We believe in transparent and competitive pricing. No hidden charges, no surprises. What you see is what you pay. Contact us for the best rates tailored to your travel needs.',
  descHi: 'हम पारदर्शी और प्रतिस्पर्धी मूल्य निर्धारण में विश्वास करते हैं। कोई छिपे हुए शुल्क नहीं, कोई आश्चर्य नहीं। जो आप देखते हैं वही आप भुगतान करते हैं। आपकी यात्रा की जरूरतों के अनुसार सर्वोत्तम दरों के लिए हमसे संपर्क करें।',
};

const inclusions = {
  titleEn: "What's Included",
  titleHi: 'क्या शामिल है',
  items: [
    { en: 'Fuel charges', hi: 'ईंधन शुल्क' },
    { en: 'Driver allowance', hi: 'ड्राइवर भत्ता' },
    { en: 'Vehicle maintenance', hi: 'वाहन रखरखाव' },
    { en: 'AC throughout journey', hi: 'पूरी यात्रा में एसी' },
    { en: 'Professional driver', hi: 'पेशेवर ड्राइवर' },
    { en: 'GPS tracking', hi: 'जीपीएस ट्रैकिंग' },
  ],
};

const exclusions = {
  titleEn: 'Additional Charges',
  titleHi: 'अतिरिक्त शुल्क',
  items: [
    { en: 'Toll taxes (as per actuals)', hi: 'टोल टैक्स (वास्तविक के अनुसार)' },
    { en: 'Parking charges', hi: 'पार्किंग शुल्क' },
    { en: 'State permit (for outstation)', hi: 'राज्य परमिट (आउटस्टेशन के लिए)' },
    { en: 'Night halt charges (if applicable)', hi: 'नाइट हॉल्ट शुल्क (यदि लागू हो)' },
  ],
};

export default function Pricing() {
  const { t, isHindi } = useLanguage();

  useSEO({
    ...SEO_DATA.pricing,
    canonicalPath: '/pricing',
    structuredData: generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ]),
  });

  const handleGetQuote = (vehicle?: string) => {
    openWhatsApp({ vehicle, message: 'I would like to get a price quote.' });
  };

  return (
    <>
      <PageHero
        titleKey="navPricing"
        subtitleKey="pricingSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="w-16 h-16 mx-auto mb-6 bg-gold-500/10 rounded-full flex items-center justify-center">
              <Calculator className="w-8 h-8 text-gold-500" />
            </div>
            <h2 className="heading-md text-gray-900 mb-4">
              {isHindi ? pricingPhilosophy.titleHi : pricingPhilosophy.titleEn}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {isHindi ? pricingPhilosophy.descHi : pricingPhilosophy.descEn}
            </p>
          </div>

          <SectionHeader titleKey="localPackages" subtitleKey="localPackagesDesc" />

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
            {[
              { title: t('localPackage8hr'), hours: 8, km: 80, popular: false },
              { title: t('localPackage12hr'), hours: 12, km: 120, popular: true },
            ].map((pkg, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 ${
                  pkg.popular
                    ? 'bg-gold-500 text-black'
                    : 'bg-gray-50 border-2 border-gray-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black px-4 py-1 rounded-full text-gold-500 text-xs font-semibold">
                    {isHindi ? 'सबसे लोकप्रिय' : 'Most Popular'}
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{pkg.title}</h3>
                <p className={`text-sm mb-6 ${pkg.popular ? 'text-black/70' : 'text-gray-500'}`}>
                  {pkg.hours} {isHindi ? 'घंटे' : 'Hours'} / {pkg.km} {t('km')}
                </p>

                <div className="space-y-4 mb-8">
                  {VEHICLES.slice(0, 3).map((vehicle) => (
                    <div
                      key={vehicle.id}
                      className={`flex items-center justify-between py-3 border-b ${
                        pkg.popular ? 'border-black/10' : 'border-gray-200'
                      }`}
                    >
                      <span className="font-medium">
                        {isHindi ? vehicle.nameHindi : vehicle.name}
                      </span>
                      <span className={`font-semibold ${pkg.popular ? 'text-black' : 'text-gold-600'}`}>
                        {t('priceOnRequest')}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleGetQuote()}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    pkg.popular
                      ? 'bg-black text-gold-500 hover:bg-black/80'
                      : 'bg-gold-500 text-black hover:bg-gold-400'
                  }`}
                >
                  {t('getQuote')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-gray-900 mb-3">
              {isHindi ? 'आउटस्टेशन दरें' : 'Outstation Rates'}
            </h2>
            <p className="text-gray-600">
              {isHindi ? 'सभी वाहनों के लिए प्रति किमी दरें' : 'Per KM rates for all vehicles'}
            </p>
            <div className="mt-4 h-1 w-20 bg-gold-500 rounded-full mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VEHICLES.map((vehicle) => (
              <div key={vehicle.id} className="bg-white rounded-2xl p-6 shadow-lg">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-40 object-cover rounded-xl mb-4"
                />
                <h3 className="text-lg font-semibold mb-2">
                  {isHindi ? vehicle.nameHindi : vehicle.name}
                </h3>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-500 text-sm">{t('perKm')}</span>
                  <span className="text-xl font-bold text-gold-500">{t('priceOnRequest')}</span>
                </div>
                <button
                  onClick={() => handleGetQuote(vehicle.name)}
                  className="w-full btn-secondary !py-2 text-sm"
                >
                  {t('getQuote')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Check className="w-6 h-6 text-green-500" />
                {isHindi ? inclusions.titleHi : inclusions.titleEn}
              </h3>
              <ul className="space-y-3">
                {inclusions.items.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-700">{isHindi ? item.hi : item.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50 rounded-2xl p-8 border border-amber-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Info className="w-6 h-6 text-amber-500" />
                {isHindi ? exclusions.titleHi : exclusions.titleEn}
              </h3>
              <ul className="space-y-3">
                {exclusions.items.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center">
                      <span className="text-white text-xs">+</span>
                    </div>
                    <span className="text-gray-700">{isHindi ? item.hi : item.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-black text-white">
        <div className="container-custom mx-auto text-center">
          <h2 className="heading-lg text-white mb-4">
            {isHindi ? 'कस्टम कोटेशन प्राप्त करें' : 'Get Custom Quote'}
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            {isHindi
              ? 'अपनी यात्रा की जरूरतों के अनुसार व्यक्तिगत कोटेशन के लिए अभी संपर्क करें। हम आपको सर्वोत्तम दरें प्रदान करने की गारंटी देते हैं।'
              : 'Contact us now for a personalized quote based on your travel needs. We guarantee to provide you the best rates.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={getCallUrl()} className="btn-primary flex items-center gap-2">
              <Phone className="w-5 h-5" />
              {t('callUs')}
            </a>
            <a
              href={getDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              {t('getQuote')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
