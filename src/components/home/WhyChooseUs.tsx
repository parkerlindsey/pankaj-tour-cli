import { Clock, UserCheck, Sparkles, BadgeCheck, MapPin, CreditCard } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import { FEATURES } from '../../utils/constants';

const iconMap: Record<string, any> = {
  Clock,
  UserCheck,
  Sparkles,
  BadgeCheck,
  MapPin,
  CreditCard,
};

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-white">
      <div className="container-custom mx-auto">
        <SectionHeader titleKey="whyChooseUs" subtitleKey="whyChooseUsSubtitle" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={index}
                className="group p-6 rounded-2xl border border-gray-200 hover:border-gold-500 hover:shadow-xl transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-gold-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-gold-500 transition-colors">
                  <Icon className="w-7 h-7 text-gold-500 group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {t(feature.titleKey as any)}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t(feature.descKey as any)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
