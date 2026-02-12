import { useState } from 'react';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import { BLOG_POSTS } from '../utils/constants';
import { useSEO, SEO_DATA, generateBreadcrumbSchema } from '../utils/seo';

const additionalPosts = [
  {
    id: 5,
    title: 'How to Choose the Right Vehicle for Your Trip',
    titleHindi: 'अपनी यात्रा के लिए सही वाहन कैसे चुनें',
    excerpt: 'A comprehensive guide to selecting the perfect vehicle based on your travel needs, group size, and comfort preferences.',
    excerptHindi: 'आपकी यात्रा की जरूरतों, समूह के आकार और आराम की प्राथमिकताओं के आधार पर सही वाहन चुनने के लिए एक व्यापक गाइड।',
    category: 'Travel Tips',
    categoryHindi: 'यात्रा टिप्स',
    image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2023-12-28',
    readTime: '4 min',
    content: {
      en: `
        <h2>Choosing the Right Vehicle</h2>
        <p>Selecting the appropriate vehicle for your trip can make a significant difference in your travel experience. Here are key factors to consider:</p>

        <h3>1. Group Size</h3>
        <p>Consider the number of passengers traveling with you. A Dzire is perfect for 2-3 people, an Ertiga works well for 5-6, an Innova Crysta for groups requiring extra comfort, and a Tempo Traveller for larger groups of 10+.</p>

        <h3>2. Luggage Requirements</h3>
        <p>Factor in the amount of luggage you'll be carrying. Outstation trips typically require more luggage space than local travel.</p>

        <h3>3. Journey Duration</h3>
        <p>For longer journeys, prioritize comfort. Premium vehicles like Innova Crysta offer superior comfort for extended travel.</p>

        <h3>4. Budget Considerations</h3>
        <p>Balance your comfort needs with your budget. Contact us for customized recommendations based on your requirements.</p>
      `,
      hi: `
        <h2>सही वाहन चुनना</h2>
        <p>अपनी यात्रा के लिए उपयुक्त वाहन का चयन आपके यात्रा अनुभव में महत्वपूर्ण अंतर ला सकता है। यहां विचार करने योग्य मुख्य कारक हैं:</p>

        <h3>1. समूह का आकार</h3>
        <p>अपने साथ यात्रा करने वाले यात्रियों की संख्या पर विचार करें। डिजायर 2-3 लोगों के लिए, अर्टिगा 5-6 के लिए, अतिरिक्त आराम की आवश्यकता वाले समूहों के लिए इनोवा क्रिस्टा, और 10+ के बड़े समूहों के लिए टेम्पो ट्रैवलर।</p>

        <h3>2. सामान की आवश्यकताएं</h3>
        <p>आप कितना सामान ले जाएंगे इस पर विचार करें। आउटस्टेशन यात्राओं में आमतौर पर स्थानीय यात्रा की तुलना में अधिक सामान स्थान की आवश्यकता होती है।</p>

        <h3>3. यात्रा की अवधि</h3>
        <p>लंबी यात्राओं के लिए, आराम को प्राथमिकता दें। इनोवा क्रिस्टा जैसे प्रीमियम वाहन विस्तारित यात्रा के लिए बेहतर आराम प्रदान करते हैं।</p>
      `,
    },
  },
  {
    id: 6,
    title: 'Pilgrimage Destinations Near Delhi',
    titleHindi: 'दिल्ली के पास तीर्थ स्थल',
    excerpt: 'Explore the most popular pilgrimage destinations accessible from Delhi including Mathura, Vrindavan, Haridwar, and more.',
    excerptHindi: 'दिल्ली से सुलभ सबसे लोकप्रिय तीर्थ स्थलों का अन्वेषण करें जिनमें मथुरा, वृंदावन, हरिद्वार और बहुत कुछ शामिल है।',
    category: 'Destinations',
    categoryHindi: 'गंतव्य',
    image: 'https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2023-12-20',
    readTime: '6 min',
    content: {
      en: `
        <h2>Sacred Journeys from Delhi</h2>
        <p>India is a land of spirituality, and Delhi serves as an excellent base for visiting some of the country's most revered pilgrimage destinations. Whether you seek blessings, spiritual peace, or cultural enrichment, these sacred sites offer profound experiences.</p>

        <h3>1. Mathura-Vrindavan (180 km)</h3>
        <p>The birthplace of Lord Krishna, Mathura and its twin city Vrindavan are among the holiest sites for Hindus. The region is dotted with ancient temples, each with its unique significance.</p>

        <h4>Must-Visit Temples:</h4>
        <ul>
          <li><strong>Krishna Janmabhoomi:</strong> The exact birthplace of Lord Krishna, featuring an ancient prison cell where he was born</li>
          <li><strong>Banke Bihari Temple:</strong> Famous for its unique darshan style and the enchanting deity</li>
          <li><strong>ISKCON Temple:</strong> A magnificent modern temple with beautiful architecture</li>
          <li><strong>Prem Mandir:</strong> A stunning white marble temple illuminated beautifully at night</li>
          <li><strong>Radha Raman Temple:</strong> One of the oldest temples in Vrindavan</li>
        </ul>

        <h4>Best Time to Visit:</h4>
        <p>Visit during Janmashtami (August-September) for grand celebrations, or Holi (March) to experience the famous Lathmar Holi and colorful festivities.</p>

        <h3>2. Haridwar (225 km)</h3>
        <p>One of the seven holiest places in Hinduism, Haridwar is where the Ganges enters the plains. The city is a gateway to the Char Dham pilgrimage and offers a deeply spiritual atmosphere.</p>

        <h4>Spiritual Highlights:</h4>
        <ul>
          <li><strong>Har Ki Pauri:</strong> The most sacred ghat where the evening Ganga Aarti draws thousands of devotees</li>
          <li><strong>Mansa Devi Temple:</strong> Perched on Bilwa Parvat, accessible by cable car</li>
          <li><strong>Chandi Devi Temple:</strong> Another hilltop temple with panoramic views</li>
          <li><strong>Maya Devi Temple:</strong> One of the Shakti Peethas</li>
        </ul>

        <h4>Experience the Ganga Aarti:</h4>
        <p>The evening aarti at Har Ki Pauri is a mesmerizing spectacle of lights, chants, and devotion. Arrive early to secure a good spot near the ghat.</p>

        <h3>3. Rishikesh (243 km)</h3>
        <p>The "Yoga Capital of the World" is not just for adventure seekers but also a significant pilgrimage destination with ancient temples and ashrams.</p>

        <h4>Sacred Sites:</h4>
        <ul>
          <li><strong>Triveni Ghat:</strong> Where three rivers meet, ideal for holy dips</li>
          <li><strong>Neelkanth Mahadev Temple:</strong> Dedicated to Lord Shiva, set amidst forests</li>
          <li><strong>Beatles Ashram:</strong> The famous ashram where the Beatles stayed</li>
          <li><strong>Parmarth Niketan:</strong> One of the largest ashrams with evening aarti</li>
        </ul>

        <h3>4. Ajmer-Pushkar (400 km)</h3>
        <p>Ajmer is home to the revered Dargah of Khwaja Moinuddin Chishti, while nearby Pushkar hosts one of the few Brahma temples in the world.</p>

        <h4>Highlights:</h4>
        <ul>
          <li><strong>Ajmer Sharif Dargah:</strong> One of the most important Sufi shrines in India</li>
          <li><strong>Brahma Temple, Pushkar:</strong> A rare temple dedicated to Lord Brahma</li>
          <li><strong>Pushkar Lake:</strong> Sacred lake surrounded by 52 bathing ghats</li>
          <li><strong>Savitri Temple:</strong> Hilltop temple with stunning views</li>
        </ul>

        <h3>5. Varanasi (820 km)</h3>
        <p>The spiritual capital of India, Varanasi is one of the oldest continuously inhabited cities in the world. A longer journey from Delhi, but an essential pilgrimage destination.</p>

        <h4>Sacred Experiences:</h4>
        <ul>
          <li><strong>Kashi Vishwanath Temple:</strong> One of the 12 Jyotirlingas</li>
          <li><strong>Dashashwamedh Ghat:</strong> Famous for the grand evening aarti</li>
          <li><strong>Sarnath:</strong> Where Buddha gave his first sermon</li>
          <li><strong>Morning Boat Ride:</strong> Witness the sunrise and rituals along the ghats</li>
        </ul>

        <h3>6. Ayodhya (630 km)</h3>
        <p>The birthplace of Lord Ram, Ayodhya has gained renewed prominence with the Ram Mandir. It's a significant destination for devotees seeking to pay respects at this ancient holy city.</p>

        <h4>Places to Visit:</h4>
        <ul>
          <li><strong>Ram Janmabhoomi:</strong> The birthplace of Lord Ram</li>
          <li><strong>Hanuman Garhi:</strong> A prominent temple dedicated to Lord Hanuman</li>
          <li><strong>Kanak Bhawan:</strong> A beautiful temple gifted by Kaikeyi to Sita</li>
        </ul>

        <h3>Planning Your Pilgrimage</h3>
        <p>When planning a pilgrimage trip, consider:</p>
        <ul>
          <li>Festival dates for special darshans and celebrations</li>
          <li>Comfortable transportation for elderly family members</li>
          <li>Adequate time at each destination for unhurried worship</li>
          <li>Accommodation near the main temples</li>
        </ul>

        <h3>Why Choose Pankaj Tour and Travels?</h3>
        <p>Our drivers understand the significance of pilgrimage travel. They are familiar with temple timings, parking facilities, and local customs. We ensure comfortable vehicles suitable for families, including elderly members, and can customize itineraries based on your spiritual preferences.</p>

        <p>Contact us to plan your sacred journey today!</p>
      `,
      hi: `
        <h2>दिल्ली से पवित्र यात्राएं</h2>
        <p>भारत आध्यात्मिकता की भूमि है, और दिल्ली देश के कुछ सबसे पूजनीय तीर्थ स्थलों की यात्रा के लिए एक उत्कृष्ट आधार के रूप में कार्य करती है।</p>

        <h3>1. मथुरा-वृंदावन (180 किमी)</h3>
        <p>भगवान कृष्ण की जन्मभूमि, मथुरा और इसका जुड़वां शहर वृंदावन हिंदुओं के लिए सबसे पवित्र स्थलों में से हैं।</p>

        <h4>अवश्य देखने योग्य मंदिर:</h4>
        <ul>
          <li><strong>कृष्ण जन्मभूमि:</strong> भगवान कृष्ण का सटीक जन्मस्थान</li>
          <li><strong>बांके बिहारी मंदिर:</strong> अपनी अनोखी दर्शन शैली के लिए प्रसिद्ध</li>
          <li><strong>इस्कॉन मंदिर:</strong> सुंदर वास्तुकला के साथ एक भव्य आधुनिक मंदिर</li>
          <li><strong>प्रेम मंदिर:</strong> रात में खूबसूरती से जगमगाता सफेद संगमरमर का मंदिर</li>
        </ul>

        <h3>2. हरिद्वार (225 किमी)</h3>
        <p>हिंदू धर्म के सात सबसे पवित्र स्थानों में से एक, हरिद्वार वह स्थान है जहां गंगा मैदानों में प्रवेश करती है।</p>

        <h4>आध्यात्मिक हाइलाइट्स:</h4>
        <ul>
          <li><strong>हर की पौड़ी:</strong> सबसे पवित्र घाट जहां शाम की गंगा आरती हजारों भक्तों को आकर्षित करती है</li>
          <li><strong>मनसा देवी मंदिर:</strong> बिल्वा पर्वत पर स्थित, केबल कार द्वारा पहुंचा जा सकता है</li>
          <li><strong>चंडी देवी मंदिर:</strong> मनोरम दृश्यों के साथ एक अन्य पहाड़ी मंदिर</li>
        </ul>

        <h3>3. ऋषिकेश (243 किमी)</h3>
        <p>"विश्व की योग राजधानी" न केवल साहसिक चाहने वालों के लिए बल्कि प्राचीन मंदिरों और आश्रमों के साथ एक महत्वपूर्ण तीर्थ स्थल भी है।</p>

        <h4>पवित्र स्थल:</h4>
        <ul>
          <li><strong>त्रिवेणी घाट:</strong> जहां तीन नदियां मिलती हैं</li>
          <li><strong>नीलकंठ महादेव मंदिर:</strong> जंगलों के बीच भगवान शिव को समर्पित</li>
          <li><strong>परमार्थ निकेतन:</strong> शाम की आरती के साथ सबसे बड़े आश्रमों में से एक</li>
        </ul>

        <h3>4. अजमेर-पुष्कर (400 किमी)</h3>
        <p>अजमेर ख्वाजा मोइनुद्दीन चिश्ती की पूजनीय दरगाह का घर है, जबकि पास में पुष्कर दुनिया के कुछ ब्रह्मा मंदिरों में से एक की मेजबानी करता है।</p>

        <h3>5. वाराणसी (820 किमी)</h3>
        <p>भारत की आध्यात्मिक राजधानी, वाराणसी दुनिया के सबसे पुराने लगातार बसे शहरों में से एक है।</p>

        <h3>6. अयोध्या (630 किमी)</h3>
        <p>भगवान राम की जन्मभूमि, अयोध्या ने राम मंदिर के साथ नई प्रमुखता प्राप्त की है।</p>

        <h3>पंकज टूर एंड ट्रेवल्स क्यों चुनें?</h3>
        <p>हमारे ड्राइवर तीर्थ यात्रा के महत्व को समझते हैं। वे मंदिर के समय, पार्किंग सुविधाओं और स्थानीय रीति-रिवाजों से परिचित हैं। आज ही अपनी पवित्र यात्रा की योजना बनाने के लिए हमसे संपर्क करें!</p>
      `,
    },
  },
  {
    id: 7,
    title: 'Corporate Travel Solutions',
    titleHindi: 'कॉर्पोरेट यात्रा समाधान',
    excerpt: 'How businesses can benefit from dedicated corporate car rental services for employee transportation and client meetings.',
    excerptHindi: 'कर्मचारी परिवहन और क्लाइंट मीटिंग के लिए समर्पित कॉर्पोरेट कार रेंटल सेवाओं से व्यवसाय कैसे लाभ उठा सकते हैं।',
    category: 'Travel Tips',
    categoryHindi: 'यात्रा टिप्स',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2023-12-15',
    readTime: '5 min',
    content: {
      en: `
        <h2>Streamline Your Business Travel</h2>
        <p>In today's fast-paced business environment, efficient transportation is crucial for maintaining productivity and projecting a professional image. Corporate car rental services offer businesses a reliable and cost-effective solution for their travel needs.</p>

        <h3>Why Corporate Car Rental?</h3>
        <p>Many businesses struggle with transportation logistics. Whether it's airport pickups for visiting clients, employee commutes, or inter-office travel, managing transportation can be time-consuming and expensive.</p>

        <h4>Key Benefits:</h4>
        <ul>
          <li><strong>Cost Efficiency:</strong> Predictable monthly expenses without the overhead of maintaining a fleet</li>
          <li><strong>Professional Image:</strong> Well-maintained vehicles and professional drivers create positive impressions</li>
          <li><strong>Time Savings:</strong> Employees can work during transit instead of focusing on driving</li>
          <li><strong>Flexibility:</strong> Scale services up or down based on business needs</li>
          <li><strong>Reliability:</strong> Guaranteed availability when you need it most</li>
        </ul>

        <h3>Corporate Travel Scenarios</h3>

        <h4>1. Airport Transfers</h4>
        <p>First impressions matter. When clients or business partners arrive at the airport, a professional pickup service sets the right tone for the business relationship.</p>
        <ul>
          <li>Flight tracking to accommodate delays</li>
          <li>Meet and greet services with name boards</li>
          <li>Comfortable vehicles for tired travelers</li>
          <li>Reliable drop-offs for departures</li>
        </ul>

        <h4>2. Employee Transportation</h4>
        <p>Regular employee transportation offers numerous advantages:</p>
        <ul>
          <li>Reduced tardiness and improved punctuality</li>
          <li>Enhanced employee satisfaction and retention</li>
          <li>Safe transportation for late-night shifts</li>
          <li>Cost savings compared to individual reimbursements</li>
        </ul>

        <h4>3. Client Meetings and Site Visits</h4>
        <p>Impress clients with seamless transportation arrangements:</p>
        <ul>
          <li>Door-to-door service for important meetings</li>
          <li>Multiple location visits in a single day</li>
          <li>Professional vehicles reflecting your company's standards</li>
          <li>Knowledgeable drivers familiar with business districts</li>
        </ul>

        <h4>4. Conference and Event Transportation</h4>
        <p>For corporate events, seminars, and conferences:</p>
        <ul>
          <li>Group transportation coordination</li>
          <li>Multiple vehicle options from sedans to tempo travellers</li>
          <li>On-time arrivals and departures</li>
          <li>Dedicated contact for real-time coordination</li>
        </ul>

        <h3>Our Corporate Services</h3>
        <p>At Pankaj Tour and Travels, we understand the unique needs of corporate clients:</p>

        <h4>Dedicated Account Management</h4>
        <p>A single point of contact for all your transportation needs. Quick response times and personalized service ensure smooth operations.</p>

        <h4>Flexible Billing Options</h4>
        <ul>
          <li>Monthly billing for regular services</li>
          <li>Per-trip billing for occasional needs</li>
          <li>Customized packages based on usage patterns</li>
          <li>Detailed invoicing for expense tracking</li>
        </ul>

        <h4>Quality Fleet</h4>
        <p>Our corporate fleet includes:</p>
        <ul>
          <li><strong>Sedan (Dzire):</strong> Perfect for individual executive travel</li>
          <li><strong>SUV (Innova Crysta):</strong> Ideal for small groups and VIP transport</li>
          <li><strong>MPV (Ertiga):</strong> Suitable for team outings and airport groups</li>
          <li><strong>Tempo Traveller:</strong> For larger groups and corporate events</li>
        </ul>

        <h4>Professional Drivers</h4>
        <p>Our drivers are:</p>
        <ul>
          <li>Background verified and professionally trained</li>
          <li>Familiar with corporate etiquette and confidentiality</li>
          <li>Knowledgeable about Delhi NCR routes and traffic patterns</li>
          <li>Available 24/7 for urgent requirements</li>
        </ul>

        <h3>Getting Started</h3>
        <p>Setting up corporate travel services is simple:</p>
        <ol>
          <li>Contact us to discuss your requirements</li>
          <li>Receive a customized proposal</li>
          <li>Agree on terms and service levels</li>
          <li>Start using our services with a dedicated contact</li>
        </ol>

        <h3>Contact Us</h3>
        <p>Let Pankaj Tour and Travels be your trusted corporate travel partner. We offer competitive rates, reliable service, and the professionalism your business deserves.</p>

        <p>Reach out today for a customized corporate travel solution!</p>
      `,
      hi: `
        <h2>अपनी व्यावसायिक यात्रा को सुव्यवस्थित करें</h2>
        <p>आज के तेज-तर्रार व्यावसायिक वातावरण में, उत्पादकता बनाए रखने और पेशेवर छवि पेश करने के लिए कुशल परिवहन महत्वपूर्ण है।</p>

        <h3>कॉर्पोरेट कार रेंटल क्यों?</h3>
        <p>कई व्यवसाय परिवहन लॉजिस्टिक्स के साथ संघर्ष करते हैं। चाहे वह आने वाले ग्राहकों के लिए एयरपोर्ट पिकअप हो, कर्मचारी आवागमन हो, या अंतर-कार्यालय यात्रा हो।</p>

        <h4>मुख्य लाभ:</h4>
        <ul>
          <li><strong>लागत दक्षता:</strong> बेड़े को बनाए रखने के ओवरहेड के बिना पूर्वानुमानित मासिक खर्च</li>
          <li><strong>पेशेवर छवि:</strong> अच्छी तरह से रखे गए वाहन और पेशेवर ड्राइवर सकारात्मक प्रभाव बनाते हैं</li>
          <li><strong>समय की बचत:</strong> कर्मचारी ड्राइविंग पर ध्यान केंद्रित करने के बजाय पारगमन के दौरान काम कर सकते हैं</li>
          <li><strong>लचीलापन:</strong> व्यावसायिक जरूरतों के आधार पर सेवाओं को बढ़ाएं या घटाएं</li>
        </ul>

        <h3>कॉर्पोरेट यात्रा परिदृश्य</h3>

        <h4>1. एयरपोर्ट ट्रांसफर</h4>
        <p>पहली छाप मायने रखती है। जब ग्राहक या व्यावसायिक साझेदार एयरपोर्ट पर पहुंचते हैं, तो एक पेशेवर पिकअप सेवा व्यावसायिक संबंध के लिए सही स्वर सेट करती है।</p>

        <h4>2. कर्मचारी परिवहन</h4>
        <p>नियमित कर्मचारी परिवहन कई फायदे प्रदान करता है:</p>
        <ul>
          <li>देरी में कमी और बेहतर समय पाबंदी</li>
          <li>बढ़ी हुई कर्मचारी संतुष्टि</li>
          <li>देर रात की पाली के लिए सुरक्षित परिवहन</li>
        </ul>

        <h4>3. क्लाइंट मीटिंग और साइट विजिट</h4>
        <p>निर्बाध परिवहन व्यवस्था के साथ ग्राहकों को प्रभावित करें।</p>

        <h4>4. कॉन्फ्रेंस और इवेंट परिवहन</h4>
        <p>कॉर्पोरेट इवेंट्स, सेमिनार और कॉन्फ्रेंस के लिए समूह परिवहन समन्वय।</p>

        <h3>हमारी कॉर्पोरेट सेवाएं</h3>
        <p>पंकज टूर एंड ट्रेवल्स में, हम कॉर्पोरेट ग्राहकों की अनूठी जरूरतों को समझते हैं:</p>

        <h4>समर्पित खाता प्रबंधन</h4>
        <p>आपकी सभी परिवहन आवश्यकताओं के लिए संपर्क का एक बिंदु।</p>

        <h4>गुणवत्ता बेड़ा</h4>
        <ul>
          <li><strong>सेडान (डिजायर):</strong> व्यक्तिगत कार्यकारी यात्रा के लिए</li>
          <li><strong>एसयूवी (इनोवा क्रिस्टा):</strong> छोटे समूहों और वीआईपी परिवहन के लिए</li>
          <li><strong>एमपीवी (अर्टिगा):</strong> टीम आउटिंग के लिए</li>
          <li><strong>टेम्पो ट्रैवलर:</strong> बड़े समूहों के लिए</li>
        </ul>

        <h3>हमसे संपर्क करें</h3>
        <p>पंकज टूर एंड ट्रेवल्स को अपना विश्वसनीय कॉर्पोरेट यात्रा साझेदार बनने दें। कस्टमाइज्ड कॉर्पोरेट ट्रैवल सॉल्यूशन के लिए आज ही संपर्क करें!</p>
      `,
    },
  },
];

