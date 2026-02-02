export const COMPANY_INFO = {
  name: 'Pankaj Tour and Travels',
  nameHindi: 'पंकज टूर एंड ट्रेवल्स',
  address: 'A 1/13 Baba Faridpuri, West Patel Nagar, Delhi 110008',
  addressHindi: 'ए 1/13 बाबा फरीदपुरी, वेस्ट पटेल नगर, दिल्ली 110008',
  primaryPhone: '+91 9871293944',
  secondaryPhone: '+91 9682445000',
  whatsapp: '+91 9871293944',
  email: '9871293944anjali@gmail.com',
  owner: 'Pankaj Kumar Sonkar',
  ownerHindi: 'पंकज कुमार सोनकर',
  since: 2019,
  googleMapsUrl: 'https://maps.app.goo.gl/r5gUimn5ihWApiwK8',
  googleBusinessUrl: 'https://share.google/Frr8c1PD0vweD8f2u',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5677!2d77.169728!3d28.654939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03c47c357b39%3A0xd0e6caf97c91933!2sPankaj%20tour%20and%20travels!5e0!3m2!1sen!2sin!4v1234567890',
};

export const VEHICLES = [
  {
    id: 'dzire',
    name: 'Maruti Dzire',
    nameHindi: 'मारुति डिजायर',
    type: 'Sedan',
    seats: 4,
    bags: 2,
    ac: true,
    image: '/images/fleet/dzire.webp',
    idealFor: ['Airport Transfer', 'Local Travel', 'Business Trips'],
    idealForHindi: ['एयरपोर्ट ट्रांसफर', 'स्थानीय यात्रा', 'व्यापारिक यात्रा'],
  },
  {
    id: 'ertiga',
    name: 'Maruti Ertiga',
    nameHindi: 'मारुति अर्टिगा',
    type: 'MPV',
    seats: 7,
    bags: 3,
    ac: true,
    image: '/images/fleet/ertiga.jpg',
    idealFor: ['Family Trips', 'Outstation', 'Group Travel'],
    idealForHindi: ['पारिवारिक यात्रा', 'आउटस्टेशन', 'समूह यात्रा'],
  },
  {
    id: 'innova',
    name: 'Toyota Innova Crysta',
    nameHindi: 'टोयोटा इनोवा क्रिस्टा',
    type: 'Premium SUV',
    seats: 7,
    bags: 4,
    ac: true,
    image: '/images/fleet/innvoa-crysta.jpg',
    idealFor: ['Corporate Travel', 'VIP Service', 'Long Distance'],
    idealForHindi: ['कॉर्पोरेट यात्रा', 'वीआईपी सेवा', 'लंबी दूरी'],
  },
  {
    id: 'tempo',
    name: 'Tempo Traveller',
    nameHindi: 'टेम्पो ट्रैवलर',
    type: 'Tempo',
    seats: 17,
    bags: 10,
    ac: true,
    image: '/images/fleet/tempo-traveller.jpg',
    idealFor: ['Group Tours', 'Pilgrimage', 'Family Outings'],
    idealForHindi: ['समूह यात्रा', 'तीर्थ यात्रा', 'पारिवारिक आउटिंग'],
  },
];

export const POPULAR_ROUTES = [
  { from: 'Delhi', to: 'Agra', distance: 233, duration: '3-4', key: 'delhiToAgra' },
  { from: 'Delhi', to: 'Jaipur', distance: 281, duration: '4-5', key: 'delhiToJaipur' },
  { from: 'Delhi', to: 'Manali', distance: 537, duration: '10-12', key: 'delhiToManali' },
  { from: 'Delhi', to: 'Rishikesh', distance: 243, duration: '5-6', key: 'delhiToRishikesh' },
  { from: 'Delhi', to: 'Haridwar', distance: 225, duration: '4-5', key: 'delhiToHaridwar' },
  { from: 'Delhi', to: 'Chandigarh', distance: 243, duration: '4-5', key: 'delhiToChandigarh' },
  { from: 'Delhi', to: 'Mathura', distance: 183, duration: '3-4', key: 'delhiToMathura' },
  { from: 'Delhi', to: 'Amritsar', distance: 450, duration: '7-8', key: 'delhiToAmritsar' },
];

export const SERVICES = [
  {
    id: 'airport',
    icon: 'Plane',
    key: 'airportTransfer',
    descKey: 'airportTransferDesc',
  },
  {
    id: 'outstation',
    icon: 'MapPin',
    key: 'outstationTrips',
    descKey: 'outstationTripsDesc',
  },
  {
    id: 'corporate',
    icon: 'Building2',
    key: 'corporateRental',
    descKey: 'corporateRentalDesc',
  },
  {
    id: 'wedding',
    icon: 'Heart',
    key: 'weddingEvents',
    descKey: 'weddingEventsDesc',
  },
  {
    id: 'local',
    icon: 'Clock',
    key: 'localPackages',
    descKey: 'localPackagesDesc',
  },
  {
    id: 'hourly',
    icon: 'Timer',
    key: 'hourlyRental',
    descKey: 'hourlyRentalDesc',
  },
  {
    id: 'railway',
    icon: 'Train',
    key: 'railwayTransfer',
    descKey: 'railwayTransferDesc',
  },
];

export const STATS = [
  { value: 6, suffix: '+', key: 'yearsExperience' },
  { value: 5000, suffix: '+', key: 'happyCustomers' },
  { value: 25000, suffix: '+', key: 'tripsCompleted' },
  { value: 100, suffix: '+', key: 'citiesCovered' },
];

