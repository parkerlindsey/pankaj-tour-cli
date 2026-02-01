import { useLanguage } from '../../context/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-white/10 rounded-full p-1">
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
          language === 'en'
            ? 'bg-gold-500 text-black'
            : 'text-white hover:bg-white/10'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('hi')}
        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
          language === 'hi'
            ? 'bg-gold-500 text-black'
            : 'text-white hover:bg-white/10'
        }`}
      >
        हिं
      </button>
    </div>
  );
}
