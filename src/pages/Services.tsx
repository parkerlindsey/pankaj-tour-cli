import { Plane, MapPin, Building2, Heart, Clock, Timer, Train, ArrowRight, Check, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { SERVICES } from '../utils/constants';
import { openWhatsApp, getCallUrl, getDirectWhatsAppUrl } from '../utils/whatsapp';

const iconMap: Record<string, any> = {
  Plane,
  MapPin,
  Building2,
  Heart,
  Clock,
  Timer,
  Train,
  ArrowRight,
};

const serviceDetails = [
  {
    id: 'airport',
    icon: 'Plane',
    image: 'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=800',
    featuresEn: ['Meet & Greet Service', 'Flight Tracking', 'Waiting Time Included', 'Professional Drivers', 'All Terminals Covered', '24/7 Service'],
    featuresHi: ['मीट एंड ग्रीट सेवा', 'फ्लाइट ट्रैकिंग', 'प्रतीक्षा समय शामिल', 'पेशेवर ड्राइवर', 'सभी टर्मिनल कवर', '24/7 सेवा'],
  },
  {
    id: 'outstation',
    icon: 'MapPin',
    image: 'https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=800',
    featuresEn: ['All India Coverage', 'Per KM Pricing', 'Multiple Stops Allowed', 'Night Halt Included', 'Experienced Drivers', 'Well-Maintained Cars'],
    featuresHi: ['पूरे भारत में कवरेज', 'प्रति किमी मूल्य', 'कई स्टॉप की अनुमति', 'नाइट हॉल्ट शामिल', 'अनुभवी ड्राइवर', 'अच्छी तरह से रखरखाव वाली कारें'],
  },
  {
    id: 'corporate',
    icon: 'Building2',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    featuresEn: ['Monthly Packages', 'Dedicated Vehicles', 'Professional Chauffeurs', 'Flexible Billing', 'Multiple Cars Available', 'Priority Support'],
    featuresHi: ['मासिक पैकेज', 'समर्पित वाहन', 'पेशेवर चालक', 'लचीली बिलिंग', 'कई कारें उपलब्ध', 'प्राथमिकता सहायता'],
  },
  {
    id: 'wedding',
    icon: 'Heart',
    image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
    featuresEn: ['Decorated Vehicles', 'Multiple Car Options', 'Ribbon & Flowers', 'VIP Treatment', 'Flexible Hours', 'Photography Friendly'],
    featuresHi: ['सजाए गए वाहन', 'कई कार विकल्प', 'रिबन और फूल', 'वीआईपी ट्रीटमेंट', 'लचीले घंटे', 'फोटोग्राफी फ्रेंडली'],
  },
  {
    id: 'local',
    icon: 'Clock',
    image: 'https://images.pexels.com/photos/1236701/pexels-photo-1236701.jpeg?auto=compress&cs=tinysrgb&w=800',
    featuresEn: ['8hr/80km Package', '12hr/120km Package', 'Delhi NCR Coverage', 'Multiple Stops', 'AC Vehicles', 'Fuel Included'],
    featuresHi: ['8 घंटे/80 किमी पैकेज', '12 घंटे/120 किमी पैकेज', 'दिल्ली एनसीआर कवरेज', 'कई स्टॉप', 'एसी वाहन', 'ईंधन शामिल'],
  },
  {
    id: 'hourly',
    icon: 'Timer',
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
    featuresEn: ['Minimum 4 Hours', 'Flexible Usage', 'Multiple Stops', 'City Coverage', 'Professional Driver', 'Well-Maintained Cars'],
    featuresHi: ['न्यूनतम 4 घंटे', 'लचीला उपयोग', 'कई स्टॉप', 'शहर कवरेज', 'पेशेवर ड्राइवर', 'अच्छी तरह से रखरखाव वाली कारें'],
  },
  {
    id: 'railway',
    icon: 'Train',
    image: 'https://images.pexels.com/photos/2031758/pexels-photo-2031758.jpeg?auto=compress&cs=tinysrgb&w=800',
    featuresEn: ['All Delhi Stations', 'Train Tracking', 'Waiting Time Included', 'Luggage Assistance', 'Early Morning/Late Night', '24/7 Available'],
    featuresHi: ['सभी दिल्ली स्टेशन', 'ट्रेन ट्रैकिंग', 'प्रतीक्षा समय शामिल', 'सामान सहायता', 'सुबह जल्दी/देर रात', '24/7 उपलब्ध'],
  },
  {
    id: 'oneway',
    icon: 'ArrowRight',
    image: 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=800',
    featuresEn: ['One-Way Pricing', 'No Return Charges', 'All Destinations', 'Multiple Vehicles', 'Transparent Rates', 'Drop Anywhere'],
    featuresHi: ['वन-वे मूल्य', 'कोई वापसी शुल्क नहीं', 'सभी गंतव्य', 'कई वाहन', 'पारदर्शी दरें', 'कहीं भी छोड़ें'],
  },
];

const bookingSteps = [
  { stepEn: 'Contact Us', stepHi: 'हमसे संपर्क करें', descEn: 'Call or WhatsApp us with your travel requirements', descHi: 'अपनी यात्रा आवश्यकताओं के साथ हमें कॉल या व्हाट्सएप करें' },
  { stepEn: 'Get Quote', stepHi: 'कोटेशन प्राप्त करें', descEn: 'Receive transparent pricing with no hidden charges', descHi: 'कोई छिपे हुए शुल्क के बिना पारदर्शी मूल्य प्राप्त करें' },
  { stepEn: 'Confirm Booking', stepHi: 'बुकिंग की पुष्टि करें', descEn: 'Confirm your booking with pickup details', descHi: 'पिकअप विवरण के साथ अपनी बुकिंग की पुष्टि करें' },
  { stepEn: 'Enjoy Your Trip', stepHi: 'अपनी यात्रा का आनंद लें', descEn: 'Sit back and enjoy a comfortable journey', descHi: 'आराम से बैठें और आरामदायक यात्रा का आनंद लें' },
];

export default function Services() {
  const { t, isHindi } = useLanguage();

  const handleBookService = (serviceName: string) => {
    openWhatsApp({ service: serviceName });
  };

  return (
    <>
      <PageHero
        titleKey="navServices"
        subtitleKey="servicesSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <SectionHeader titleKey="servicesTitle" subtitleKey="servicesSubtitle" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {SERVICES.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="group p-6 bg-gray-50 rounded-2xl hover:bg-gold-500 transition-all duration-300 text-center"
                >
                  <div className="w-14 h-14 mx-auto mb-4 bg-gold-500/10 rounded-xl flex items-center justify-center group-hover:bg-black/10 transition-colors">
                    <Icon className="w-7 h-7 text-gold-500 group-hover:text-black transition-colors" />
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-black">
                    {t(service.key as any)}
                  </h3>
                </a>
              );
            })}
          </div>

          <div className="space-y-24">
            {serviceDetails.map((service, index) => {
              const Icon = iconMap[service.icon];
              const serviceData = SERVICES.find((s) => s.id === service.id);
              const isEven = index % 2 === 0;

              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className={isEven ? 'order-1' : 'order-1 lg:order-2'}>
                    <div className="relative rounded-2xl overflow-hidden">
                      <img
                        src={service.image}
                        alt={serviceData ? t(serviceData.key as any) : ''}
                        className="w-full h-[400px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-6 left-6">
                        <div className="w-14 h-14 bg-gold-500 rounded-full flex items-center justify-center">
                          <Icon className="w-7 h-7 text-black" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={isEven ? 'order-2' : 'order-2 lg:order-1'}>
                    <h2 className="heading-md text-gray-900 mb-4">
                      {serviceData ? t(serviceData.key as any) : ''}
                    </h2>
                    <p className="text-gray-600 mb-6">
                      {serviceData ? t(serviceData.descKey as any) : ''}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {(isHindi ? service.featuresHi : service.featuresEn).map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-gold-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={() => handleBookService(serviceData ? t(serviceData.key as any) : '')}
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

      <section className="section-padding bg-black text-white">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-white mb-3">
              {isHindi ? 'बुकिंग प्रक्रिया' : 'Booking Process'}
            </h2>
            <p className="text-gray-400">
              {isHindi ? 'सरल 4 चरणों में बुक करें' : 'Book in Simple 4 Steps'}
            </p>
            <div className="mt-4 h-1 w-20 bg-gold-500 rounded-full mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bookingSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 mx-auto mb-4 bg-gold-500 rounded-full flex items-center justify-center text-black text-2xl font-bold">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  {isHindi ? step.stepHi : step.stepEn}
                </h3>
                <p className="text-gray-400 text-sm">
                  {isHindi ? step.descHi : step.descEn}
                </p>
                {index < bookingSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-gold-500/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gold-500">
        <div className="container-custom mx-auto px-4 text-center">
          <h2 className="heading-md text-black mb-4">{t('ctaTitle')}</h2>
          <p className="text-black/70 mb-8 max-w-2xl mx-auto">{t('ctaSubtitle')}</p>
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
