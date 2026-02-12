import { useState } from 'react';
import { ChevronDown, Search, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import { getCallUrl, getDirectWhatsAppUrl } from '../utils/whatsapp';
import { useSEO, SEO_DATA, generateBreadcrumbSchema, generateFAQSchema } from '../utils/seo';

const faqData = {
  booking: {
    titleEn: 'Booking',
    titleHi: 'बुकिंग',
    questions: [
      {
        qEn: 'How do I book a taxi?',
        qHi: 'मैं टैक्सी कैसे बुक करूं?',
        aEn: 'You can book through WhatsApp, phone call, or by filling out the booking form on our website. We will confirm your booking within minutes.',
        aHi: 'आप व्हाट्सएप, फोन कॉल या हमारी वेबसाइट पर बुकिंग फॉर्म भरकर बुक कर सकते हैं। हम कुछ ही मिनटों में आपकी बुकिंग की पुष्टि करेंगे।',
      },
      {
        qEn: 'How far in advance should I book?',
        qHi: 'मुझे कितने पहले बुक करना चाहिए?',
        aEn: 'For local trips, you can book even a few hours in advance. For outstation trips, we recommend booking at least 24 hours ahead to ensure vehicle availability.',
        aHi: 'स्थानीय यात्राओं के लिए, आप कुछ घंटे पहले भी बुक कर सकते हैं। आउटस्टेशन यात्राओं के लिए, वाहन की उपलब्धता सुनिश्चित करने के लिए हम कम से कम 24 घंटे पहले बुकिंग की सिफारिश करते हैं।',
      },
      {
        qEn: 'Can I modify or cancel my booking?',
        qHi: 'क्या मैं अपनी बुकिंग को संशोधित या रद्द कर सकता हूं?',
        aEn: 'Yes, you can modify or cancel your booking by contacting us at least 4 hours before the scheduled pickup time without any charges.',
        aHi: 'हां, आप निर्धारित पिकअप समय से कम से कम 4 घंटे पहले हमसे संपर्क करके बिना किसी शुल्क के अपनी बुकिंग को संशोधित या रद्द कर सकते हैं।',
      },
    ],
  },
  payment: {
    titleEn: 'Payment',
    titleHi: 'भुगतान',
    questions: [
      {
        qEn: 'What payment methods do you accept?',
        qHi: 'आप कौन से भुगतान के तरीके स्वीकार करते हैं?',
        aEn: 'We accept cash, UPI payments (Google Pay, PhonePe, Paytm), and bank transfers. Payment can be made before or after the trip.',
        aHi: 'हम नकद, यूपीआई भुगतान (गूगल पे, फोनपे, पेटीएम) और बैंक ट्रांसफर स्वीकार करते हैं। भुगतान यात्रा से पहले या बाद में किया जा सकता है।',
      },
      {
        qEn: 'Is advance payment required?',
        qHi: 'क्या अग्रिम भुगतान आवश्यक है?',
        aEn: 'For most bookings, no advance payment is required. For outstation trips during peak season, we may request a small advance to confirm the booking.',
        aHi: 'अधिकांश बुकिंग के लिए, कोई अग्रिम भुगतान आवश्यक नहीं है। पीक सीजन में आउटस्टेशन यात्राओं के लिए, हम बुकिंग की पुष्टि के लिए एक छोटा अग्रिम मांग सकते हैं।',
      },
      {
        qEn: 'Do you provide bills/receipts?',
        qHi: 'क्या आप बिल/रसीद प्रदान करते हैं?',
        aEn: 'Yes, we provide detailed bills and receipts for all trips. For corporate clients, we can provide monthly consolidated invoices.',
        aHi: 'हां, हम सभी यात्राओं के लिए विस्तृत बिल और रसीदें प्रदान करते हैं। कॉर्पोरेट क्लाइंट्स के लिए, हम मासिक समेकित चालान प्रदान कर सकते हैं।',
      },
    ],
  },
  services: {
    titleEn: 'Services',
    titleHi: 'सेवाएं',
    questions: [
      {
        qEn: 'Do you provide outstation one-way drops?',
        qHi: 'क्या आप आउटस्टेशन वन-वे ड्रॉप प्रदान करते हैं?',
        aEn: 'Yes, we offer one-way drops to all outstation destinations. Please contact us for pricing as it varies by destination.',
        aHi: 'हां, हम सभी आउटस्टेशन गंतव्यों के लिए वन-वे ड्रॉप प्रदान करते हैं। कृपया मूल्य के लिए हमसे संपर्क करें क्योंकि यह गंतव्य के अनुसार भिन्न होता है।',
      },
      {
        qEn: 'What is included in the package price?',
        qHi: 'पैकेज मूल्य में क्या शामिल है?',
        aEn: 'Our packages include fuel, driver charges, and basic vehicle maintenance. Tolls, parking, and state permits are charged extra as per actuals.',
        aHi: 'हमारे पैकेज में ईंधन, ड्राइवर शुल्क और बुनियादी वाहन रखरखाव शामिल है। टोल, पार्किंग और राज्य परमिट वास्तविक के अनुसार अतिरिक्त शुल्क लिए जाते हैं।',
      },
      {
        qEn: 'Can I request a specific vehicle?',
        qHi: 'क्या मैं एक विशिष्ट वाहन का अनुरोध कर सकता हूं?',
        aEn: 'Yes, you can request a specific vehicle type (Dzire, Ertiga, Innova, Tempo Traveller) at the time of booking, subject to availability.',
        aHi: 'हां, आप बुकिंग के समय एक विशिष्ट वाहन प्रकार (डिज़ायर, अर्टिगा, इनोवा, टेम्पो ट्रैवलर) का अनुरोध कर सकते हैं, उपलब्धता के अधीन।',
      },
    ],
  },
  safety: {
    titleEn: 'Safety & Drivers',
    titleHi: 'सुरक्षा और ड्राइवर',
    questions: [
      {
        qEn: 'Are your drivers verified?',
        qHi: 'क्या आपके ड्राइवर सत्यापित हैं?',
        aEn: 'Yes, all our drivers undergo thorough background verification and have valid commercial driving licenses with years of experience.',
        aHi: 'हां, हमारे सभी ड्राइवर पूरी तरह से पृष्ठभूमि सत्यापन से गुजरते हैं और उनके पास वर्षों के अनुभव के साथ वैध वाणिज्यिक ड्राइविंग लाइसेंस हैं।',
      },
      {
        qEn: 'Are your vehicles sanitized?',
        qHi: 'क्या आपके वाहनों को स्वच्छ किया जाता है?',
        aEn: 'Yes, all our vehicles are regularly sanitized and cleaned before every trip. We follow all safety and hygiene protocols.',
        aHi: 'हां, हमारे सभी वाहनों को हर यात्रा से पहले नियमित रूप से स्वच्छ और साफ किया जाता है। हम सभी सुरक्षा और स्वच्छता प्रोटोकॉल का पालन करते हैं।',
      },
      {
        qEn: 'Is GPS tracking available?',
        qHi: 'क्या जीपीएस ट्रैकिंग उपलब्ध है?',
        aEn: 'Yes, all our vehicles are equipped with GPS tracking for your safety. You can track your trip in real-time if needed.',
        aHi: 'हां, हमारे सभी वाहन आपकी सुरक्षा के लिए जीपीएस ट्रैकिंग से लैस हैं। आप आवश्यकता पड़ने पर अपनी यात्रा को रीयल-टाइम में ट्रैक कर सकते हैं।',
      },
    ],
  },
};

export default function FAQ() {
  const { t, isHindi } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const faqSchemaData = Object.values(faqData).flatMap((category) =>
    category.questions.map((q) => ({
      question: q.qEn,
      answer: q.aEn,
    }))
  );

  useSEO({
    ...SEO_DATA.faq,
    canonicalPath: '/faq',
    structuredData: generateFAQSchema(faqSchemaData),
  });

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allQuestions = Object.entries(faqData).flatMap(([category, data]) =>
    data.questions.map((q, i) => ({
      ...q,
      category,
      key: `${category}-${i}`,
    }))
  );

  const filteredQuestions = searchTerm
    ? allQuestions.filter(
        (q) =>
          q.qEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.qHi.includes(searchTerm) ||
          q.aEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.aHi.includes(searchTerm)
      )
    : null;

  return (
    <>
      <PageHero
        titleKey="navFaq"
        subtitleKey="faqSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto max-w-4xl">
          <div className="relative mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={isHindi ? 'अपना प्रश्न खोजें...' : 'Search your question...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none text-lg"
            />
          </div>

          {filteredQuestions ? (
            <div className="space-y-4">
              <p className="text-gray-500 mb-4">
                {filteredQuestions.length} {isHindi ? 'परिणाम मिले' : 'results found'}
              </p>
              {filteredQuestions.map((q) => (
                <div key={q.key} className="border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleItem(q.key)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50"
                  >
                    <span className="font-medium text-gray-900">{isHindi ? q.qHi : q.qEn}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gold-500 transition-transform ${
                        openItems[q.key] ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openItems[q.key] && (
                    <div className="px-6 pb-4 text-gray-600">{isHindi ? q.aHi : q.aEn}</div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              {Object.entries(faqData).map(([category, data]) => (
                <div key={category}>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                    {isHindi ? data.titleHi : data.titleEn}
                  </h2>
                  <div className="space-y-3">
                    {data.questions.map((q, i) => {
                      const key = `${category}-${i}`;
                      return (
                        <div key={key} className="border border-gray-200 rounded-xl overflow-hidden">
                          <button
                            onClick={() => toggleItem(key)}
                            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50"
                          >
                            <span className="font-medium text-gray-900 pr-4">{isHindi ? q.qHi : q.qEn}</span>
                            <ChevronDown
                              className={`w-5 h-5 text-gold-500 flex-shrink-0 transition-transform ${
                                openItems[key] ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {openItems[key] && (
                            <div className="px-6 pb-4 text-gray-600">{isHindi ? q.aHi : q.aEn}</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container-custom mx-auto px-4 text-center">
          <h2 className="heading-md text-gray-900 mb-4">
            {isHindi ? 'अभी भी प्रश्न हैं?' : 'Still Have Questions?'}
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            {isHindi
              ? 'हमारी टीम आपके किसी भी प्रश्न में मदद करने के लिए तैयार है। हमसे संपर्क करने में संकोच न करें!'
              : "Our team is ready to help you with any questions. Don't hesitate to reach out!"}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={getCallUrl()} className="btn-primary flex items-center gap-2">
              <Phone className="w-5 h-5" />
              {t('callUs')}
            </a>
            <a
              href={getDirectWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              {t('whatsappUs')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
