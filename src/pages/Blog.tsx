import { useState } from 'react';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageHero from '../components/ui/PageHero';
import { BLOG_POSTS } from '../utils/constants';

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
    content: { en: '', hi: '' },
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
    content: { en: '', hi: '' },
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
