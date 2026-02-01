import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import { POPULAR_ROUTES } from '../../utils/constants';
import { openWhatsApp } from '../../utils/whatsapp';

const routeImages: Record<string, string> = {
  delhiToAgra: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=400',
  delhiToJaipur: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=400',
  delhiToManali: 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=400',
  delhiToRishikesh: 'https://images.pexels.com/photos/2387418/pexels-photo-2387418.jpeg?auto=compress&cs=tinysrgb&w=400',
  delhiToHaridwar: 'https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=400',
  delhiToChandigarh: 'https://images.pexels.com/photos/2846217/pexels-photo-2846217.jpeg?auto=compress&cs=tinysrgb&w=400',
  delhiToMathura: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=400',
  delhiToAmritsar: 'https://images.pexels.com/photos/3689659/pexels-photo-3689659.jpeg?auto=compress&cs=tinysrgb&w=400',
};

export default function PopularRoutes() {
  const { t } = useLanguage();

  const handleBookRoute = (from: string, to: string) => {
    openWhatsApp({ pickup: from, destination: to });
  };

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom mx-auto">
        <SectionHeader titleKey="popularRoutes" subtitleKey="popularRoutesSubtitle" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {POPULAR_ROUTES.map((route, index) => (
            <div
              key={route.key}
              className="card-premium group cursor-pointer"
              onClick={() => handleBookRoute(route.from, route.to)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={routeImages[route.key]}
                  alt={`${route.from} to ${route.to}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-semibold">{t(route.key as any)}</h3>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gold-500" />
                    <span>{route.distance} {t('km')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-gold-500" />
                    <span>{route.duration} {t('hours')}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gold-600 font-medium text-sm">{t('priceOnRequest')}</span>
                  <ArrowRight className="w-4 h-4 text-gold-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/coverage" className="btn-secondary inline-flex items-center gap-2">
            {t('viewAll')} {t('navCoverage')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
