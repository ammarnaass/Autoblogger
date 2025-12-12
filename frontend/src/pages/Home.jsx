import React, { useEffect } from 'react';
import { Loader, AlertCircle } from 'lucide-react';
import { useNewsStore } from '../store/newsStore';
import ArticleCard from '../components/ArticleCard';
import FilterBar from '../components/FilterBar';
import { useNews } from '../hooks/useNews';

export default function Home() {
  const { posts, postsLoading, postsError, pagination } = useNewsStore();
  const { posts: fetchedPosts } = useNews();

  if (postsError) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-6 max-w-md text-center">
          <AlertCircle size={32} className="mx-auto mb-4 text-red-500" />
          <h2 className="text-xl font-bold text-red-400 mb-2">حدث خطأ</h2>
          <p className="text-gray-300">{postsError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
            📰 أحدث أخبار التقنية
          </h1>
          <p className="text-gray-400">
            آخر المستجدات والأخبار المهمة في عالم التقنية والابتكار
          </p>
        </div>

        {/* Filter Bar */}
        <FilterBar />

        {/* Posts Grid */}
        {postsLoading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader size={40} className="text-accent animate-spin mb-4" />
            <p className="text-gray-400">جاري تحميل المقالات...</p>
          </div>
        ) : posts && posts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {posts.map((post) => (
                <ArticleCard key={post.id} article={post} />
              ))}
            </div>

            {/* Pagination Info */}
            {pagination && (
              <div className="text-center text-gray-400 py-8">
                <p>
                  عرض {posts.length} من {pagination.total || posts.length} مقالة
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-bold text-gray-400 mb-2">
              لا توجد مقالات
            </h3>
            <p className="text-gray-500">
              جرب تغيير معايير البحث أو الانتظار قليلاً لتحديث المقالات
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
