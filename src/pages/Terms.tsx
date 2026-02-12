import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import { COMPANY_INFO } from '../utils/constants';
import { useSEO, SEO_DATA, generateBreadcrumbSchema } from '../utils/seo';

const termsContent = {
  bookingTerms: {
    titleEn: 'Booking Terms',
    titleHi: 'बुकिंग की शर्तें',
    contentEn: [
      'All bookings are subject to vehicle availability.',
      'Booking confirmation will be provided via WhatsApp or phone call.',
      'For outstation trips, bookings should be made at least 24 hours in advance.',
      'The company reserves the right to refuse service at its discretion.',
      'Booking details including pickup time, location, and destination must be accurate.',
    ],
    contentHi: [
      'सभी बुकिंग वाहन की उपलब्धता के अधीन हैं।',
      'बुकिंग की पुष्टि व्हाट्सएप या फोन कॉल के माध्यम से प्रदान की जाएगी।',
      'आउटस्टेशन यात्राओं के लिए, बुकिंग कम से कम 24 घंटे पहले की जानी चाहिए।',
      'कंपनी अपने विवेक से सेवा से इनकार करने का अधिकार सुरक्षित रखती है।',
      'पिकअप समय, स्थान और गंतव्य सहित बुकिंग विवरण सटीक होना चाहिए।',
    ],
  },
  paymentTerms: {
    titleEn: 'Payment Terms',
    titleHi: 'भुगतान की शर्तें',
    contentEn: [
      'Payment can be made via cash, UPI (Google Pay, PhonePe, Paytm), or bank transfer.',
      'For regular bookings, payment is due at the end of the trip.',
      'Advance payment may be required for peak season outstation bookings.',
      'All prices are subject to change based on fuel costs and market conditions.',
      'Additional charges for tolls, parking, and state permits are extra as per actuals.',
    ],
    contentHi: [
      'भुगतान नकद, यूपीआई (गूगल पे, फोनपे, पेटीएम), या बैंक ट्रांसफर के माध्यम से किया जा सकता है।',
      'नियमित बुकिंग के लिए, भुगतान यात्रा के अंत में देय है।',
      'पीक सीजन आउटस्टेशन बुकिंग के लिए अग्रिम भुगतान की आवश्यकता हो सकती है।',
      'सभी कीमतें ईंधन लागत और बाजार की स्थितियों के आधार पर परिवर्तन के अधीन हैं।',
      'टोल, पार्किंग और राज्य परमिट के लिए अतिरिक्त शुल्क वास्तविक के अनुसार अतिरिक्त हैं।',
    ],
  },
  cancellationPolicy: {
    titleEn: 'Cancellation Policy',
    titleHi: 'रद्दीकरण नीति',
    contentEn: [
      'Cancellations made 4+ hours before pickup: No charges.',
      'Cancellations made within 4 hours of pickup: May incur nominal charges.',
      'No-shows without prior intimation: Full charges may apply.',
      'For outstation trips, cancellation policy may vary based on booking type.',
      'Refunds, if applicable, will be processed within 3-5 business days.',
    ],
    contentHi: [
      'पिकअप से 4+ घंटे पहले किए गए रद्दीकरण: कोई शुल्क नहीं।',
      'पिकअप के 4 घंटे के भीतर किए गए रद्दीकरण: मामूली शुल्क लग सकता है।',
      'पूर्व सूचना के बिना नो-शो: पूर्ण शुल्क लागू हो सकता है।',
      'आउटस्टेशन यात्राओं के लिए, रद्दीकरण नीति बुकिंग प्रकार के आधार पर भिन्न हो सकती है।',
      'रिफंड, यदि लागू हो, 3-5 व्यावसायिक दिनों के भीतर संसाधित किया जाएगा।',
    ],
  },
  vehiclePolicy: {
    titleEn: 'Vehicle & Driver Policy',
    titleHi: 'वाहन और ड्राइवर नीति',
    contentEn: [
      'All vehicles are well-maintained, insured, and regularly serviced.',
      'Drivers are verified, experienced, and hold valid commercial driving licenses.',
      'Smoking and consumption of alcohol inside vehicles is strictly prohibited.',
      'Passengers must wear seatbelts at all times during the journey.',
      'The company is not responsible for any personal belongings left in vehicles.',
    ],
    contentHi: [
      'सभी वाहन अच्छी तरह से रखरखाव, बीमाकृत और नियमित रूप से सर्विस किए जाते हैं।',
      'ड्राइवर सत्यापित, अनुभवी हैं और उनके पास वैध वाणिज्यिक ड्राइविंग लाइसेंस हैं।',
      'वाहनों के अंदर धूम्रपान और शराब का सेवन सख्त वर्जित है।',
      'यात्रियों को यात्रा के दौरान हर समय सीट बेल्ट पहनना चाहिए।',
      'वाहनों में छोड़ी गई किसी भी निजी सामान के लिए कंपनी जिम्मेदार नहीं है।',
    ],
  },
  liabilityPolicy: {
    titleEn: 'Liability & Disclaimer',
    titleHi: 'देयता और अस्वीकरण',
    contentEn: [
      'The company shall not be liable for delays caused by traffic, weather, or unforeseen circumstances.',
      'In case of vehicle breakdown, an alternate vehicle will be arranged at the earliest.',
      'The company is not responsible for any loss or damage to passenger belongings.',
      'All disputes are subject to Delhi jurisdiction.',
      'The company reserves the right to modify these terms without prior notice.',
    ],
    contentHi: [
      'ट्रैफिक, मौसम या अप्रत्याशित परिस्थितियों के कारण होने वाली देरी के लिए कंपनी उत्तरदायी नहीं होगी।',
      'वाहन खराब होने की स्थिति में, जल्द से जल्द वैकल्पिक वाहन की व्यवस्था की जाएगी।',
      'यात्री सामान की किसी भी हानि या क्षति के लिए कंपनी जिम्मेदार नहीं है।',
      'सभी विवाद दिल्ली न्यायालय के अधीन हैं।',
      'कंपनी बिना पूर्व सूचना के इन शर्तों को संशोधित करने का अधिकार सुरक्षित रखती है।',
    ],
  },
  privacyPolicy: {
    titleEn: 'Privacy Policy',
    titleHi: 'गोपनीयता नीति',
    contentEn: [
      'We collect personal information only for booking and communication purposes.',
      'Your contact details will not be shared with third parties.',
      'We may use your phone number to send booking confirmations and promotional offers.',
      'You can opt out of promotional messages at any time.',
      'All data is stored securely and handled with confidentiality.',
    ],
    contentHi: [
      'हम केवल बुकिंग और संचार उद्देश्यों के लिए व्यक्तिगत जानकारी एकत्र करते हैं।',
      'आपके संपर्क विवरण तीसरे पक्षों के साथ साझा नहीं किए जाएंगे।',
      'हम बुकिंग की पुष्टि और प्रचार ऑफ़र भेजने के लिए आपके फोन नंबर का उपयोग कर सकते हैं।',
      'आप किसी भी समय प्रचार संदेशों से ऑप्ट आउट कर सकते हैं।',
      'सभी डेटा सुरक्षित रूप से संग्रहीत और गोपनीयता के साथ संभाला जाता है।',
    ],
  },
};

