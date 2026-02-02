import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import { SERVICES } from '../../utils/constants';

const imageMap: Record<string, string> = {
  airport: '/images/services/airport-transfer.jpg',
  outstation: '/images/services/outstation-travel.jpg',
  corporate: '/images/services/corporate-travel.webp',
  wedding: '/images/services/wedding-and-evernt.jpg',
  local: '/images/services/local-rental.jpg',
  hourly: '/images/services/delhi-sightseeing.jpg',
  railway: '/images/services/new-delhi-railway-station.avif',
};

export default function ServicesOverview() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom mx-auto">
        <SectionHeader titleKey="servicesTitle" subtitleKey="servicesSubtitle" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <Link
              key={service.id}
              to={`/services#${service.id}`}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/5] relative">
                <img
                  src={imageMap[service.id]}
                  alt={t(service.key as any)}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/20 transition-colors duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold-400 transition-colors">
                    {t(service.key as any)}
                  </h3>
                  <p className="text-sm text-gray-200 line-clamp-2 mb-3 opacity-90">
                    {t(service.descKey as any)}
                  </p>
                  <div className="flex items-center gap-2 text-gold-400 text-sm font-semibold translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    {t('viewDetails')}
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services" className="btn-secondary inline-flex items-center gap-2">
            {t('viewAll')} {t('navServices')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
