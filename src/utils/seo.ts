import { useEffect } from 'react';

const BASE_URL = 'https://pankajtourandtravels.in';
const SITE_NAME = 'Pankaj Tour and Travels';
const DEFAULT_IMAGE = `${BASE_URL}/images/home/hero1.jpg`;

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: string;
  noIndex?: boolean;
  structuredData?: object;
}

export function useSEO({
  title,
  description,
  keywords,
  canonicalPath = '/',
  ogImage = DEFAULT_IMAGE,
  ogType = 'website',
  noIndex = false,
  structuredData,
}: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE_NAME}`;
    document.title = fullTitle;

    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attr}="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateMeta('description', description);
    if (keywords) {
      updateMeta('keywords', keywords);
    }

    updateMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    updateMeta('og:title', fullTitle, true);
    updateMeta('og:description', description, true);
    updateMeta('og:type', ogType, true);
    updateMeta('og:url', `${BASE_URL}${canonicalPath}`, true);
    updateMeta('og:image', ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`, true);

    updateMeta('twitter:title', fullTitle);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${BASE_URL}${canonicalPath}`);

    if (structuredData) {
      const existingScript = document.querySelector('script[data-page-schema="true"]');
      if (existingScript) {
        existingScript.remove();
      }
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-schema', 'true');
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const pageScript = document.querySelector('script[data-page-schema="true"]');
      if (pageScript) {
        pageScript.remove();
      }
    };
  }, [title, description, keywords, canonicalPath, ogImage, ogType, noIndex, structuredData]);
}

export const SEO_DATA = {
  home: {
    title: 'Best Taxi & Cab Service in Delhi NCR, West Patel Nagar',
    description: 'Pankaj Tour and Travels - Best taxi and cab service in West Patel Nagar, Delhi NCR. Book affordable cabs for airport transfer, outstation trips, local packages. 24/7 service. Call +91 9871293944',
    keywords: 'taxi service west patel nagar, cab booking delhi, taxi near me, cab service delhi ncr, airport taxi delhi, outstation cab delhi, car rental delhi, innova on rent, tempo traveller delhi, taxi service karol bagh, cab service rajendra place, taxi patel nagar, delhi to agra taxi, delhi to jaipur cab, delhi to manali taxi, cheap taxi delhi, best cab service delhi, reliable taxi service, 24 hour taxi delhi, west patel nagar to airport taxi, shadipur taxi service, moti nagar cab, rajouri garden taxi, ramesh nagar cab service, punjabi bagh taxi, paschim vihar cab, naraina taxi, dhaula kuan cab service, east patel nagar taxi, jhandewalan taxi service, karol bagh to airport cab, delhi cantt taxi, delhi university cab service, patel nagar metro taxi',
  },
  services: {
    title: 'Taxi Services - Airport Transfer, Outstation, Local Rental',
    description: 'Premium taxi services in Delhi NCR - Airport pickup/drop, outstation trips to Agra, Jaipur, Manali, local packages, corporate car rental, wedding cars. Book now at Pankaj Tour and Travels.',
    keywords: 'airport taxi service delhi, outstation cab booking, local taxi rental delhi, corporate car rental, wedding car service delhi, railway station taxi, hourly cab rental, delhi sightseeing taxi, IGI airport cab, domestic terminal taxi, west patel nagar airport taxi, IGI to west patel nagar cab, new delhi railway station taxi, delhi junction cab, sarai rohilla taxi service, airport drop west delhi, outstation from west patel nagar, wedding car karol bagh, corporate cab rajendra place',
  },
  fleet: {
    title: 'Our Fleet - Dzire, Ertiga, Innova Crysta, Tempo Traveller',
    description: 'Choose from our well-maintained fleet - Maruti Dzire, Ertiga, Toyota Innova Crysta, Tempo Traveller. AC vehicles with professional drivers in Delhi NCR. Book at Pankaj Tour and Travels.',
    keywords: 'dzire on rent delhi, ertiga cab booking, innova crysta on hire, tempo traveller 17 seater delhi, sedan car rental, suv on rent delhi, 7 seater car rental, family car hire delhi, group tour vehicle',
  },
  coverage: {
    title: 'Service Areas - Delhi NCR & Outstation Coverage',
    description: 'Taxi service covering all Delhi NCR - West Patel Nagar, Karol Bagh, Rajendra Place, Noida, Gurgaon. Outstation to Agra, Jaipur, Manali, Rishikesh, Haridwar and more destinations.',
    keywords: 'taxi service delhi ncr, cab west patel nagar, taxi karol bagh, cab rajendra place, noida taxi, gurgaon cab, delhi to agra taxi, delhi to jaipur cab, delhi to manali taxi, delhi to rishikesh cab, delhi to haridwar taxi, west delhi taxi service, central delhi cab, north delhi taxi, dwarka cab service, rohini taxi, pitampura cab, janakpuri taxi service, south delhi cab, vasant vihar taxi, green park cab, saket taxi, south extension cab service, lajpat nagar taxi, nehru place cab, connaught place taxi, faridabad cab, greater noida taxi, noida extension cab',
  },
  about: {
    title: 'About Us - Trusted Taxi Service Since 2019',
    description: 'Pankaj Tour and Travels - Your trusted travel partner since 2019. 5000+ happy customers, professional drivers, well-maintained vehicles. Located in West Patel Nagar, Delhi.',
    keywords: 'about pankaj tour travels, trusted taxi service delhi, reliable cab company, experienced drivers delhi, family run taxi business, best rated taxi service',
  },
  contact: {
    title: 'Contact Us - Book Taxi in West Patel Nagar Delhi',
    description: 'Contact Pankaj Tour and Travels for taxi booking. Call +91 9871293944. Located at A 1/13 Baba Faridpuri, West Patel Nagar, Delhi 110008. 24/7 service available.',
    keywords: 'taxi booking contact delhi, cab service phone number, west patel nagar taxi contact, delhi cab booking whatsapp, 24 hour taxi helpline, book taxi west delhi, taxi near me west patel nagar, instant cab booking delhi, quick taxi service, emergency taxi delhi, midnight taxi service, early morning cab delhi, late night taxi west patel nagar',
  },
  pricing: {
    title: 'Taxi Rates & Pricing - Affordable Cab Fares Delhi',
    description: 'Transparent taxi pricing at Pankaj Tour and Travels. Affordable rates for local packages, outstation trips, airport transfers. No hidden charges. Get quote today.',
    keywords: 'taxi rates delhi, cab fare delhi ncr, outstation taxi price, airport taxi charges, local package rates, cheap taxi delhi, affordable cab service',
  },
  faq: {
    title: 'FAQ - Frequently Asked Questions About Taxi Service',
    description: 'Common questions about taxi booking, pricing, cancellation policy, payment options at Pankaj Tour and Travels Delhi. Get all your queries answered.',
    keywords: 'taxi booking faq, cab service questions, taxi payment options, cancellation policy taxi, how to book cab delhi',
  },
  testimonials: {
    title: 'Customer Reviews & Testimonials',
    description: 'Read genuine customer reviews of Pankaj Tour and Travels. 4.9 star rated taxi service in Delhi NCR. See what our happy customers say about our service.',
    keywords: 'taxi service reviews delhi, cab customer testimonials, best rated taxi delhi, pankaj travels reviews, trusted cab service feedback',
  },
  gallery: {
    title: 'Photo Gallery - Our Fleet & Services',
    description: 'View photos of our taxi fleet - Dzire, Ertiga, Innova Crysta, Tempo Traveller. See our well-maintained vehicles and happy customers at Pankaj Tour and Travels.',
    keywords: 'taxi fleet photos delhi, cab images, innova crysta photos, tempo traveller gallery, vehicle pictures delhi taxi',
  },
  blog: {
    title: 'Travel Blog - Tips, Guides & Destinations',
    description: 'Travel tips, destination guides, road trip ideas from Pankaj Tour and Travels. Plan your trip to Agra, Jaipur, Manali, Rishikesh and more from Delhi.',
    keywords: 'travel blog delhi, road trip tips, weekend getaways from delhi, agra travel guide, jaipur tour guide, manali trip planning',
  },
  terms: {
    title: 'Terms & Conditions',
    description: 'Terms and conditions for taxi booking at Pankaj Tour and Travels. Read our policies for booking, cancellation, refund and service usage.',
    keywords: 'taxi booking terms, cab service conditions, cancellation policy, refund policy taxi',
  },
};

export function generateBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateServiceSchema(service: {
  name: string;
  description: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: SITE_NAME,
      telephone: '+91-9871293944',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'A 1/13 Baba Faridpuri',
        addressLocality: 'West Patel Nagar',
        addressRegion: 'Delhi',
        postalCode: '110008',
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'Delhi NCR',
    },
    image: service.image || DEFAULT_IMAGE,
  };
}