export default function Terms() {
  const { t, isHindi } = useLanguage();

  useSEO({
    ...SEO_DATA.terms,
    canonicalPath: '/terms',
    structuredData: generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Terms', path: '/terms' },
    ]),
  });

  return (
    <>
      <PageHero
        titleKey="navTerms"
        subtitleKey="termsSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto max-w-4xl">
          <div className="bg-gold-500/10 rounded-2xl p-6 mb-12">
            <p className="text-gray-700">
              {isHindi
                ? 'पंकज टूर एंड ट्रेवल्स की सेवाओं का उपयोग करके, आप निम्नलिखित नियमों और शर्तों से सहमत होते हैं। कृपया हमारी सेवाओं का उपयोग करने से पहले इन्हें ध्यान से पढ़ें।'
                : 'By using the services of Pankaj Tour and Travels, you agree to the following terms and conditions. Please read these carefully before using our services.'}
            </p>
          </div>

          <div className="space-y-12">
            {Object.values(termsContent).map((section, index) => (
              <div key={index} id={section.titleEn.toLowerCase().replace(/\s+/g, '-')}>
                <h2 className="heading-md text-gray-900 mb-6 pb-2 border-b border-gray-200">
                  {index + 1}. {isHindi ? section.titleHi : section.titleEn}
                </h2>
                <ul className="space-y-4">
                  {(isHindi ? section.contentHi : section.contentEn).map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-2 h-2 mt-2 bg-gold-500 rounded-full flex-shrink-0" />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-gray-200">
            <h2 className="heading-md text-gray-900 mb-6">
              {isHindi ? 'संपर्क जानकारी' : 'Contact Information'}
            </h2>
            <p className="text-gray-600 mb-4">
              {isHindi
                ? 'इन नियमों और शर्तों के बारे में किसी भी प्रश्न के लिए, कृपया हमसे संपर्क करें:'
                : 'For any questions about these terms and conditions, please contact us:'}
            </p>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="font-semibold text-gray-900 mb-2">{COMPANY_INFO.name}</p>
              <p className="text-gray-600">{isHindi ? COMPANY_INFO.addressHindi : COMPANY_INFO.address}</p>
              <p className="text-gray-600 mt-2">
                {isHindi ? 'फोन' : 'Phone'}: {COMPANY_INFO.primaryPhone}
              </p>
              <p className="text-gray-600">
                {isHindi ? 'ईमेल' : 'Email'}: {COMPANY_INFO.email}
              </p>
            </div>
          </div>

          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>
              {isHindi
                ? 'अंतिम अपडेट: जनवरी 2024'
                : 'Last Updated: January 2024'}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
