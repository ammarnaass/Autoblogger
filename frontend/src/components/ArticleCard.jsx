import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, BookmarkOff, Share2, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ar } from 'date-fns/locale';
import { useNewsStore } from '../store/newsStore';

export default function ArticleCard({ article }) {
  const navigate = useNavigate();
  const { isSavedPost, addSavedPost, removeSavedPost } = useNewsStore();
  const [isSharing, setIsSharing] = React.useState(false);

  const isSaved = isSavedPost(article.id);

  const handleSaveClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSaved) {
      removeSavedPost(article.id);
    } else {
      addSavedPost(article);
    }
  };

  const handleShareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSharing(true);
    
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.description,
        url: article.link,
      });
    } else {
      const text = `${article.title}\n${article.link}`;
      navigator.clipboard.writeText(text);
      alert('تم نسخ الرابط إلى الحافظة');
    }
    setIsSharing(false);
  };

  const timeAgo = formatDistanceToNow(new Date(article.pubDate), {
    addSuffix: true,
    locale: ar,
  });

  return (
    <article className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-750 transition-all duration-300 flex flex-col h-full hover:shadow-lg hover:shadow-accent/20">
      {/* Image */}
      {article.image && (
        <div className="relative w-full h-48 overflow-hidden bg-gray-700">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          {article.source && (
            <div className="absolute top-2 right-2 bg-accent/90 backdrop-blur px-3 py-1 rounded-full text-xs font-medium">
              {article.source}
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Title */}
        <h3
          onClick={() => navigate(`/article/${article.id}`)}
          className="text-lg font-bold text-white mb-2 hover:text-accent cursor-pointer line-clamp-2 transition-colors"
        >
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-gray-300 text-sm mb-4 line-clamp-3 flex-grow">
          {article.description || article.content}
        </p>

        {/* Metadata */}
        <div className="flex items-center justify-between text-xs text-gray-400 mb-4 pb-4 border-b border-gray-700">
          <span>{timeAgo}</span>
          {article.category && (
            <span className="bg-gray-700 px-2 py-1 rounded text-gray-300">
              {article.category}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => navigate(`/article/${article.id}`)}
            className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <ExternalLink size={16} />
            اقرأ المقال
          </button>

          <button
            onClick={handleSaveClick}
            className={`p-2 rounded-lg transition-colors ${
              isSaved
                ? 'bg-accent/20 text-accent'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
            title={isSaved ? 'إزالة من المحفوظات' : 'حفظ للقراءة لاحقاً'}
          >
            {isSaved ? (
              <Bookmark size={18} fill="currentColor" />
            ) : (
              <BookmarkOff size={18} />
            )}
          </button>

          <button
            onClick={handleShareClick}
            disabled={isSharing}
            className="p-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors disabled:opacity-50"
            title="مشاركة"
          >
            <Share2 size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
