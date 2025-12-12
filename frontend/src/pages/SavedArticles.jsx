import React from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { useNewsStore } from '../store/newsStore';
import ArticleCard from '../components/ArticleCard';

export default function SavedArticles() {
  const { savedPosts, removeSavedPost } = useNewsStore();

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2 flex items-center gap-3">
            <Heart size={36} className="text-red-500" fill="currentColor" />
            المقالات المحفوظة
          </h1>
          <p className="text-gray-400">
            المقالات التي حفظتها للقراءة لاحقاً
          </p>
        </div>

        {/* Content */}
        {savedPosts && savedPosts.length > 0 ? (
          <>
            <div className="mb-4 text-gray-400 text-sm">
              {savedPosts.length} مقالة محفوظة
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedPosts.map((article) => (
                <div key={article.id} className="relative group">
                  <ArticleCard article={article} />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      removeSavedPost(article.id);
                    }}
                    className="absolute top-4 left-4 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    title="حذف من المحفوظات"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <Heart size={48} className="mx-auto text-gray-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-400 mb-2">
              لا توجد مقالات محفوظة
            </h2>
            <p className="text-gray-500">
              ابدأ بحفظ المقالات المفضلة لديك للقراءة لاحقاً
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
