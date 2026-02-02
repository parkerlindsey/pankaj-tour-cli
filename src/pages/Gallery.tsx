import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';

const galleryCategories = [
  { id: 'all', en: 'All', hi: 'सभी' },
  { id: 'fleet', en: 'Our Fleet', hi: 'हमारा फ्लीट' },
  { id: 'trips', en: 'Trip Highlights', hi: 'यात्रा हाइलाइट्स' },
  { id: 'customers', en: 'Happy Customers', hi: 'खुश ग्राहक' },
  { id: 'events', en: 'Events', hi: 'इवेंट्स' },
];

const galleryImages = [
  { id: 1, category: 'fleet', src: '/images/fleet/dzire.webp', titleEn: 'Maruti Dzire', titleHi: 'मारुति डिजायर' },
  { id: 2, category: 'fleet', src: '/images/fleet/ertiga.jpg', titleEn: 'Maruti Ertiga', titleHi: 'मारुति अर्टिगा' },
  { id: 3, category: 'fleet', src: '/images/fleet/innvoa-crysta.jpg', titleEn: 'Toyota Innova Crysta', titleHi: 'टोयोटा इनोवा क्रिस्टा' },
  { id: 4, category: 'fleet', src: '/images/fleet/tempo-traveller.jpg', titleEn: 'Tempo Traveller', titleHi: 'टेम्पो ट्रैवलर' },
  { id: 5, category: 'trips', src: '/images/popular-routes/agra.jpeg', titleEn: 'Taj Mahal, Agra', titleHi: 'ताज महल, आगरा' },
  { id: 6, category: 'trips', src: '/images/popular-routes/jaipur.jpg', titleEn: 'Hawa Mahal, Jaipur', titleHi: 'हवा महल, जयपुर' },
  { id: 7, category: 'trips', src: '/images/popular-routes/manali1.webp', titleEn: 'Manali Mountains', titleHi: 'मनाली पहाड़' },
  { id: 8, category: 'trips', src: '/images/popular-routes/rishikesh.webp', titleEn: 'Rishikesh Ganga', titleHi: 'ऋषिकेश गंगा' },
  { id: 9, category: 'trips', src: '/images/popular-routes/amritsar.webp', titleEn: 'Golden Temple, Amritsar', titleHi: 'स्वर्ण मंदिर, अमृतसर' },
  { id: 10, category: 'trips', src: '/images/popular-routes/haridwar.webp', titleEn: 'Haridwar Ghat', titleHi: 'हरिद्वार घाट' },
  { id: 11, category: 'trips', src: '/images/popular-routes/chandigarh.jpg', titleEn: 'Chandigarh', titleHi: 'चंडीगढ़' },
  { id: 12, category: 'trips', src: '/images/popular-routes/mathura.webp', titleEn: 'Mathura Temple', titleHi: 'मथुरा मंदिर' },
  { id: 13, category: 'customers', src: '/images/reviewers-male/irm4.jpg', titleEn: 'Happy Customer', titleHi: 'खुश ग्राहक' },
  { id: 14, category: 'customers', src: '/images/reviewers-female/irf1.jpg', titleEn: 'Satisfied Client', titleHi: 'संतुष्ट ग्राहक' },
  { id: 15, category: 'customers', src: '/images/reviewers-male/irm9.jpg', titleEn: 'Corporate Client', titleHi: 'कॉर्पोरेट क्लाइंट' },
  { id: 16, category: 'customers', src: '/images/reviewers-female/irf2.jpg', titleEn: 'Family Trip', titleHi: 'परिवार यात्रा' },
  { id: 17, category: 'events', src: '/images/services/wedding-and-evernt.jpg', titleEn: 'Wedding Car', titleHi: 'शादी की कार' },
  { id: 18, category: 'events', src: '/images/services/corporate-travel.webp', titleEn: 'Corporate Event', titleHi: 'कॉर्पोरेट इवेंट' },
  { id: 19, category: 'events', src: '/images/services/airport-transfer.jpg', titleEn: 'Airport Transfer', titleHi: 'एयरपोर्ट ट्रांसफर' },
  { id: 20, category: 'events', src: '/images/services/delhi-sightseeing.jpg', titleEn: 'Delhi Sightseeing', titleHi: 'दिल्ली दर्शन' },
];

export default function Gallery() {
  const { t, isHindi } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  };

  const goToPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  const goToNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };

  return (
    <>
      <PageHero
        titleKey="navGallery"
        subtitleKey="gallerySubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-gold-500 text-black'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {isHindi ? category.hi : category.en}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                onClick={() => openLightbox(index)}
                className="relative group cursor-pointer rounded-2xl overflow-hidden aspect-square"
              >
                <img
                  src={image.src}
                  alt={isHindi ? image.titleHi : image.titleEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-semibold text-center px-4">
                    {isHindi ? image.titleHi : image.titleEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-gold-500 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            onClick={goToPrev}
            className="absolute left-4 text-white hover:text-gold-500 transition-colors"
          >
            <ChevronLeft className="w-12 h-12" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 text-white hover:text-gold-500 transition-colors"
          >
            <ChevronRight className="w-12 h-12" />
          </button>
          <div className="max-w-5xl max-h-[80vh] mx-4">
            <img
              src={filteredImages[lightboxIndex].src}
              alt={isHindi ? filteredImages[lightboxIndex].titleHi : filteredImages[lightboxIndex].titleEn}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-center text-white mt-4 text-lg">
              {isHindi ? filteredImages[lightboxIndex].titleHi : filteredImages[lightboxIndex].titleEn}
            </p>
          </div>
        </div>
      )}

      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto text-center">
          <h2 className="heading-lg text-gray-900 mb-4">
            {isHindi ? 'वीडियो गैलरी' : 'Video Gallery'}
          </h2>
          <p className="text-gray-600 mb-8">
            {isHindi ? 'हमारी सेवाओं का अनुभव देखें' : 'Watch our services in action'}
          </p>
          <div className="aspect-video max-w-4xl mx-auto bg-black rounded-2xl flex items-center justify-center">
            <div className="text-center text-gray-400">
              <div className="w-20 h-20 mx-auto mb-4 bg-gold-500/20 rounded-full flex items-center justify-center">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-gold-500 border-b-8 border-b-transparent ml-1" />
              </div>
              <p>{isHindi ? 'वीडियो जल्द आ रहा है' : 'Video Coming Soon'}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
