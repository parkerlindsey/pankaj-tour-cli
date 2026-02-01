import { Link } from 'react-router-dom';
import { Users, Briefcase, Snowflake, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import { VEHICLES } from '../../utils/constants';
import { openWhatsApp } from '../../utils/whatsapp';

export default function FleetShowcase() {
  const { t, isHindi } = useLanguage();

  const handleBookVehicle = (vehicleName: string) => {
    openWhatsApp({ vehicle: vehicleName });
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-custom mx-auto">
        <SectionHeader titleKey="fleetTitle" subtitleKey="fleetSubtitle" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VEHICLES.map((vehicle, index) => (
            <div
              key={vehicle.id}
              className="card-premium group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-gold-500 px-3 py-1 rounded-full text-xs font-semibold text-black">
                  {vehicle.type}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {isHindi ? vehicle.nameHindi : vehicle.name}
                </h3>
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-gold-500" />
                    <span>{vehicle.seats}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4 text-gold-500" />
                    <span>{vehicle.bags}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Snowflake className="w-4 h-4 text-gold-500" />
                    <span>AC</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {(isHindi ? vehicle.idealForHindi : vehicle.idealFor).slice(0, 2).map((use, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600"
                    >
                      {use}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => handleBookVehicle(vehicle.name)}
                  className="w-full btn-secondary !py-2 text-sm"
                >
                  {t('bookNow')}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/fleet" className="btn-primary inline-flex items-center gap-2">
            {t('viewAll')} {t('navFleet')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