export const FEATURES = [
  { icon: 'Clock', titleKey: 'feature1Title', descKey: 'feature1Desc' },
  { icon: 'UserCheck', titleKey: 'feature2Title', descKey: 'feature2Desc' },
  { icon: 'Sparkles', titleKey: 'feature3Title', descKey: 'feature3Desc' },
  { icon: 'BadgeCheck', titleKey: 'feature4Title', descKey: 'feature4Desc' },
  { icon: 'MapPin', titleKey: 'feature5Title', descKey: 'feature5Desc' },
  { icon: 'CreditCard', titleKey: 'feature6Title', descKey: 'feature6Desc' },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Vrishal Govale',
    nameHindi: 'वृषाल गोवाले',
    location: 'Noida',
    locationHindi: 'नोएडा',
    rating: 5,
    text: 'Pankaj ji is an amazing driver. We had a tour with him for 2 days from Noida to Nainital. He makes sure that the passenger doesn\'t get bored throughout the journey. His cab is well maintained too. I would highly recommend his services! Looking forward to the next trip soon.',
    textHindi: 'पंकज जी एक शानदार ड्राइवर हैं। हमने उनके साथ नोएडा से नैनीताल 2 दिन की यात्रा की। वे सुनिश्चित करते हैं कि यात्री पूरी यात्रा में बोर न हो। उनकी कैब भी अच्छी तरह से रखी गई है। मैं उनकी सेवाओं की अत्यधिक अनुशंसा करता हूं!',
    image: '/images/reviewers-male/irm3.jpg',
    service: 'Outstation Trip',
    serviceHindi: 'आउटस्टेशन यात्रा',
  },
  {
    id: 2,
    name: 'Patel Shubham',
    nameHindi: 'पटेल शुभम',
    location: 'Nainital',
    locationHindi: 'नैनीताल',
    rating: 5,
    text: 'We travelled around Nainital with Bharat Booking Drive provided cab during September 2024. Our cab driver Pankaj Kumar was an excellent safe driver, very professional, kind, gentle and always helpful with a smile. We strongly recommend to travel North India with them. Thank you for everything.',
    textHindi: 'हमने सितंबर 2024 में भारत बुकिंग ड्राइव द्वारा प्रदान की गई कैब से नैनीताल की यात्रा की। हमारे कैब ड्राइवर पंकज कुमार एक उत्कृष्ट सुरक्षित ड्राइवर थे, बहुत पेशेवर, दयालु और हमेशा मुस्कान के साथ मददगार। उनके साथ उत्तर भारत की यात्रा की अत्यधिक अनुशंसा करते हैं।',
    image: '/images/reviewers-male/irm4.jpg',
    service: 'Hill Station Trip',
    serviceHindi: 'हिल स्टेशन यात्रा',
  },
  {
    id: 3,
    name: 'Shashi Kumar Singh',
    nameHindi: 'शशि कुमार सिंह',
    location: 'Delhi',
    locationHindi: 'दिल्ली',
    rating: 5,
    text: 'He is a very nice person and his service and nature is very good. He is a very helpful person who goes above and beyond to ensure a comfortable journey. The vehicle was clean and he was always punctual for pickups. Highly satisfied with the experience.',
    textHindi: 'वे बहुत अच्छे व्यक्ति हैं और उनकी सेवा और स्वभाव बहुत अच्छा है। वे बहुत मददगार व्यक्ति हैं जो आरामदायक यात्रा सुनिश्चित करने के लिए अतिरिक्त प्रयास करते हैं। वाहन साफ था और वे हमेशा पिकअप के लिए समय पर थे।',
    image: '/images/reviewers-male/irm5.jpg',
    service: 'Local Travel',
    serviceHindi: 'स्थानीय यात्रा',
  },
  {
    id: 4,
    name: 'Roop Singh',
    nameHindi: 'रूप सिंह',
    location: 'Delhi',
    locationHindi: 'दिल्ली',
    rating: 5,
    text: 'Very good service for outstation travels. The booking process was smooth and the driver was experienced with long distance routes. The car was comfortable for the entire journey and pricing was transparent with no hidden charges. Will definitely use again.',
    textHindi: 'आउटस्टेशन यात्राओं के लिए बहुत अच्छी सेवा। बुकिंग प्रक्रिया आसान थी और ड्राइवर लंबी दूरी के मार्गों में अनुभवी था। पूरी यात्रा में कार आरामदायक थी और कीमत पारदर्शी थी। निश्चित रूप से फिर से उपयोग करूंगा।',
    image: '/images/reviewers-male/irm7.jpg',
    service: 'Outstation Trip',
    serviceHindi: 'आउटस्टेशन यात्रा',
  },
  {
    id: 5,
    name: 'Yogita',
    nameHindi: 'योगिता',
    location: 'Noida',
    locationHindi: 'नोएडा',
    rating: 5,
    text: 'Good drivers with excellent driving skills who provide outstanding service to their passengers. The entire experience from booking to drop-off was seamless. The driver was courteous and made sure we reached our destination safely and on time.',
    textHindi: 'अच्छे ड्राइवर जिनके पास उत्कृष्ट ड्राइविंग कौशल है और जो अपने यात्रियों को बेहतरीन सेवा प्रदान करते हैं। बुकिंग से लेकर ड्रॉप-ऑफ तक पूरा अनुभव शानदार था। ड्राइवर विनम्र था और सुनिश्चित किया कि हम सुरक्षित और समय पर पहुंचें।',
    image: '/images/reviewers-female/irf1.jpg',
    service: 'Local Package',
    serviceHindi: 'लोकल पैकेज',
  },
  {
    id: 6,
    name: 'Sachin Maurya',
    nameHindi: 'सचिन मौर्य',
    location: 'Delhi',
    locationHindi: 'दिल्ली',
    rating: 5,
    text: 'Best services and comfortable ride. The car was clean and well-maintained, and the driver was professional throughout the journey. Quick response to booking requests and very reasonable pricing. Highly recommend for anyone looking for reliable cab services.',
    textHindi: 'सर्वश्रेष्ठ सेवाएं और आरामदायक सवारी। कार साफ और अच्छी तरह से रखी गई थी, और ड्राइवर पूरी यात्रा में पेशेवर था। बुकिंग अनुरोधों पर त्वरित प्रतिक्रिया और बहुत उचित मूल्य। विश्वसनीय कैब सेवाओं की तलाश में किसी के लिए भी अत्यधिक अनुशंसित।',
    image: '/images/reviewers-male/irm8.jpg',
    service: 'Local Travel',
    serviceHindi: 'स्थानीय यात्रा',
  },
];

