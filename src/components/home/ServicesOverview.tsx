import { Link } from 'react-router-dom';
import { ArrowRight, Plane, MapPin, Building2, Heart, Clock, Timer, Train, ArrowRightCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import { SERVICES } from '../../utils/constants';

const iconMap: Record<string, any> = {
  Plane,
  MapPin,
  Building2,
  Heart,
  Clock,
  Timer,
  Train,
  ArrowRight: ArrowRightCircle,
};

export default function ServicesOverview() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom mx-auto">
        <SectionHeader titleKey="servicesTitle" subtitleKey="servicesSubtitle" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="group card-premium p-6 text-center hover:bg-gold-500 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gold-500/10 rounded-full flex items-center justify-center group-hover:bg-black/10 transition-colors">
                  <Icon className="w-8 h-8 text-gold-500 group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-black">
                  {t(service.key as any)}
                </h3>
                <p className="text-sm text-gray-600 group-hover:text-black/70 line-clamp-3">
                  {t(service.descKey as any)}
                </p>
                <div className="mt-4 flex items-center justify-center gap-1 text-gold-500 group-hover:text-black text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {t('viewDetails')}
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link to="/services" className="btn-secondary inline-flex items-center gap-2">
            {t('viewAll')} {t('navServices')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
