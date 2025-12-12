import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, Bookmark, BookmarkOff, Share2, ExternalLink, Loader } from 'lucide-react';
import { useNewsStore } from '../store/newsStore';
import { postsAPI } from '../lib/api';
import { formatDistanceToNow } from 'date-fns';
import { ar } from 'date-fns/locale';

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const { isSavedPost, addSavedPost, removeSavedPost } = useNewsStore();

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const response = await postsAPI.getById(id);
        setArticle(response.data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching article:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <Loader size={40} className="text-accent animate-spin" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-primary">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8"
          >
            <ArrowRight size={20} />
            العودة للرئيسية
          </button>
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-6 text-center">
            <h2 className="text-xl font-bold text-red-400">لم يتم العثور على المقالة</h2>
            <p className="text-gray-300 mt-2">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const isSaved = isSavedPost(article.id);
  const timeAgo = formatDistanceToNow(new Date(article.pubDate), {
    addSuffix: true,
    locale: ar,
  });

  const handleSaveClick = () => {
    if (isSaved) {
      removeSavedPost(article.id);
    } else {
      addSavedPost(article);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.description,
          url: article.link,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      const text = `${article.title}\n${article.link}`;
      navigator.clipboard.writeText(text);
      alert('تم نسخ الرابط إلى الحافظة');
    }
  };

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8 transition-colors"
        >
          <ArrowRight size={20} />
          العودة للرئيسية
        </button>

        {/* Article header */}
        <article className="bg-gray-800 rounded-lg overflow-hidden">
          {/* Featured image */}
          {article.image && (
            <div className="w-full h-96 overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Content */}
          <div className="p-6 sm:p-8">
            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b border-gray-700 text-sm text-gray-400">
              <span>{timeAgo}</span>
              {article.source && (
                <span className="bg-accent/20 text-accent px-3 py-1 rounded-full font-medium">
                  {article.source}
                </span>
              )}
              {article.category && (
                <span className="bg-gray-700 px-3 py-1 rounded-full">
                  {article.category}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {article.title}
            </h1>

            {/* Description */}
            {article.description && (
              <p className="text-xl text-gray-300 mb-8 font-light leading-relaxed">
                {article.description}
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3 mb-8 pb-8 border-b border-gray-700">
              <button
                onClick={handleSaveClick}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                  isSaved
                    ? 'bg-accent/20 text-accent'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {isSaved ? (
                  <>
                    <Bookmark size={18} fill="currentColor" />
                    محفوظة
                  </>
                ) : (
                  <>
                    <BookmarkOff size={18} />
                    حفظ للقراءة لاحقاً
                  </>
                )}
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-gray-300 hover:bg-gray-600 rounded-lg transition-colors font-medium"
              >
                <Share2 size={18} />
                مشاركة
              </button>

              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg transition-colors font-medium ml-auto"
              >
                <ExternalLink size={18} />
                اقرأ المصدر الأصلي
              </a>
            </div>

            {/* Content */}
            <div className="prose prose-invert max-w-none mb-8">
              {article.content ? (
                <div
                  className="text-gray-300 leading-relaxed text-lg whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{
                    __html: article.content.replace(/\n/g, '<br/>'),
                  }}
                />
              ) : (
                <p className="text-gray-400 italic">
                  اقرأ المقالة الكاملة على الموقع الأصلي
                </p>
              )}
            </div>

            {/* Keywords */}
            {article.keywords && article.keywords.length > 0 && (
              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-sm font-bold text-gray-400 mb-3">الكلمات المفتاحية</h3>
                <div className="flex flex-wrap gap-2">
                  {article.keywords.map((keyword, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-700 hover:bg-accent/20 hover:text-accent px-3 py-1 rounded-full text-sm text-gray-300 cursor-pointer transition-colors"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Related articles (placeholder) */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-6">مقالات ذات صلة</h2>
          <div className="text-center py-8 bg-gray-800 rounded-lg">
            <p className="text-gray-400">لا توجد مقالات مقترحة حالياً</p>
          </div>
        </div>
      </div>
    </div>
  );
}