export const COVERAGE_AREAS = {
  local: ['Delhi', 'Noida', 'Gurgaon', 'Faridabad', 'Ghaziabad', 'Greater Noida'],
  localHindi: ['दिल्ली', 'नोएडा', 'गुरुग्राम', 'फरीदाबाद', 'गाजियाबाद', 'ग्रेटर नोएडा'],
  outstation: {
    rajasthan: ['Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Pushkar', 'Ajmer'],
    uttarakhand: ['Rishikesh', 'Haridwar', 'Dehradun', 'Mussoorie', 'Nainital', 'Jim Corbett'],
    himachal: ['Manali', 'Shimla', 'Dharamshala', 'Dalhousie', 'Kasol', 'Kullu'],
    punjab: ['Amritsar', 'Chandigarh', 'Ludhiana', 'Jalandhar'],
    up: ['Agra', 'Mathura', 'Vrindavan', 'Lucknow', 'Varanasi', 'Ayodhya'],
  },
};

export const BLOG_POSTS = [
  {
    id: 1,
    title: 'Top 10 Weekend Getaways from Delhi',
    titleHindi: 'दिल्ली से शीर्ष 10 वीकेंड गेटअवे',
    excerpt: 'Discover the best weekend destinations near Delhi for a quick escape from the city hustle.',
    excerptHindi: 'शहर की भागदौड़ से जल्दी राहत पाने के लिए दिल्ली के पास सर्वश्रेष्ठ वीकेंड गंतव्यों की खोज करें।',
    category: 'Destinations',
    categoryHindi: 'गंतव्य',
    image: 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-01-15',
    readTime: '5 min',
    content: {
      en: `
        <h2>Escape the City Rush</h2>
        <p>Delhi's fast-paced life can be exhausting, and sometimes you just need a quick escape. Fortunately, there are numerous beautiful destinations within driving distance that offer the perfect weekend retreat. Here are our top 10 picks:</p>

        <h3>1. Rishikesh (230 km)</h3>
        <p>Known as the "Yoga Capital of the World," Rishikesh offers spiritual tranquility along the banks of the Ganges. Perfect for adventure enthusiasts with activities like river rafting, bungee jumping, and camping. The evening Ganga Aarti at Triveni Ghat is a must-experience.</p>

        <h3>2. Jaipur (280 km)</h3>
        <p>The Pink City is a treasure trove of history and culture. Visit the magnificent Amber Fort, explore the City Palace, and shop for traditional Rajasthani crafts in the colorful bazaars. The vibrant nightlife and delicious local cuisine make it a complete package.</p>

        <h3>3. Agra (230 km)</h3>
        <p>Home to the iconic Taj Mahal, Agra is a must-visit destination. Beyond the Taj, explore Agra Fort and the abandoned city of Fatehpur Sikri. Don't miss trying the famous Agra petha and Mughlai cuisine.</p>

        <h3>4. Mussoorie (290 km)</h3>
        <p>The "Queen of Hills" offers breathtaking views of the Himalayas and pleasant weather year-round. Walk along the Mall Road, visit Kempty Falls, and enjoy panoramic views from Gun Hill.</p>

        <h3>5. Nainital (300 km)</h3>
        <p>This charming hill station built around a pristine lake is perfect for nature lovers. Take a boat ride on Naini Lake, visit the Naina Devi Temple, and enjoy the scenic beauty from Snow View Point.</p>

        <h3>6. Jim Corbett National Park (260 km)</h3>
        <p>India's oldest national park is a paradise for wildlife enthusiasts. Spot tigers, elephants, and diverse bird species on jungle safaris. Stay at forest lodges for an immersive experience.</p>

        <h3>7. Mathura-Vrindavan (180 km)</h3>
        <p>The birthplace of Lord Krishna, these twin cities offer a deeply spiritual experience. Visit ancient temples, witness the enchanting aarti ceremonies, and savor the delicious local sweets.</p>

        <h3>8. Neemrana (120 km)</h3>
        <p>Perfect for a quick heritage getaway, Neemrana Fort Palace offers a luxurious experience with stunning architecture. Enjoy zip-lining across the fort walls and explore vintage car museums.</p>

        <h3>9. Haridwar (200 km)</h3>
        <p>One of the holiest cities in India, Haridwar offers a spiritual retreat with its ghats and temples. The evening Ganga Aarti at Har Ki Pauri is a mesmerizing experience that draws thousands of devotees.</p>

        <h3>10. Bharatpur (180 km)</h3>
        <p>Home to the famous Keoladeo National Park, a UNESCO World Heritage Site, Bharatpur is a birdwatcher's paradise. Winter months bring migratory birds from across the globe.</p>

        <h3>Planning Your Weekend Getaway</h3>
        <p>When planning your trip, consider the season and expected weather conditions. Book your vehicle in advance, especially during peak tourist seasons. Our fleet of comfortable cars ensures a safe and enjoyable journey to any of these destinations.</p>

        <p>Contact Pankaj Tour and Travels for customized packages and the best rates for your weekend adventure!</p>
      `,
      hi: `
        <h2>शहर की भागदौड़ से बचें</h2>
        <p>दिल्ली की तेज़-तर्रार ज़िंदगी थकाऊ हो सकती है, और कभी-कभी आपको बस एक त्वरित पलायन की ज़रूरत होती है। सौभाग्य से, ड्राइविंग दूरी के भीतर कई खूबसूरत गंतव्य हैं जो सही वीकेंड रिट्रीट प्रदान करते हैं। यहां हमारे शीर्ष 10 पिक्स हैं:</p>

        <h3>1. ऋषिकेश (230 किमी)</h3>
        <p>"विश्व की योग राजधानी" के रूप में जाना जाने वाला, ऋषिकेश गंगा के तट पर आध्यात्मिक शांति प्रदान करता है। रिवर राफ्टिंग, बंजी जंपिंग और कैम्पिंग जैसी गतिविधियों के साथ साहसिक उत्साही लोगों के लिए बिल्कुल सही। त्रिवेणी घाट पर शाम की गंगा आरती एक ज़रूरी अनुभव है।</p>

        <h3>2. जयपुर (280 किमी)</h3>
        <p>गुलाबी शहर इतिहास और संस्कृति का खजाना है। शानदार आमेर किले का दौरा करें, सिटी पैलेस का अन्वेषण करें, और रंगीन बाज़ारों में पारंपरिक राजस्थानी शिल्प की खरीदारी करें।</p>

        <h3>3. आगरा (230 किमी)</h3>
        <p>प्रतिष्ठित ताज महल का घर, आगरा एक अवश्य देखने योग्य गंतव्य है। ताज के अलावा, आगरा किला और फतेहपुर सीकरी के परित्यक्त शहर का अन्वेषण करें। प्रसिद्ध आगरा पेठा और मुगलई व्यंजन ज़रूर आज़माएं।</p>

        <h3>4. मसूरी (290 किमी)</h3>
        <p>"पहाड़ों की रानी" हिमालय के लुभावने दृश्य और साल भर सुखद मौसम प्रदान करती है। माल रोड पर टहलें, केम्प्टी फॉल्स देखें, और गन हिल से मनोरम दृश्यों का आनंद लें।</p>

        <h3>5. नैनीताल (300 किमी)</h3>
        <p>एक प्राचीन झील के चारों ओर बना यह आकर्षक हिल स्टेशन प्रकृति प्रेमियों के लिए बिल्कुल सही है। नैनी झील पर नाव की सवारी करें, नैना देवी मंदिर जाएं, और स्नो व्यू पॉइंट से प्राकृतिक सौंदर्य का आनंद लें।</p>

        <h3>6. जिम कॉर्बेट राष्ट्रीय उद्यान (260 किमी)</h3>
        <p>भारत का सबसे पुराना राष्ट्रीय उद्यान वन्यजीव उत्साही लोगों के लिए स्वर्ग है। जंगल सफारी पर बाघों, हाथियों और विविध पक्षी प्रजातियों को देखें।</p>

        <h3>7. मथुरा-वृंदावन (180 किमी)</h3>
        <p>भगवान कृष्ण की जन्मभूमि, ये जुड़वां शहर गहरा आध्यात्मिक अनुभव प्रदान करते हैं। प्राचीन मंदिरों का दौरा करें, मंत्रमुग्ध करने वाली आरती समारोहों को देखें।</p>

        <h3>8. नीमराणा (120 किमी)</h3>
        <p>त्वरित विरासत पलायन के लिए बिल्कुल सही, नीमराणा किला महल शानदार वास्तुकला के साथ एक शानदार अनुभव प्रदान करता है।</p>

        <h3>9. हरिद्वार (200 किमी)</h3>
        <p>भारत के सबसे पवित्र शहरों में से एक, हरिद्वार अपने घाटों और मंदिरों के साथ आध्यात्मिक वापसी प्रदान करता है। हर की पौड़ी पर शाम की गंगा आरती एक मंत्रमुग्ध करने वाला अनुभव है।</p>

        <h3>10. भरतपुर (180 किमी)</h3>
        <p>प्रसिद्ध केवलादेव राष्ट्रीय उद्यान का घर, एक यूनेस्को विश्व धरोहर स्थल, भरतपुर पक्षी प्रेमियों के लिए स्वर्ग है।</p>

        <p>अपने वीकेंड एडवेंचर के लिए कस्टमाइज्ड पैकेज और सर्वोत्तम दरों के लिए पंकज टूर एंड ट्रेवल्स से संपर्क करें!</p>
      `,
    },
  },
  {
    id: 2,
    title: 'Essential Tips for Safe Road Trips',
    titleHindi: 'सुरक्षित सड़क यात्रा के लिए आवश्यक टिप्स',
    excerpt: 'Planning a road trip? Here are essential safety tips to ensure a smooth journey.',
    excerptHindi: 'रोड ट्रिप की योजना बना रहे हैं? यहां सुचारू यात्रा सुनिश्चित करने के लिए आवश्यक सुरक्षा टिप्स हैं।',
    category: 'Travel Tips',
    categoryHindi: 'यात्रा टिप्स',
    image: 'https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-01-10',
    readTime: '4 min',
    content: {
      en: `
        <h2>Stay Safe on the Road</h2>
        <p>Road trips are one of the most enjoyable ways to travel, offering flexibility and the freedom to explore at your own pace. However, safety should always be your top priority. Here are essential tips to ensure a safe and memorable journey.</p>

        <h3>Before You Start</h3>
        <h4>1. Vehicle Inspection</h4>
        <p>Before hitting the road, ensure your vehicle is in top condition. Check the following:</p>
        <ul>
          <li>Tire pressure and tread depth</li>
          <li>Brake functionality</li>
          <li>Engine oil and coolant levels</li>
          <li>All lights and indicators</li>
          <li>Windshield wipers and washer fluid</li>
        </ul>

        <h4>2. Plan Your Route</h4>
        <p>Research your route thoroughly. Know the road conditions, petrol pump locations, and rest stops along the way. Download offline maps as backup in case of network issues.</p>

        <h4>3. Check Weather Conditions</h4>
        <p>Always check the weather forecast for your route. Avoid traveling during extreme weather conditions like heavy rains, fog, or storms. If you must travel, be extra cautious and reduce your speed.</p>

        <h3>During the Journey</h3>
        <h4>4. Take Regular Breaks</h4>
        <p>Long drives can be exhausting. Take a break every 2-3 hours to stretch, hydrate, and refresh yourself. Fatigue is a major cause of road accidents, so never push yourself beyond your limits.</p>

        <h4>5. Stay Hydrated and Fed</h4>
        <p>Keep water bottles and healthy snacks in the car. Avoid heavy meals that can make you drowsy. Light snacks like fruits, nuts, and sandwiches are ideal for road trips.</p>

        <h4>6. Follow Traffic Rules</h4>
        <p>Always adhere to speed limits and traffic regulations. Use indicators while changing lanes, maintain safe following distance, and never overtake on blind curves.</p>

        <h4>7. Avoid Night Driving</h4>
        <p>If possible, plan your journey during daylight hours. Night driving on unfamiliar roads, especially on highways, can be risky due to reduced visibility and the possibility of encountering sleepy drivers.</p>

        <h3>Emergency Preparedness</h3>
        <h4>8. Emergency Kit</h4>
        <p>Always carry an emergency kit containing:</p>
        <ul>
          <li>First aid supplies</li>
          <li>Flashlight with extra batteries</li>
          <li>Basic tools and spare tire</li>
          <li>Jump cables</li>
          <li>Emergency contact numbers</li>
        </ul>

        <h4>9. Stay Connected</h4>
        <p>Keep your phone fully charged and share your travel itinerary with family members. Carry a car charger and consider having a power bank as backup.</p>

        <h4>10. Travel Insurance</h4>
        <p>Consider getting travel insurance that covers road trips. It provides peace of mind and financial protection in case of unforeseen circumstances.</p>

        <h3>Why Choose Professional Cab Services?</h3>
        <p>While self-driving can be adventurous, hiring a professional driver offers significant advantages:</p>
        <ul>
          <li>Experienced drivers who know the routes well</li>
          <li>Well-maintained vehicles with regular safety checks</li>
          <li>Freedom to relax and enjoy the journey</li>
          <li>No fatigue-related driving risks</li>
        </ul>

        <p>At Pankaj Tour and Travels, our professional drivers are trained to prioritize your safety. Book your next road trip with us for a worry-free travel experience!</p>
      `,
      hi: `
        <h2>सड़क पर सुरक्षित रहें</h2>
        <p>रोड ट्रिप यात्रा करने के सबसे आनंददायक तरीकों में से एक है, जो लचीलापन और अपनी गति से अन्वेषण करने की स्वतंत्रता प्रदान करती है। हालांकि, सुरक्षा हमेशा आपकी सर्वोच्च प्राथमिकता होनी चाहिए।</p>

        <h3>शुरू करने से पहले</h3>
        <h4>1. वाहन निरीक्षण</h4>
        <p>सड़क पर निकलने से पहले, सुनिश्चित करें कि आपका वाहन शीर्ष स्थिति में है। निम्नलिखित जांचें:</p>
        <ul>
          <li>टायर का दबाव और ट्रेड की गहराई</li>
          <li>ब्रेक कार्यक्षमता</li>
          <li>इंजन ऑयल और कूलेंट स्तर</li>
          <li>सभी लाइट्स और इंडिकेटर</li>
          <li>विंडशील्ड वाइपर और वॉशर फ्लूइड</li>
        </ul>

        <h4>2. अपने मार्ग की योजना बनाएं</h4>
        <p>अपने मार्ग पर पूरी तरह से शोध करें। सड़क की स्थिति, पेट्रोल पंप के स्थान और रास्ते में आराम स्थल जानें। नेटवर्क समस्याओं के मामले में बैकअप के रूप में ऑफलाइन मैप्स डाउनलोड करें।</p>

        <h4>3. मौसम की स्थिति जांचें</h4>
        <p>हमेशा अपने मार्ग के लिए मौसम पूर्वानुमान जांचें। भारी बारिश, कोहरे या तूफान जैसी चरम मौसम स्थितियों के दौरान यात्रा करने से बचें।</p>

        <h3>यात्रा के दौरान</h3>
        <h4>4. नियमित ब्रेक लें</h4>
        <p>लंबी ड्राइव थकाऊ हो सकती है। हर 2-3 घंटे में स्ट्रेच, हाइड्रेट और खुद को तरोताजा करने के लिए ब्रेक लें। थकान सड़क दुर्घटनाओं का एक प्रमुख कारण है।</p>

        <h4>5. हाइड्रेटेड और फेड रहें</h4>
        <p>कार में पानी की बोतलें और स्वस्थ स्नैक्स रखें। भारी भोजन से बचें जो आपको सुस्त कर सकते हैं।</p>

        <h4>6. यातायात नियमों का पालन करें</h4>
        <p>हमेशा गति सीमा और यातायात नियमों का पालन करें। लेन बदलते समय इंडिकेटर का उपयोग करें, सुरक्षित दूरी बनाए रखें।</p>

        <h4>7. रात की ड्राइविंग से बचें</h4>
        <p>यदि संभव हो, तो अपनी यात्रा दिन के उजाले के घंटों के दौरान करें। अपरिचित सड़कों पर रात की ड्राइविंग जोखिम भरी हो सकती है।</p>

        <h3>आपातकालीन तैयारी</h3>
        <h4>8. आपातकालीन किट</h4>
        <p>हमेशा एक आपातकालीन किट रखें जिसमें शामिल हों: प्राथमिक चिकित्सा आपूर्ति, फ्लैशलाइट, बुनियादी उपकरण और स्पेयर टायर, जंप केबल्स।</p>

        <h4>9. जुड़े रहें</h4>
        <p>अपने फोन को पूरी तरह से चार्ज रखें और परिवार के सदस्यों के साथ अपनी यात्रा योजना साझा करें।</p>

        <h3>पेशेवर कैब सेवाएं क्यों चुनें?</h3>
        <p>पंकज टूर एंड ट्रेवल्स में, हमारे पेशेवर ड्राइवर आपकी सुरक्षा को प्राथमिकता देने के लिए प्रशिक्षित हैं। चिंता मुक्त यात्रा अनुभव के लिए हमारे साथ अपनी अगली रोड ट्रिप बुक करें!</p>
      `,
    },
  },
  {
    id: 3,
    title: 'Golden Triangle Tour: A Complete Guide',
    titleHindi: 'गोल्डन ट्रायंगल टूर: एक संपूर्ण गाइड',
    excerpt: 'Everything you need to know about the famous Delhi-Agra-Jaipur circuit.',
    excerptHindi: 'प्रसिद्ध दिल्ली-आगरा-जयपुर सर्किट के बारे में वह सब कुछ जो आपको जानना चाहिए।',
    category: 'Travel Guide',
    categoryHindi: 'यात्रा गाइड',
    image: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-01-05',
    readTime: '8 min',
    content: {
      en: `
        <h2>The Ultimate Golden Triangle Experience</h2>
        <p>The Golden Triangle tour is India's most popular tourist circuit, connecting three iconic cities: Delhi, Agra, and Jaipur. This journey offers a perfect blend of history, culture, and architectural marvels that showcase India's rich heritage.</p>

        <h3>Why the Golden Triangle?</h3>
        <p>Named for the triangular shape formed when connecting these three cities on a map, the Golden Triangle offers:</p>
        <ul>
          <li>UNESCO World Heritage Sites</li>
          <li>Mughal and Rajput architecture</li>
          <li>Rich cultural experiences</li>
          <li>Diverse culinary delights</li>
          <li>Vibrant local markets</li>
        </ul>

        <h3>Day 1-2: Delhi - The Capital City</h3>
        <p>Start your journey in Delhi, a city where ancient history meets modern infrastructure.</p>

        <h4>Must-Visit Places:</h4>
        <ul>
          <li><strong>Red Fort:</strong> The majestic Mughal fortress that served as the residence of emperors</li>
          <li><strong>Qutub Minar:</strong> The tallest brick minaret in the world</li>
          <li><strong>India Gate:</strong> The war memorial and iconic landmark</li>
          <li><strong>Humayun's Tomb:</strong> A UNESCO site and precursor to the Taj Mahal</li>
          <li><strong>Jama Masjid:</strong> One of India's largest mosques</li>
          <li><strong>Chandni Chowk:</strong> The bustling old Delhi market</li>
        </ul>

        <h3>Day 3: Delhi to Agra (230 km, 3-4 hours)</h3>
        <p>The journey from Delhi to Agra takes you through the Yamuna Expressway, one of India's finest highways.</p>

        <h4>Agra Highlights:</h4>
        <ul>
          <li><strong>Taj Mahal:</strong> The crown jewel of India, best visited at sunrise or sunset</li>
          <li><strong>Agra Fort:</strong> A massive red sandstone fort with stunning views of the Taj</li>
          <li><strong>Fatehpur Sikri:</strong> The abandoned Mughal capital with remarkable architecture</li>
          <li><strong>Mehtab Bagh:</strong> Gardens offering a unique perspective of the Taj Mahal</li>
        </ul>

        <h4>Pro Tips for Taj Mahal:</h4>
        <ul>
          <li>Visit early morning to avoid crowds and harsh sunlight</li>
          <li>Friday is closed for visitors (except for prayers)</li>
          <li>Sunrise and sunset offer the best lighting for photography</li>
          <li>Book tickets online to skip long queues</li>
        </ul>

        <h3>Day 4-5: Agra to Jaipur (240 km, 4-5 hours)</h3>
        <p>The route from Agra to Jaipur passes through the historic town of Fatehpur Sikri, making for an interesting stop.</p>

        <h4>Jaipur - The Pink City:</h4>
        <ul>
          <li><strong>Amber Fort:</strong> A stunning hilltop fortress with intricate mirror work</li>
          <li><strong>City Palace:</strong> A blend of Rajasthani and Mughal architecture</li>
          <li><strong>Hawa Mahal:</strong> The iconic "Palace of Winds" with 953 windows</li>
          <li><strong>Jantar Mantar:</strong> The world's largest stone astronomical observatory</li>
          <li><strong>Nahargarh Fort:</strong> Offers panoramic views of the city</li>
          <li><strong>Jal Mahal:</strong> The beautiful palace in the middle of Man Sagar Lake</li>
        </ul>

        <h4>Shopping in Jaipur:</h4>
        <p>Jaipur is famous for traditional crafts, textiles, and jewelry. Visit:</p>
        <ul>
          <li>Johari Bazaar for jewelry</li>
          <li>Bapu Bazaar for textiles and handicrafts</li>
          <li>Tripolia Bazaar for lacquer bangles</li>
        </ul>

        <h3>Day 6: Return to Delhi (280 km, 5-6 hours)</h3>
        <p>Complete the triangle by returning to Delhi, carrying memories of an unforgettable journey.</p>

        <h3>Best Time to Visit</h3>
        <p>The ideal time for the Golden Triangle tour is from October to March when the weather is pleasant and suitable for sightseeing. Avoid the summer months (April to June) due to extreme heat.</p>

        <h3>Travel Tips</h3>
        <ul>
          <li>Carry comfortable walking shoes for extensive sightseeing</li>
          <li>Keep yourself hydrated, especially during warmer months</li>
          <li>Hire a professional driver for a comfortable and informative journey</li>
          <li>Bargain while shopping in local markets</li>
          <li>Respect local customs and dress modestly at religious sites</li>
        </ul>

        <h3>Why Book with Pankaj Tour and Travels?</h3>
        <p>We offer customized Golden Triangle packages with experienced drivers who know every corner of these cities. Our comfortable vehicles ensure a relaxed journey, allowing you to focus on creating memories.</p>

        <p>Contact us today to plan your perfect Golden Triangle adventure!</p>
      `,
      hi: `
        <h2>परम गोल्डन ट्रायंगल अनुभव</h2>
        <p>गोल्डन ट्रायंगल टूर भारत का सबसे लोकप्रिय पर्यटक सर्किट है, जो तीन प्रतिष्ठित शहरों को जोड़ता है: दिल्ली, आगरा और जयपुर। यह यात्रा इतिहास, संस्कृति और स्थापत्य चमत्कारों का एक आदर्श मिश्रण प्रदान करती है।</p>

        <h3>गोल्डन ट्रायंगल क्यों?</h3>
        <p>मानचित्र पर इन तीन शहरों को जोड़ने पर बनने वाली त्रिकोणीय आकृति के नाम पर, गोल्डन ट्रायंगल प्रदान करता है:</p>
        <ul>
          <li>यूनेस्को विश्व धरोहर स्थल</li>
          <li>मुगल और राजपूत वास्तुकला</li>
          <li>समृद्ध सांस्कृतिक अनुभव</li>
          <li>विविध पाक व्यंजन</li>
        </ul>

        <h3>दिन 1-2: दिल्ली - राजधानी शहर</h3>
        <p>दिल्ली में अपनी यात्रा शुरू करें, एक ऐसा शहर जहां प्राचीन इतिहास आधुनिक बुनियादी ढांचे से मिलता है।</p>

        <h4>अवश्य देखने योग्य स्थान:</h4>
        <ul>
          <li><strong>लाल किला:</strong> भव्य मुगल किला</li>
          <li><strong>कुतुब मीनार:</strong> दुनिया की सबसे ऊंची ईंट की मीनार</li>
          <li><strong>इंडिया गेट:</strong> युद्ध स्मारक</li>
          <li><strong>हुमायूं का मकबरा:</strong> यूनेस्को स्थल</li>
          <li><strong>जामा मस्जिद:</strong> भारत की सबसे बड़ी मस्जिदों में से एक</li>
        </ul>

        <h3>दिन 3: दिल्ली से आगरा (230 किमी, 3-4 घंटे)</h3>
        <h4>आगरा हाइलाइट्स:</h4>
        <ul>
          <li><strong>ताज महल:</strong> भारत का मुकुट रत्न</li>
          <li><strong>आगरा किला:</strong> ताज के शानदार दृश्यों के साथ विशाल लाल बलुआ पत्थर का किला</li>
          <li><strong>फतेहपुर सीकरी:</strong> उल्लेखनीय वास्तुकला के साथ परित्यक्त मुगल राजधानी</li>
        </ul>

        <h3>दिन 4-5: आगरा से जयपुर (240 किमी, 4-5 घंटे)</h3>
        <h4>जयपुर - गुलाबी शहर:</h4>
        <ul>
          <li><strong>आमेर किला:</strong> जटिल दर्पण कार्य के साथ शानदार पहाड़ी किला</li>
          <li><strong>सिटी पैलेस:</strong> राजस्थानी और मुगल वास्तुकला का मिश्रण</li>
          <li><strong>हवा महल:</strong> 953 खिड़कियों वाला प्रतिष्ठित "हवाओं का महल"</li>
          <li><strong>जंतर मंतर:</strong> दुनिया की सबसे बड़ी पत्थर की खगोलीय वेधशाला</li>
        </ul>

        <h3>यात्रा का सर्वोत्तम समय</h3>
        <p>गोल्डन ट्रायंगल टूर के लिए आदर्श समय अक्टूबर से मार्च है जब मौसम सुखद होता है।</p>

        <h3>पंकज टूर एंड ट्रेवल्स के साथ क्यों बुक करें?</h3>
        <p>हम अनुभवी ड्राइवरों के साथ कस्टमाइज्ड गोल्डन ट्रायंगल पैकेज प्रदान करते हैं। अपना परफेक्ट गोल्डन ट्रायंगल एडवेंचर प्लान करने के लिए आज ही हमसे संपर्क करें!</p>
      `,
    },
  },
  {
    id: 4,
    title: 'Best Time to Visit Rajasthan',
    titleHindi: 'राजस्थान जाने का सबसे अच्छा समय',
    excerpt: 'Plan your Rajasthan trip at the perfect time for the best experience.',
    excerptHindi: 'सर्वोत्तम अनुभव के लिए सही समय पर अपनी राजस्थान यात्रा की योजना बनाएं।',
    category: 'Destinations',
    categoryHindi: 'गंतव्य',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-01-01',
    readTime: '6 min',
    content: {
      en: `
        <h2>Planning Your Rajasthan Adventure</h2>
        <p>Rajasthan, the "Land of Kings," is one of India's most captivating destinations, offering a mesmerizing blend of royal heritage, desert landscapes, vibrant culture, and warm hospitality. However, timing your visit right is crucial for the best experience.</p>

        <h3>Seasonal Overview</h3>

        <h4>Winter (October to March) - Best Time to Visit</h4>
        <p>This is the ideal season for exploring Rajasthan. The weather is pleasant with daytime temperatures ranging from 15-25 degrees Celsius, perfect for sightseeing and outdoor activities.</p>
        <ul>
          <li><strong>October-November:</strong> Post-monsoon freshness with mild weather</li>
          <li><strong>December-January:</strong> Peak tourist season with cool days and cold nights</li>
          <li><strong>February-March:</strong> Warming up but still comfortable for travel</li>
        </ul>

        <h4>Summer (April to June) - Challenging but Unique</h4>
        <p>Summers are extremely hot, with temperatures often exceeding 45 degrees Celsius in desert areas. While not ideal for general tourism, this season offers:</p>
        <ul>
          <li>Fewer crowds at popular attractions</li>
          <li>Better hotel deals and discounts</li>
          <li>Opportunity to experience the desert in its true form</li>
          <li>Traditional summer festivals</li>
        </ul>

        <h4>Monsoon (July to September) - The Green Desert</h4>
        <p>Rajasthan receives limited rainfall, but the monsoon transforms the landscape. Pros and cons include:</p>
        <ul>
          <li>Lush green surroundings, unusual for the desert state</li>
          <li>Pleasant temperatures after the summer heat</li>
          <li>Some areas may become inaccessible</li>
          <li>The famous Pushkar Camel Fair preparations begin</li>
        </ul>

        <h3>Best Time for Different Activities</h3>

        <h4>Desert Safari and Camping</h4>
        <p>November to February is perfect for desert camping in Jaisalmer and Bikaner. The cool nights make camping comfortable and the clear skies are ideal for stargazing.</p>

        <h4>Wildlife Safari</h4>
        <p>Visit Ranthambore National Park between October and June for the best tiger sightings. The park closes during monsoon. Summer months offer better visibility as animals gather near water bodies.</p>

        <h4>Festivals</h4>
        <ul>
          <li><strong>Pushkar Camel Fair (November):</strong> One of the world's largest camel fairs</li>
          <li><strong>Desert Festival, Jaisalmer (January-February):</strong> Celebrates Rajasthani culture</li>
          <li><strong>Teej Festival (August):</strong> Colorful celebration of monsoon arrival</li>
          <li><strong>Gangaur Festival (March-April):</strong> Women's festival celebrating marital bliss</li>
          <li><strong>Diwali (October-November):</strong> Spectacular celebrations in palaces</li>
        </ul>

        <h3>City-wise Best Time</h3>

        <h4>Jaipur</h4>
        <p>October to March. The Literature Festival in January is a major attraction. Avoid peak summer when temperatures soar.</p>

        <h4>Udaipur</h4>
        <p>September to March. The City of Lakes is beautiful during and after monsoon when lakes are full. Winter brings pleasant boating experiences.</p>

        <h4>Jaisalmer</h4>
        <p>November to February. The desert city is best experienced in winter. The Desert Festival in February is a highlight.</p>

        <h4>Jodhpur</h4>
        <p>October to March. The Blue City offers comfortable weather for exploring the majestic Mehrangarh Fort during these months.</p>

        <h4>Mount Abu</h4>
        <p>Year-round destination. Summers are pleasant compared to the rest of Rajasthan. Winter brings mild cold, perfect for the hill station experience.</p>

        <h3>Packing Essentials</h3>
        <ul>
          <li><strong>Winter:</strong> Layers of clothing, warm jacket for nights, comfortable walking shoes</li>
          <li><strong>Summer:</strong> Light cotton clothes, sunscreen, hat, sunglasses, water bottle</li>
          <li><strong>All seasons:</strong> Comfortable footwear, camera, modest clothing for temple visits</li>
        </ul>

        <h3>Travel Tips</h3>
        <ul>
          <li>Book accommodations in advance during peak season (December-January)</li>
          <li>Heritage hotels offer unique experiences but fill up quickly</li>
          <li>Hire a reliable driver for intercity travel</li>
          <li>Stay hydrated and carry water bottles</li>
          <li>Respect local customs and dress appropriately</li>
        </ul>

        <h3>Plan Your Rajasthan Trip with Us</h3>
        <p>At Pankaj Tour and Travels, we offer customized Rajasthan tour packages with experienced drivers who know the state inside out. From the romantic lakes of Udaipur to the golden sands of Jaisalmer, let us make your Rajasthan dream come true.</p>

        <p>Contact us today for the best rates and personalized itineraries!</p>
      `,
      hi: `
        <h2>अपने राजस्थान एडवेंचर की योजना</h2>
        <p>राजस्थान, "राजाओं की भूमि," भारत के सबसे मनोरम गंतव्यों में से एक है, जो शाही विरासत, रेगिस्तानी परिदृश्य, जीवंत संस्कृति और गर्म आतिथ्य का मंत्रमुग्ध करने वाला मिश्रण प्रदान करता है।</p>

        <h3>मौसमी अवलोकन</h3>

        <h4>सर्दी (अक्टूबर से मार्च) - घूमने का सबसे अच्छा समय</h4>
        <p>राजस्थान की खोज के लिए यह आदर्श मौसम है। मौसम सुखद होता है जिसमें दिन का तापमान 15-25 डिग्री सेल्सियस के बीच रहता है।</p>
        <ul>
          <li><strong>अक्टूबर-नवंबर:</strong> हल्के मौसम के साथ मानसून के बाद की ताजगी</li>
          <li><strong>दिसंबर-जनवरी:</strong> ठंडे दिनों और ठंडी रातों के साथ चरम पर्यटक सीजन</li>
          <li><strong>फरवरी-मार्च:</strong> गर्म हो रहा है लेकिन यात्रा के लिए अभी भी आरामदायक</li>
        </ul>

        <h4>गर्मी (अप्रैल से जून) - चुनौतीपूर्ण लेकिन अनोखा</h4>
        <p>गर्मियां बेहद गर्म होती हैं, रेगिस्तानी क्षेत्रों में तापमान अक्सर 45 डिग्री सेल्सियस से अधिक हो जाता है।</p>

        <h4>मानसून (जुलाई से सितंबर) - हरा रेगिस्तान</h4>
        <p>राजस्थान में सीमित वर्षा होती है, लेकिन मानसून परिदृश्य को बदल देता है।</p>

        <h3>विभिन्न गतिविधियों के लिए सर्वोत्तम समय</h3>

        <h4>डेज़र्ट सफारी और कैम्पिंग</h4>
        <p>जैसलमेर और बीकानेर में डेजर्ट कैम्पिंग के लिए नवंबर से फरवरी बिल्कुल सही है।</p>

        <h4>वन्यजीव सफारी</h4>
        <p>सर्वश्रेष्ठ बाघ दर्शन के लिए अक्टूबर और जून के बीच रणथंभौर राष्ट्रीय उद्यान जाएं।</p>

        <h4>त्यौहार</h4>
        <ul>
          <li><strong>पुष्कर ऊंट मेला (नवंबर):</strong> दुनिया के सबसे बड़े ऊंट मेलों में से एक</li>
          <li><strong>डेजर्ट फेस्टिवल, जैसलमेर (जनवरी-फरवरी):</strong> राजस्थानी संस्कृति का उत्सव</li>
          <li><strong>तीज उत्सव (अगस्त):</strong> मानसून आगमन का रंगीन उत्सव</li>
        </ul>

        <h3>शहर-वार सर्वोत्तम समय</h3>
        <h4>जयपुर:</h4> अक्टूबर से मार्च
        <h4>उदयपुर:</h4> सितंबर से मार्च
        <h4>जैसलमेर:</h4> नवंबर से फरवरी
        <h4>जोधपुर:</h4> अक्टूबर से मार्च

        <h3>हमारे साथ अपनी राजस्थान यात्रा की योजना बनाएं</h3>
        <p>पंकज टूर एंड ट्रेवल्स में, हम अनुभवी ड्राइवरों के साथ कस्टमाइज्ड राजस्थान टूर पैकेज प्रदान करते हैं। सर्वोत्तम दरों और व्यक्तिगत यात्रा कार्यक्रम के लिए आज ही हमसे संपर्क करें!</p>
      `,
    },
  },
];

export const FAQS = [
  { qKey: 'faq1Q', aKey: 'faq1A', category: 'booking' },
  { qKey: 'faq2Q', aKey: 'faq2A', category: 'payment' },
  { qKey: 'faq3Q', aKey: 'faq3A', category: 'safety' },
  { qKey: 'faq4Q', aKey: 'faq4A', category: 'booking' },
  { qKey: 'faq5Q', aKey: 'faq5A', category: 'services' },
  { qKey: 'faq6Q', aKey: 'faq6A', category: 'pricing' },
];
