import { Award, Users, Car, MapPin, Target, Eye, Heart, Shield, Clock, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { COMPANY_INFO, STATS } from '../utils/constants';

const timeline = [
  { year: '2019', titleEn: 'Company Founded', titleHi: 'कंपनी की स्थापना', descEn: 'Started with 2 cars and a vision to provide premium travel services', descHi: 'प्रीमियम यात्रा सेवाएं प्रदान करने के दृष्टिकोण के साथ 2 कारों से शुरुआत की' },
  { year: '2020', titleEn: 'Fleet Expansion', titleHi: 'बेड़े का विस्तार', descEn: 'Added Innova Crysta and expanded to 10 vehicles', descHi: 'इनोवा क्रिस्टा जोड़ा और 10 वाहनों तक विस्तार किया' },
  { year: '2021', titleEn: 'Corporate Services', titleHi: 'कॉर्पोरेट सेवाएं', descEn: 'Launched dedicated corporate car rental services', descHi: 'समर्पित कॉर्पोरेट कार रेंटल सेवाएं शुरू कीं' },
  { year: '2022', titleEn: 'Pan-India Coverage', titleHi: 'पूरे भारत में कवरेज', descEn: 'Extended outstation services to all major destinations', descHi: 'सभी प्रमुख गंतव्यों तक आउटस्टेशन सेवाओं का विस्तार किया' },
  { year: '2023', titleEn: 'Premium Fleet', titleHi: 'प्रीमियम बेड़ा', descEn: 'Introduced tempo travellers for group tours', descHi: 'समूह यात्राओं के लिए टेम्पो ट्रैवलर पेश किए' },
  { year: '2024', titleEn: '5000+ Happy Customers', titleHi: '5000+ खुश ग्राहक', descEn: 'Milestone of serving thousands of satisfied customers', descHi: 'हजारों संतुष्ट ग्राहकों की सेवा का मील का पत्थर' },
];

const values = [
  { icon: Shield, titleEn: 'Safety First', titleHi: 'सुरक्षा सर्वोपरि', descEn: 'Your safety is our top priority. All vehicles are regularly maintained and sanitized.', descHi: 'आपकी सुरक्षा हमारी सर्वोच्च प्राथमिकता है। सभी वाहनों का नियमित रखरखाव और स्वच्छता की जाती है।' },
  { icon: Heart, titleEn: 'Customer Care', titleHi: 'ग्राहक सेवा', descEn: 'We treat every customer like family. Your comfort and satisfaction matter to us.', descHi: 'हम हर ग्राहक को परिवार की तरह मानते हैं। आपका आराम और संतुष्टि हमारे लिए मायने रखती है।' },
  { icon: Clock, titleEn: 'Punctuality', titleHi: 'समय की पाबंदी', descEn: 'Time is valuable. We ensure our drivers arrive before the scheduled pickup time.', descHi: 'समय कीमती है। हम सुनिश्चित करते हैं कि हमारे ड्राइवर निर्धारित पिकअप समय से पहले पहुंचें।' },
  { icon: Star, titleEn: 'Quality Service', titleHi: 'गुणवत्ता सेवा', descEn: 'From vehicle cleanliness to driver behavior, we maintain the highest standards.', descHi: 'वाहन की स्वच्छता से लेकर ड्राइवर के व्यवहार तक, हम उच्चतम मानकों को बनाए रखते हैं।' },
];

export default function About() {
  const { t, isHindi } = useLanguage();

  return (
    <>
      <PageHero
        titleKey="navAbout"
        subtitleKey="aboutSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-gold-500 font-medium text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="heading-lg text-gray-900 mt-2 mb-6">{t('aboutTitle')}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{t('aboutDesc')}</p>
              <p className="text-gray-600 leading-relaxed mb-8">
                {isHindi
                  ? 'हमारा लक्ष्य हर यात्री को एक यादगार और आरामदायक यात्रा अनुभव प्रदान करना है। चाहे आप एयरपोर्ट जा रहे हों, किसी शादी में शामिल हो रहे हों, या परिवार के साथ बाहर घूमने जा रहे हों - हम आपकी सेवा में हमेशा तैयार हैं।'
                  : 'Our goal is to provide every traveler with a memorable and comfortable travel experience. Whether you are heading to the airport, attending a wedding, or going on a family outing - we are always ready to serve you.'}
              </p>

              <div className="flex items-center gap-6 p-6 bg-gray-50 rounded-2xl">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200"
                  alt={COMPANY_INFO.owner}
                  className="w-24 h-24 rounded-full object-cover border-4 border-gold-500"
                />
                <div>
                  <p className="text-xl font-semibold text-gray-900">
                    {isHindi ? COMPANY_INFO.ownerHindi : COMPANY_INFO.owner}
                  </p>
                  <p className="text-gold-500 font-medium">{t('ownerTitle')}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {isHindi
                      ? '"हर ग्राहक हमारे परिवार का हिस्सा है"'
                      : '"Every customer is part of our family"'}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Professional driver"
                  className="w-full h-48 object-cover rounded-2xl"
                />
                <img
                  src="https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Premium vehicle"
                  className="w-full h-64 object-cover rounded-2xl"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.pexels.com/photos/1035108/pexels-photo-1035108.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Family trip"
                  className="w-full h-64 object-cover rounded-2xl"
                />
                <img
                  src="https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Sedan car"
                  className="w-full h-48 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gold-500">
        <div className="container-custom mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-black mb-2">
                  {stat.value.toLocaleString()}{stat.suffix}
                </p>
                <p className="text-black/70 font-medium">{t(stat.key as any)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-gold-500 to-gold-600 rounded-2xl p-8 text-black">
              <div className="w-16 h-16 bg-black/10 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('ourMission')}</h3>
              <p className="text-black/80 leading-relaxed">{t('missionText')}</p>
            </div>
            <div className="bg-black rounded-2xl p-8 text-white">
              <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-gold-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('ourVision')}</h3>
              <p className="text-gray-300 leading-relaxed">{t('visionText')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <SectionHeader
            titleKey="whyChooseUs"
            subtitleKey="whyChooseUsSubtitle"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-2xl hover:bg-gold-500 group transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gold-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-black/10 transition-colors">
                  <value.icon className="w-7 h-7 text-gold-500 group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-black">
                  {isHindi ? value.titleHi : value.titleEn}
                </h3>
                <p className="text-gray-600 text-sm group-hover:text-black/70">
                  {isHindi ? value.descHi : value.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-black text-white">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-white mb-3">
              {isHindi ? 'हमारी यात्रा' : 'Our Journey'}
            </h2>
            <p className="text-gray-400">
              {isHindi ? '2019 से लेकर आज तक' : 'From 2019 to Present'}
            </p>
            <div className="mt-4 h-1 w-20 bg-gold-500 rounded-full mx-auto" />
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gold-500/30 hidden md:block" />
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-center gap-6 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                      <span className="text-gold-500 font-bold text-xl">{item.year}</span>
                      <h3 className="text-lg font-semibold mt-2">
                        {isHindi ? item.titleHi : item.titleEn}
                      </h3>
                      <p className="text-gray-400 text-sm mt-2">
                        {isHindi ? item.descHi : item.descEn}
                      </p>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-gold-500 rounded-full relative z-10 flex-shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <SectionHeader
            titleKey="contactTitle"
            subtitleKey="contactSubtitle"
          />
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-2xl mx-auto text-center">
            <img
              src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Office"
              className="w-full h-48 object-cover rounded-xl mb-6"
            />
            <h3 className="text-xl font-semibold mb-2">
              {isHindi ? 'हमारा कार्यालय' : 'Our Office'}
            </h3>
            <p className="text-gray-600">
              {isHindi ? COMPANY_INFO.addressHindi : COMPANY_INFO.address}
            </p>
            <div className="flex items-center justify-center gap-6 mt-6 text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-gold-500" />
                <span>{isHindi ? 'पेशेवर टीम' : 'Professional Team'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="w-5 h-5 text-gold-500" />
                <span>{isHindi ? 'आधुनिक बेड़ा' : 'Modern Fleet'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
