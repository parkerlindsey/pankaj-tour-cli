import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { TranslationKey } from '../../translations';

interface PageHeroProps {
  titleKey: TranslationKey;
  subtitleKey?: TranslationKey;
  backgroundImage?: string;
  children?: ReactNode;
}

export default function PageHero({
  titleKey,
  subtitleKey,
  backgroundImage = '/images/home/hero1.jpg',
  children,
}: PageHeroProps) {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/70" />
      </div>
      <div className="relative z-10 container-custom mx-auto px-4 py-32 text-center">
        <nav className="flex items-center justify-center gap-2 text-sm text-gray-300 mb-6">
          <Link to="/" className="flex items-center gap-1 hover:text-gold-500 transition-colors">
            <Home className="w-4 h-4" />
            <span>{t('navHome')}</span>
          </Link>
          <ChevronRight className="w-4 h-4 text-gray-500" />
          <span className="text-gold-500">{t(titleKey)}</span>
        </nav>
        <h1 className="heading-xl text-white mb-4">{t(titleKey)}</h1>
        {subtitleKey && (
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">{t(subtitleKey)}</p>
        )}
        {children}
      </div>
    </section>
  );
}
