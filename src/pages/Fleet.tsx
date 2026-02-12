import { Users, Briefcase, Snowflake, Check, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { VEHICLES } from '../utils/constants';
import { openWhatsApp, getCallUrl, getDirectWhatsAppUrl } from '../utils/whatsapp';
import { useSEO, SEO_DATA, generateBreadcrumbSchema } from '../utils/seo';

const vehicleSpecs = {
  dzire: {
    specsEn: ['1197cc Engine', 'Automatic/Manual', 'Air Conditioning', 'Music System', 'Comfortable Seats', 'Large Boot Space'],
    specsHi: ['1197cc इंजन', 'ऑटोमैटिक/मैनुअल', 'एयर कंडीशनिंग', 'म्यूजिक सिस्टम', 'आरामदायक सीटें', 'बड़ी डिक्की'],
    bestForEn: 'Airport transfers, local travel, business trips, and small family outings.',
    bestForHi: 'एयरपोर्ट ट्रांसफर, स्थानीय यात्रा, व्यापारिक यात्राएं और छोटी पारिवारिक सैर।',
  },
  ertiga: {
    specsEn: ['1462cc Engine', 'Spacious Interior', 'Dual AC Vents', 'Captain Seats', 'Music System', 'Ample Luggage Space'],
    specsHi: ['1462cc इंजन', 'विशाल इंटीरियर', 'ड्यूल एसी वेंट', 'कैप्टन सीटें', 'म्यूजिक सिस्टम', 'पर्याप्त सामान स्थान'],
    bestForEn: 'Family trips, outstation travel, pilgrimage tours, and group outings.',
    bestForHi: 'पारिवारिक यात्राएं, आउटस्टेशन यात्रा, तीर्थ यात्रा और समूह सैर।',
  },
  innova: {
    specsEn: ['2393cc Diesel Engine', 'Premium Interiors', 'Rear AC', 'Captain Seats', 'Premium Audio', 'Executive Comfort'],
    specsHi: ['2393cc डीजल इंजन', 'प्रीमियम इंटीरियर', 'रियर एसी', 'कैप्टन सीटें', 'प्रीमियम ऑडियो', 'एग्जीक्यूटिव कम्फर्ट'],
    bestForEn: 'Corporate travel, VIP services, long-distance journeys, and premium family trips.',
    bestForHi: 'कॉर्पोरेट यात्रा, वीआईपी सेवाएं, लंबी दूरी की यात्राएं और प्रीमियम पारिवारिक यात्राएं।',
  },
  tempo: {
    specsEn: ['2956cc Engine', 'Push-Back Seats', 'Individual AC Vents', 'Music System', 'Ample Legroom', 'Large Luggage Space'],
    specsHi: ['2956cc इंजन', 'पुश-बैक सीटें', 'व्यक्तिगत एसी वेंट', 'म्यूजिक सिस्टम', 'पर्याप्त लेगरूम', 'बड़ा सामान स्थान'],
    bestForEn: 'Group tours, pilgrimage trips, family outings, and corporate team outings.',
    bestForHi: 'समूह यात्रा, तीर्थ यात्रा, पारिवारिक सैर और कॉर्पोरेट टीम आउटिंग।',
  },
};

export default function Fleet() {
  const { t, isHindi } = useLanguage();

  useSEO({
    ...SEO_DATA.fleet,
    canonicalPath: '/fleet',
    structuredData: generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Fleet', path: '/fleet' },
    ]),
  });

  const handleBookVehicle = (vehicleName: string) => {
    openWhatsApp({ vehicle: vehicleName });
  };

  return (
    <>
      <PageHero
        titleKey="navFleet"
        subtitleKey="fleetSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <SectionHeader titleKey="fleetTitle" subtitleKey="fleetSubtitle" />

          <div className="space-y-16">
            {VEHICLES.map((vehicle, index) => {
              const specs = vehicleSpecs[vehicle.id as keyof typeof vehicleSpecs];
              const isEven = index % 2 === 0;

              return (
                <div
                  key={vehicle.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    isEven ? '' : ''
                  }`}
                >
                  <div className={isEven ? 'order-1' : 'order-1 lg:order-2'}>
                    <div className="relative rounded-2xl overflow-hidden group">
                      <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-gold-500 px-4 py-2 rounded-full text-black font-semibold">
                        {vehicle.type}
                      </div>
                    </div>
                  </div>

                  <div className={isEven ? 'order-2' : 'order-2 lg:order-1'}>
                    <h2 className="heading-md text-gray-900 mb-2">
                      {isHindi ? vehicle.nameHindi : vehicle.name}
                    </h2>
                    <p className="text-gray-600 mb-6">
                      {isHindi ? vehicle.nameHindi : vehicle.name} - {t(vehicle.id as any + 'Desc')}
                    </p>

                    <div className="flex items-center gap-6 mb-6 p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-gold-500" />
                        <div>
                          <p className="text-xs text-gray-500">{t('seatingCapacity')}</p>
                          <p className="font-semibold">{vehicle.seats} {t('passengers')}</p>
                        </div>
                      </div>
                      <div className="w-px h-10 bg-gray-300" />
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-gold-500" />
                        <div>
                          <p className="text-xs text-gray-500">{t('luggageSpace')}</p>
                          <p className="font-semibold">{vehicle.bags} {t('bags')}</p>
                        </div>
                      </div>
                      <div className="w-px h-10 bg-gray-300" />
                      <div className="flex items-center gap-2">
                        <Snowflake className="w-5 h-5 text-gold-500" />
                        <div>
                          <p className="text-xs text-gray-500">{t('acAvailable')}</p>
                          <p className="font-semibold">Yes</p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">
                        {isHindi ? 'विशेषताएं' : 'Features'}
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {(isHindi ? specs.specsHi : specs.specsEn).map((spec, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-gold-500 flex-shrink-0" />
                            <span className="text-sm text-gray-600">{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-2">{t('idealFor')}</h4>
                      <p className="text-gray-600 text-sm">
                        {isHindi ? specs.bestForHi : specs.bestForEn}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {(isHindi ? vehicle.idealForHindi : vehicle.idealFor).map((use, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 bg-gold-500/10 rounded-full text-sm text-gold-600"
                        >
                          {use}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={() => handleBookVehicle(vehicle.name)}
                        className="btn-primary flex items-center gap-2"
                      >
                        <MessageCircle className="w-5 h-5" />
                        {t('bookNow')}
                      </button>
                      <a href={getCallUrl()} className="btn-secondary flex items-center gap-2">
                        <Phone className="w-5 h-5" />
                        {t('callUs')}
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-gray-900 mb-3">
              {isHindi ? 'वाहन तुलना' : 'Vehicle Comparison'}
            </h2>
            <div className="mt-4 h-1 w-20 bg-gold-500 rounded-full mx-auto" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
              <thead className="bg-black text-white">
                <tr>
                  <th className="px-6 py-4 text-left">
                    {isHindi ? 'वाहन' : 'Vehicle'}
                  </th>
                  <th className="px-6 py-4 text-center">
                    {isHindi ? 'प्रकार' : 'Type'}
                  </th>
                  <th className="px-6 py-4 text-center">{t('seatingCapacity')}</th>
                  <th className="px-6 py-4 text-center">{t('luggageSpace')}</th>
                  <th className="px-6 py-4 text-center">{t('idealFor')}</th>
                  <th className="px-6 py-4 text-center">
                    {isHindi ? 'बुक करें' : 'Book'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {VEHICLES.map((vehicle) => (
                  <tr key={vehicle.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="w-16 h-12 object-cover rounded"
                        />
                        <span className="font-semibold">
                          {isHindi ? vehicle.nameHindi : vehicle.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="px-3 py-1 bg-gold-500/10 rounded-full text-sm text-gold-600">
                        {vehicle.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">{vehicle.seats}</td>
                    <td className="px-6 py-4 text-center">{vehicle.bags}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                      {(isHindi ? vehicle.idealForHindi : vehicle.idealFor).slice(0, 2).join(', ')}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleBookVehicle(vehicle.name)}
                        className="px-4 py-2 bg-gold-500 text-black rounded-lg text-sm font-medium hover:bg-gold-400 transition-colors"
                      >
                        {t('bookNow')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="container-custom mx-auto px-4 text-center">
          <h2 className="heading-md text-white mb-4">{t('ctaTitle')}</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">{t('ctaSubtitle')}</p>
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
              {t('whatsappUs')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
