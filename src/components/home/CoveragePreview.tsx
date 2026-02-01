import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Navigation } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { COVERAGE_AREAS } from '../../utils/constants';

export default function CoveragePreview() {
  const { t, isHindi } = useLanguage();

  return (
    <section className="section-padding bg-black text-white">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-lg text-white mb-3">{t('coverageTitle')}</h2>
          <p className="text-gray-400 text-lg">{t('coverageSubtitle')}</p>
          <div className="mt-4 h-1 w-20 bg-gold-500 rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">{t('localCoverage')}</h3>
                <p className="text-sm text-gray-400">Delhi NCR</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">{t('localCoverageDesc')}</p>
            <div className="flex flex-wrap gap-2">
              {(isHindi ? COVERAGE_AREAS.localHindi : COVERAGE_AREAS.local).map((area) => (
                <span
                  key={area}
                  className="px-3 py-1.5 bg-white/10 rounded-full text-sm text-white"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gold-500 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                <Navigation className="w-6 h-6 text-gold-500" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-black">{t('outstationCoverage')}</h3>
                <p className="text-sm text-black/70">All India</p>
              </div>
            </div>
            <p className="text-black/80 mb-6">{t('outstationCoverageDesc')}</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { key: 'rajasthan', places: COVERAGE_AREAS.outstation.rajasthan },
                { key: 'uttarakhand', places: COVERAGE_AREAS.outstation.uttarakhand },
                { key: 'himachalPradesh', places: COVERAGE_AREAS.outstation.himachal },
                { key: 'punjab', places: COVERAGE_AREAS.outstation.punjab },
              ].map((region) => (
                <div key={region.key}>
                  <p className="text-black font-semibold text-sm mb-1">{t(region.key as any)}</p>
                  <p className="text-black/70 text-xs">{region.places.slice(0, 3).join(', ')}...</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-10">
          <Link to="/coverage" className="btn-white inline-flex items-center gap-2">
            {t('viewAll')} {t('navCoverage')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
