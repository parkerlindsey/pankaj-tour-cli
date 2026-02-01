import { Clock, MapPin, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getCallUrl, getDirectWhatsAppUrl } from '../../utils/whatsapp';

export default function LocalPackages() {
  const { t } = useLanguage();

  const packages = [
    {
      titleKey: 'localPackage8hr',
      hours: 8,
      km: 80,
      features: ['AC Vehicle', 'Fuel Included', 'Professional Driver', 'Delhi NCR Coverage'],
      featuresHindi: ['एसी वाहन', 'ईंधन शामिल', 'पेशेवर ड्राइवर', 'दिल्ली एनसीआर कवरेज'],
    },
    {
      titleKey: 'localPackage12hr',
      hours: 12,
      km: 120,
      features: ['AC Vehicle', 'Fuel Included', 'Professional Driver', 'Extended Coverage'],
      featuresHindi: ['एसी वाहन', 'ईंधन शामिल', 'पेशेवर ड्राइवर', 'विस्तारित कवरेज'],
      popular: true,
    },
  ];

  return (
    <section className="section-padding bg-black text-white">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-lg text-white mb-3">{t('localPackages')}</h2>
          <p className="text-gray-400 text-lg">{t('localPackagesDesc')}</p>
          <div className="mt-4 h-1 w-20 bg-gold-500 rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all hover:-translate-y-1 ${
                pkg.popular
                  ? 'bg-gold-500 text-black'
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black px-4 py-1 rounded-full text-gold-500 text-xs font-semibold">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-6">{t(pkg.titleKey as any)}</h3>
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Clock className={`w-5 h-5 ${pkg.popular ? 'text-black/70' : 'text-gold-500'}`} />
                  <span className="text-lg font-medium">{pkg.hours} {t('hours')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className={`w-5 h-5 ${pkg.popular ? 'text-black/70' : 'text-gold-500'}`} />
                  <span className="text-lg font-medium">{pkg.km} {t('km')}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${pkg.popular ? 'bg-black' : 'bg-gold-500'}`} />
                    <span className={pkg.popular ? 'text-black/80' : 'text-gray-400'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <p className={`text-lg font-semibold mb-4 ${pkg.popular ? 'text-black' : 'text-gold-500'}`}>
                {t('priceOnRequest')}
              </p>
              <div className="flex gap-3">
                <a
                  href={getCallUrl()}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-colors ${
                    pkg.popular
                      ? 'bg-black text-gold-500 hover:bg-black/80'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Phone className="w-4 h-4" />
                  {t('callUs')}
                </a>
                <a
                  href={getDirectWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-colors ${
                    pkg.popular
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  {t('whatsappUs')}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          * {t('tollsParking')} | {t('driverAllowance')}
        </p>
      </div>
    </section>
  );
}
