import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COMPANY_INFO } from '../../utils/constants';

export default function AboutPreview() {
  const { t, isHindi } = useLanguage();

  return (
    <section className="section-padding bg-white">
      <div className="container-custom mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional driver"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gold-500 rounded-2xl p-6 shadow-xl">
              <div className="text-center">
                <p className="text-4xl font-bold text-black">6+</p>
                <p className="text-sm font-medium text-black/80">{t('yearsExperience')}</p>
              </div>
            </div>
            <div className="absolute top-6 left-6 bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{t('rating')}</p>
                  <p className="text-xs text-gray-500">{t('trustedService')}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="text-gold-500 font-medium text-sm uppercase tracking-wider">
              {t('navAbout')}
            </span>
            <h2 className="heading-lg text-gray-900 mt-2 mb-6">{t('aboutTitle')}</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{t('aboutDesc')}</p>

            <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-xl">
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt={COMPANY_INFO.owner}
                className="w-16 h-16 rounded-full object-cover border-2 border-gold-500"
              />
              <div>
                <p className="font-semibold text-gray-900">
                  {isHindi ? COMPANY_INFO.ownerHindi : COMPANY_INFO.owner}
                </p>
                <p className="text-sm text-gold-500">{t('ownerTitle')}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: CheckCircle, text: t('feature1Title') },
                { icon: CheckCircle, text: t('feature2Title') },
                { icon: CheckCircle, text: t('feature3Title') },
                { icon: CheckCircle, text: t('feature4Title') },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <item.icon className="w-5 h-5 text-gold-500" />
                  <span className="text-sm text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="btn-primary inline-flex items-center gap-2"
            >
              {t('learnMore')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
