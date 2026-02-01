import { useLanguage } from '../../context/LanguageContext';
import { TranslationKey } from '../../translations';

interface SectionHeaderProps {
  titleKey: TranslationKey;
  subtitleKey?: TranslationKey;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  titleKey,
  subtitleKey,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  const { t } = useLanguage();

  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2
        className={`heading-lg mb-3 ${
          light ? 'text-white' : 'text-gray-900'
        }`}
      >
        {t(titleKey)}
      </h2>
      {subtitleKey && (
        <p
          className={`text-lg ${
            light ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          {t(subtitleKey)}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-20 bg-gold-500 rounded-full ${
          centered ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
}
