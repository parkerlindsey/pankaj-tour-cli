import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../ui/SectionHeader';
import { BLOG_POSTS } from '../../utils/constants';

export default function BlogPreview() {
  const { t, isHindi } = useLanguage();

  const previewPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom mx-auto">
        <SectionHeader titleKey="blogTitle" subtitleKey="blogSubtitle" />

        <div className="grid md:grid-cols-3 gap-8">
          {previewPosts.map((post, index) => (
            <Link
              key={post.id}
              to={`/blog#post-${post.id}`}
              className="card-premium group"
              style={{ animationDelay: `${index * 100}ms` }}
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
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/blog" className="btn-secondary inline-flex items-center gap-2">
            {t('viewAll')} {t('navBlog')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
