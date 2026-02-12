import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import { useSEO, SEO_DATA, generateBreadcrumbSchema } from '../utils/seo';

const galleryVideos = [
  { id: 1, src: '/images/video/pankaj-hgihway.mp4', titleEn: 'Highway Journey', titleHi: 'हाईवे यात्रा' },
  { id: 2, src: '/images/video/vid2.mp4', titleEn: 'Travel Experience', titleHi: 'यात्रा अनुभव' },
  { id: 3, src: '/images/video/vid3.mp4', titleEn: 'Our Services', titleHi: 'हमारी सेवाएं' },
  { id: 4, src: '/images/video/vid4.mp4', titleEn: 'Customer Journey', titleHi: 'ग्राहक यात्रा' },
];

const galleryCategories = [
  { id: 'all', en: 'All', hi: 'सभी' },
  { id: 'fleet', en: 'Our Fleet', hi: 'हमारा फ्लीट' },
  { id: 'trips', en: 'Trip Highlights', hi: 'यात्रा हाइलाइट्स' },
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
  { id: 13, category: 'events', src: '/images/services/wedding-and-evernt.jpg', titleEn: 'Wedding Car', titleHi: 'शादी की कार' },
  { id: 14, category: 'events', src: '/images/services/corporate-travel.webp', titleEn: 'Corporate Event', titleHi: 'कॉर्पोरेट इवेंट' },
  { id: 15, category: 'events', src: '/images/services/airport-transfer.jpg', titleEn: 'Airport Transfer', titleHi: 'एयरपोर्ट ट्रांसफर' },
  { id: 16, category: 'events', src: '/images/services/delhi-sightseeing.jpg', titleEn: 'Delhi Sightseeing', titleHi: 'दिल्ली दर्शन' },
];

export default function Gallery() {
  const { t, isHindi } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useSEO({
    ...SEO_DATA.gallery,
    canonicalPath: '/gallery',
    structuredData: generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Gallery', path: '/gallery' },
    ]),
  });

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
        <div className="container-custom mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-gray-900 mb-4">
              {isHindi ? 'वीडियो गैलरी' : 'Video Gallery'}
            </h2>
            <p className="text-gray-600">
              {isHindi ? 'हमारी सेवाओं का अनुभव देखें' : 'Watch our services in action'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {galleryVideos.map((video) => (
              <div key={video.id} className="group relative rounded-2xl overflow-hidden bg-black">
                <video
                  className="w-full aspect-video object-cover"
                  controls
                  preload="metadata"
                  poster=""
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pointer-events-none">
                  <p className="text-white font-semibold">
                    {isHindi ? video.titleHi : video.titleEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
