import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import { FAQS } from '../../utils/constants';

export default function FAQPreview() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const previewFaqs = FAQS.slice(0, 5);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom mx-auto">
        <SectionHeader titleKey="faqTitle" subtitleKey="faqSubtitle" />

        <div className="max-w-3xl mx-auto">
          {previewFaqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-200 last:border-b-0"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-5 flex items-center justify-between text-left group"
              >
                <span className="text-lg font-medium text-gray-900 group-hover:text-gold-500 transition-colors pr-4">
                  {t(faq.qKey as any)}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gold-500 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-40 pb-5' : 'max-h-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed">{t(faq.aKey as any)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/faq" className="btn-secondary inline-flex items-center gap-2">
            {t('viewAll')} {t('navFaq')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
