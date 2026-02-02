import { Star, Quote, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { TESTIMONIALS } from '../utils/constants';
import { getCallUrl, getDirectWhatsAppUrl } from '../utils/whatsapp';

const additionalTestimonials = [
  {
    id: 7,
    name: 'Ashu Sonkar',
    nameHindi: 'आशु सोनकर',
    location: 'Delhi',
    locationHindi: 'दिल्ली',
    rating: 5,
    text: 'He is a very good driver with excellent car handling skills. The journey was smooth and comfortable throughout. The vehicle was well-maintained and clean. I felt safe during the entire trip and would highly recommend his services to anyone.',
    textHindi: 'वे बहुत अच्छे ड्राइवर हैं और कार चलाने में उत्कृष्ट कौशल रखते हैं। पूरी यात्रा सुचारू और आरामदायक थी। वाहन अच्छी तरह से रखा गया और साफ था। पूरी यात्रा के दौरान मुझे सुरक्षित महसूस हुआ।',
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Local Travel',
    serviceHindi: 'स्थानीय यात्रा',
  },
  {
    id: 8,
    name: 'Sonu Nikk',
    nameHindi: 'सोनू निक्क',
    location: 'Delhi',
    locationHindi: 'दिल्ली',
    rating: 5,
    text: 'Very good service by Pankaj ji. Excellent work and dedication to customer satisfaction. The cab was clean, AC was working perfectly, and the driver was polite throughout the journey. Booking was easy and the response time was quick. Well done!',
    textHindi: 'पंकज जी द्वारा बहुत अच्छी सेवा। उत्कृष्ट काम और ग्राहक संतुष्टि के प्रति समर्पण। कैब साफ थी, एसी अच्छे से काम कर रहा था, और ड्राइवर पूरी यात्रा में विनम्र था। बुकिंग आसान थी और प्रतिक्रिया समय तेज था।',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Local Package',
    serviceHindi: 'लोकल पैकेज',
  },
  {
    id: 9,
    name: 'Garima',
    nameHindi: 'गरिमा',
    location: 'Noida',
    locationHindi: 'नोएडा',
    rating: 5,
    text: 'He is a very good driver who ensures passenger comfort and safety at all times. The car was neat and tidy, and he maintained good communication throughout the trip. Very professional approach and courteous behavior. Would definitely book again.',
    textHindi: 'वे बहुत अच्छे ड्राइवर हैं जो हर समय यात्री आराम और सुरक्षा सुनिश्चित करते हैं। कार साफ-सुथरी थी और उन्होंने पूरी यात्रा में अच्छा संवाद बनाए रखा। बहुत पेशेवर दृष्टिकोण और विनम्र व्यवहार।',
    image: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Airport Transfer',
    serviceHindi: 'एयरपोर्ट ट्रांसफर',
  },
  {
    id: 10,
    name: 'Harshit Srivastav',
    nameHindi: 'हर्षित श्रीवास्तव',
    location: 'Delhi',
    locationHindi: 'दिल्ली',
    rating: 5,
    text: 'Very good driver and well-maintained car. The entire experience was hassle-free from booking to the final destination. The driver was knowledgeable about routes and avoided traffic effectively. Reasonable pricing and no hidden charges. Highly satisfied!',
    textHindi: 'बहुत अच्छे ड्राइवर और अच्छी तरह से रखी गई कार। बुकिंग से लेकर अंतिम गंतव्य तक पूरा अनुभव परेशानी मुक्त था। ड्राइवर मार्गों के बारे में जानकार था और ट्रैफिक से प्रभावी ढंग से बचता था। उचित मूल्य और कोई छिपे हुए शुल्क नहीं।',
    image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Outstation Trip',
    serviceHindi: 'आउटस्टेशन यात्रा',
  },
  {
    id: 11,
    name: 'Baldev Kumar',
    nameHindi: 'बलदेव कुमार',
    location: 'Gurgaon',
    locationHindi: 'गुरुग्राम',
    rating: 5,
    text: 'Very good driver with years of experience. He handled the car smoothly even on difficult roads during our hill station trip. The vehicle was spacious and comfortable for the whole family. Excellent service that exceeded our expectations.',
    textHindi: 'वर्षों के अनुभव के साथ बहुत अच्छे ड्राइवर। हमारी हिल स्टेशन यात्रा के दौरान कठिन सड़कों पर भी उन्होंने कार को सुचारू रूप से चलाया। वाहन पूरे परिवार के लिए विशाल और आरामदायक था। उम्मीदों से परे उत्कृष्ट सेवा।',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Family Trip',
    serviceHindi: 'पारिवारिक यात्रा',
  },
  {
    id: 12,
    name: 'Bipin Singh',
    nameHindi: 'बिपिन सिंह',
    location: 'Delhi',
    locationHindi: 'दिल्ली',
    rating: 5,
    text: 'Very nice service overall. The booking process through WhatsApp was convenient and quick. Driver arrived on time and the car was in excellent condition. Professional service with affordable rates. Will recommend to friends and family without hesitation.',
    textHindi: 'कुल मिलाकर बहुत अच्छी सेवा। व्हाट्सएप के माध्यम से बुकिंग प्रक्रिया सुविधाजनक और त्वरित थी। ड्राइवर समय पर पहुंचा और कार उत्कृष्ट स्थिति में थी। किफायती दरों पर पेशेवर सेवा। बिना किसी हिचकिचाहट के दोस्तों और परिवार को सुझाऊंगा।',
    image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Local Package',
    serviceHindi: 'लोकल पैकेज',
  },
];

const allTestimonials = [...TESTIMONIALS, ...additionalTestimonials];

export default function Testimonials() {
  const { t, isHindi } = useLanguage();

  return (
    <>
      <PageHero
        titleKey="navTestimonials"
        subtitleKey="testimonialsSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-8 h-8 fill-gold-500 text-gold-500" />
              ))}
            </div>
            <h2 className="heading-lg text-gray-900 mb-2">5.0 {isHindi ? 'स्टार रेटिंग' : 'Star Rating'}</h2>
            <p className="text-gray-600">
              {isHindi ? 'हमारे ग्राहकों द्वारा रेट किया गया' : 'Rated by our customers'}
            </p>
          </div>

          <div className="mb-16">
            <div className="bg-gold-500 rounded-2xl p-8 md:p-12 text-black relative overflow-hidden">
              <Quote className="absolute top-6 right-6 w-24 h-24 text-black/10" />
              <div className="relative z-10 max-w-3xl">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={allTestimonials[0].image}
                    alt={allTestimonials[0].name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-black/20"
                  />
                  <div>
                    <p className="text-xl font-semibold">
                      {isHindi ? allTestimonials[0].nameHindi : allTestimonials[0].name}
                    </p>
                    <p className="text-black/70">
                      {isHindi ? allTestimonials[0].locationHindi : allTestimonials[0].location}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      {Array.from({ length: allTestimonials[0].rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-black text-black" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xl leading-relaxed">
                  "{isHindi ? allTestimonials[0].textHindi : allTestimonials[0].text}"
                </p>
              </div>
            </div>
          </div>

          <SectionHeader titleKey="testimonialsTitle" subtitleKey="testimonialsSubtitle" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allTestimonials.slice(1).map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <Quote className="w-8 h-8 text-gold-500/30 mb-4" />
                <p className="text-gray-600 mb-6 leading-relaxed">
                  "{isHindi ? testimonial.textHindi : testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-gold-500"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {isHindi ? testimonial.nameHindi : testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {isHindi ? testimonial.locationHindi : testimonial.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <span className="text-xs text-gold-600 font-medium px-2 py-1 bg-gold-500/10 rounded-full">
                    {isHindi ? testimonial.serviceHindi : testimonial.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="container-custom mx-auto px-4 text-center">
          <h2 className="heading-md text-white mb-4">
            {isHindi ? 'हमारी सेवाओं का अनुभव करें' : 'Experience Our Services'}
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            {isHindi
              ? 'हजारों खुश ग्राहकों में शामिल हों और बेहतरीन यात्रा सेवा का अनुभव करें।'
              : 'Join thousands of happy customers and experience the best travel service.'}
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
              {t('bookNow')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
