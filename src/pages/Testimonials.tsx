import { Star, Quote, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import SectionHeader from '../components/ui/SectionHeader';
import { TESTIMONIALS } from '../utils/constants';
import { getCallUrl, getDirectWhatsAppUrl } from '../utils/whatsapp';

const additionalTestimonials = [
  {
    id: 7,
    name: 'Rahul Mehta',
    nameHindi: 'राहुल मेहता',
    location: 'Delhi',
    locationHindi: 'दिल्ली',
    rating: 5,
    text: 'Used their service for an important client pickup. The driver was extremely professional and the car was spotless. Made a great impression!',
    textHindi: 'एक महत्वपूर्ण क्लाइंट पिकअप के लिए उनकी सेवा का उपयोग किया। ड्राइवर बेहद पेशेवर था और कार बिल्कुल साफ थी। बहुत अच्छा प्रभाव पड़ा!',
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Corporate Travel',
    serviceHindi: 'कॉर्पोरेट यात्रा',
  },
  {
    id: 8,
    name: 'Meera Kapoor',
    nameHindi: 'मीरा कपूर',
    location: 'Gurgaon',
    locationHindi: 'गुरुग्राम',
    rating: 5,
    text: 'Booked for early morning airport drop. Despite the 4 AM pickup, the driver was punctual and helped with all luggage. Thank you!',
    textHindi: 'सुबह जल्दी एयरपोर्ट ड्रॉप के लिए बुक किया। सुबह 4 बजे की पिकअप के बावजूद, ड्राइवर समय पर था और सभी सामान में मदद की। धन्यवाद!',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Airport Transfer',
    serviceHindi: 'एयरपोर्ट ट्रांसफर',
  },
  {
    id: 9,
    name: 'Deepak Sharma',
    nameHindi: 'दीपक शर्मा',
    location: 'Noida',
    locationHindi: 'नोएडा',
    rating: 5,
    text: 'Family trip to Jim Corbett was amazing. The Ertiga was comfortable for all 6 of us. Driver knew all scenic routes!',
    textHindi: 'जिम कॉर्बेट की पारिवारिक यात्रा अद्भुत थी। अर्टिगा हम सभी 6 के लिए आरामदायक थी। ड्राइवर सभी सुंदर मार्गों को जानता था!',
    image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Family Trip',
    serviceHindi: 'पारिवारिक यात्रा',
  },
  {
    id: 10,
    name: 'Anjali Singh',
    nameHindi: 'अंजलि सिंह',
    location: 'Delhi',
    locationHindi: 'दिल्ली',
    rating: 5,
    text: 'Regular customer for over 2 years. Consistent quality, same professional service every time. My go-to for all travel needs.',
    textHindi: '2 साल से अधिक समय से नियमित ग्राहक। हर बार एक जैसी गुणवत्ता, एक जैसी पेशेवर सेवा। मेरी सभी यात्रा जरूरतों के लिए पहली पसंद।',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
    service: 'Regular Customer',
    serviceHindi: 'नियमित ग्राहक',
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
