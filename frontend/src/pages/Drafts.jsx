import React from 'react';
import { FileText, Plus, Trash2, Send, Edit, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDrafts } from '../hooks/useNews';
import { draftsAPI } from '../lib/api';
import { useNewsStore } from '../store/newsStore';

export default function Drafts() {
  const navigate = useNavigate();
  const { drafts, refetch } = useDrafts();
  const { draftsLoading } = useNewsStore();
  const [isDeleting, setIsDeleting] = React.useState(null);

  const handleDelete = async (id) => {
    if (!confirm('هل تريد حذف هذه المسودة؟')) return;
    
    setIsDeleting(id);
    try {
      await draftsAPI.delete(id);
      refetch();
    } catch (error) {
      console.error('Error deleting draft:', error);
      alert('خطأ في حذف المسودة');
    } finally {
      setIsDeleting(null);
    }
  };

  const handlePublish = async (id) => {
    if (!confirm('هل تريد نشر هذه المسودة؟')) return;

    try {
      await draftsAPI.publish(id);
      refetch();
      alert('تم نشر المقالة بنجاح');
    } catch (error) {
      console.error('Error publishing draft:', error);
      alert('خطأ في نشر المقالة');
    }
  };

  if (draftsLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <Loader size={40} className="text-accent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2 flex items-center gap-3">
              <FileText size={36} className="text-yellow-500" />
              المسودات والأخبار القادمة
            </h1>
            <p className="text-gray-400">
              أخبار في الانتظار ولم تُنشر بعد
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-lg transition-colors font-medium"
          >
            <Plus size={20} />
            لوحة التحكم
          </button>
        </div>

        {/* Drafts List */}
        {drafts && drafts.length > 0 ? (
          <div className="grid gap-4">
            {drafts.map((draft) => (
              <div
                key={draft.id}
                className="bg-gray-800 rounded-lg p-6 hover:bg-gray-750 transition-all border border-gray-700 hover:border-accent/50"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {draft.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                      {draft.description || draft.content}
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                      <span className="bg-gray-700 px-3 py-1 rounded-full">
                        {draft.status || 'مسودة'}
                      </span>
                      {draft.source && (
                        <span className="bg-gray-700 px-3 py-1 rounded-full">
                          {draft.source}
                        </span>
                      )}
                      {draft.createdAt && (
                        <span className="bg-gray-700 px-3 py-1 rounded-full">
                          {new Date(draft.createdAt).toLocaleDateString('ar-SA')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 self-start md:self-center">
                    <button
                      onClick={() => navigate(`/draft/${draft.id}`)}
                      className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                      title="تعديل"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handlePublish(draft.id)}
                      className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                      title="نشر"
                    >
                      <Send size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(draft.id)}
                      disabled={isDeleting === draft.id}
                      className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
                      title="حذف"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <FileText size={48} className="mx-auto text-gray-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-400 mb-2">
              لا توجد مسودات
            </h2>
            <p className="text-gray-500">
              انتظر وصول أخبار جديدة أو أنشئ مسودة من لوحة التحكم
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