const allPosts = [...BLOG_POSTS, ...additionalPosts];

const categories = [
  { en: 'All', hi: 'सभी' },
  { en: 'Destinations', hi: 'गंतव्य' },
  { en: 'Travel Tips', hi: 'यात्रा टिप्स' },
  { en: 'Travel Guide', hi: 'यात्रा गाइड' },
];

export default function Blog() {
  const { t, isHindi } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState<typeof allPosts[0] | null>(null);

  useSEO({
    ...SEO_DATA.blog,
    canonicalPath: '/blog',
    structuredData: generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ]),
  });

  const filteredPosts =
    activeCategory === 'All'
      ? allPosts
      : allPosts.filter((post) => post.category === activeCategory);

  return (
    <>
      <PageHero
        titleKey="navBlog"
        subtitleKey="blogSubtitle"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.en}
                onClick={() => setActiveCategory(category.en)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category.en
                    ? 'bg-gold-500 text-black'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {isHindi ? category.hi : category.en}
              </button>
            ))}
          </div>

          {selectedPost ? (
            <div className="max-w-4xl mx-auto">
              <button
                onClick={() => setSelectedPost(null)}
                className="mb-6 text-gold-500 hover:text-gold-600 flex items-center gap-2"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
                {isHindi ? 'सभी पोस्ट पर वापस जाएं' : 'Back to all posts'}
              </button>
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-[400px] object-cover rounded-2xl mb-8"
              />
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(selectedPost.date).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {selectedPost.readTime}
                </span>
                <span className="flex items-center gap-1">
                  <Tag className="w-4 h-4" />
                  {isHindi ? selectedPost.categoryHindi : selectedPost.category}
                </span>
              </div>
              <h1 className="heading-lg text-gray-900 mb-6">
                {isHindi ? selectedPost.titleHindi : selectedPost.title}
              </h1>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 text-lg leading-relaxed">
                  {isHindi ? selectedPost.excerptHindi : selectedPost.excerpt}
                </p>
                {(selectedPost as any).content && (
                  <div
                    className="mt-8"
                    dangerouslySetInnerHTML={{
                      __html: isHindi
                        ? (selectedPost as any).content.hi
                        : (selectedPost as any).content.en,
                    }}
                  />
                )}
              </div>
            </div>
          ) : (
            <>
              {filteredPosts[0] && (
                <div
                  className="mb-12 cursor-pointer group"
                  onClick={() => setSelectedPost(filteredPosts[0])}
                >
                  <div className="grid md:grid-cols-2 gap-8 items-center bg-gray-50 rounded-2xl overflow-hidden">
                    <div className="relative h-[400px] overflow-hidden">
                      <img
                        src={filteredPosts[0].image}
                        alt={filteredPosts[0].title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-8">
                      <span className="px-3 py-1 bg-gold-500 rounded-full text-xs font-semibold text-black">
                        {isHindi ? filteredPosts[0].categoryHindi : filteredPosts[0].category}
                      </span>
                      <h2 className="heading-md text-gray-900 mt-4 mb-4 group-hover:text-gold-600 transition-colors">
                        {isHindi ? filteredPosts[0].titleHindi : filteredPosts[0].title}
                      </h2>
                      <p className="text-gray-600 mb-6">
                        {isHindi ? filteredPosts[0].excerptHindi : filteredPosts[0].excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(filteredPosts[0].date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {filteredPosts[0].readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.slice(1).map((post) => (
                  <div
                    key={post.id}
                    className="card-premium group cursor-pointer"
                    onClick={() => setSelectedPost(post)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-gold-500 px-3 py-1 rounded-full text-xs font-semibold text-black">
                        {isHindi ? post.categoryHindi : post.category}
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(post.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-gold-600 transition-colors line-clamp-2">
                        {isHindi ? post.titleHindi : post.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {isHindi ? post.excerptHindi : post.excerpt}
                      </p>
                      <div className="mt-4 flex items-center gap-1 text-gold-500 text-sm font-medium">
                        {t('readMore')}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
