import React from 'react';
import { LayoutDashboard, Plus, Trash2, ToggleLeft, ToggleRight, RefreshCw, Send, Download } from 'lucide-react';
import { useSources } from '../hooks/useNews';
import { sourcesAPI, schedulerAPI, logsAPI } from '../lib/api';
import { Loader } from 'lucide-react';

export default function Dashboard() {
  const { sources, refetch } = useSources();
  const [isLoading, setIsLoading] = React.useState(false);
  const [logs, setLogs] = React.useState([]);
  const [aiSettings, setAiSettings] = React.useState({
    creativity: 0.7,
    length: 'medium',
    style: 'professional',
    enableSEO: true,
  });
  const [newSource, setNewSource] = React.useState({
    name: '',
    url: '',
    category: '',
  });
  const [activeTab, setActiveTab] = React.useState('sources');

  React.useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await logsAPI.getAll({ limit: 20 });
        setLogs(response.data || []);
      } catch (error) {
        console.error('Error fetching logs:', error);
      }
    };
    fetchLogs();
  }, []);

  const handleAddSource = async () => {
    if (!newSource.name || !newSource.url) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    setIsLoading(true);
    try {
      await sourcesAPI.create(newSource);
      setNewSource({ name: '', url: '', category: '' });
      refetch();
      alert('تم إضافة المصدر بنجاح');
    } catch (error) {
      console.error('Error adding source:', error);
      alert('خطأ في إضافة المصدر');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteSource = async (id) => {
    if (!confirm('هل تريد حذف هذا المصدر؟')) return;

    try {
      await sourcesAPI.delete(id);
      refetch();
      alert('تم حذف المصدر بنجاح');
    } catch (error) {
      console.error('Error deleting source:', error);
      alert('خطأ في حذف المصدر');
    }
  };

  const handleToggleSource = async (id, currentState) => {
    try {
      await sourcesAPI.toggleActive(id);
      refetch();
    } catch (error) {
      console.error('Error toggling source:', error);
      alert('خطأ في تحديث حالة المصدر');
    }
  };

  const handleFetchNow = async () => {
    setIsLoading(true);
    try {
      await schedulerAPI.fetchNow();
      alert('جاري جلب الأخبار...');
      setTimeout(() => window.location.reload(), 2000);
    } catch (error) {
      console.error('Error fetching news:', error);
      alert('خطأ في جلب الأخبار');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveAiSettings = async () => {
    try {
      // Save AI settings to local storage for now
      localStorage.setItem('aiSettings', JSON.stringify(aiSettings));
      alert('تم حفظ إعدادات الذكاء الاصطناعي');
    } catch (error) {
      console.error('Error saving AI settings:', error);
      alert('خطأ في حفظ الإعدادات');
    }
  };

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2 flex items-center gap-3">
            <LayoutDashboard size={36} className="text-accent" />
            لوحة التحكم
          </h1>
          <p className="text-gray-400">
            إدارة المصادر والإعدادات والعمليات
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <button
            onClick={handleFetchNow}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg transition-colors font-medium"
          >
            <RefreshCw size={20} className={isLoading ? 'animate-spin' : ''} />
            جلب الأخبار الآن
          </button>
          <button
            onClick={handleSaveAiSettings}
            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
          >
            <Send size={20} />
            حفظ الإعدادات
          </button>
          <button
            onClick={() => {
              const settings = localStorage.getItem('aiSettings');
              if (settings) {
                const blob = new Blob([settings], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'ai-settings.json';
                a.click();
              }
            }}
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
          >
            <Download size={20} />
            تصدير الإعدادات
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-700 overflow-x-auto">
          {[
            { id: 'sources', label: 'المصادر' },
            { id: 'ai', label: 'إعدادات الذكاء الاصطناعي' },
            { id: 'logs', label: 'السجلات' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'sources' && (
          <div className="space-y-6">
            {/* Add Source Form */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-4">إضافة مصدر جديد</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="اسم المصدر"
                  value={newSource.name}
                  onChange={(e) => setNewSource({ ...newSource, name: e.target.value })}
                  className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                />
                <input
                  type="url"
                  placeholder="رابط RSS"
                  value={newSource.url}
                  onChange={(e) => setNewSource({ ...newSource, url: e.target.value })}
                  className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                />
                <input
                  type="text"
                  placeholder="الفئة (اختياري)"
                  value={newSource.category}
                  onChange={(e) => setNewSource({ ...newSource, category: e.target.value })}
                  className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                />
              </div>
              <button
                onClick={handleAddSource}
                disabled={isLoading}
                className="flex items-center gap-2 bg-accent hover:bg-accent/90 disabled:opacity-50 text-white px-6 py-2 rounded-lg transition-colors font-medium"
              >
                <Plus size={20} />
                إضافة
              </button>
            </div>

            {/* Sources List */}
            <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
              <div className="p-6 border-b border-gray-700">
                <h3 className="text-xl font-bold text-white">
                  المصادر ({sources?.length || 0})
                </h3>
              </div>
              <div className="divide-y divide-gray-700">
                {sources && sources.length > 0 ? (
                  sources.map(source => (
                    <div
                      key={source.id}
                      className="p-6 flex items-center justify-between hover:bg-gray-750 transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-bold text-white mb-1">{source.name}</h4>
                        <p className="text-sm text-gray-400 truncate">{source.url}</p>
                        {source.category && (
                          <span className="inline-block mt-2 bg-gray-700 px-3 py-1 rounded-full text-xs text-gray-300">
                            {source.category}
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => handleToggleSource(source.id, source.active)}
                          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          {source.active ? (
                            <ToggleRight size={24} className="text-green-500" />
                          ) : (
                            <ToggleLeft size={24} className="text-gray-500" />
                          )}
                        </button>
                        <button
                          onClick={() => handleDeleteSource(source.id)}
                          className="p-2 hover:bg-red-900/50 rounded-lg transition-colors text-red-500"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-gray-400">
                    لا توجد مصادر حالياً
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-6">إعدادات الذكاء الاصطناعي</h3>
            <div className="space-y-6">
              {/* Creativity slider */}
              <div>
                <label className="block text-white font-medium mb-3">
                  درجة الإبداع: {Math.round(aiSettings.creativity * 100)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={aiSettings.creativity}
                  onChange={(e) => setAiSettings({ ...aiSettings, creativity: parseFloat(e.target.value) })}
                  className="w-full"
                />
                <p className="text-sm text-gray-400 mt-2">
                  كلما زادت القيمة، كانت الصياغة أكثر إبداعاً
                </p>
              </div>

              {/* Length select */}
              <div>
                <label className="block text-white font-medium mb-3">
                  طول المقالة
                </label>
                <select
                  value={aiSettings.length}
                  onChange={(e) => setAiSettings({ ...aiSettings, length: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-accent"
                >
                  <option value="short">قصيرة</option>
                  <option value="medium">متوسطة</option>
                  <option value="long">طويلة</option>
                </select>
              </div>

              {/* Style select */}
              <div>
                <label className="block text-white font-medium mb-3">
                  أسلوب الكتابة
                </label>
                <select
                  value={aiSettings.style}
                  onChange={(e) => setAiSettings({ ...aiSettings, style: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-accent"
                >
                  <option value="professional">احترافي</option>
                  <option value="casual">كاجوال</option>
                  <option value="technical">تقني</option>
                  <option value="storytelling">سردي</option>
                </select>
              </div>

              {/* SEO Checkbox */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="enableSEO"
                  checked={aiSettings.enableSEO}
                  onChange={(e) => setAiSettings({ ...aiSettings, enableSEO: e.target.checked })}
                  className="w-4 h-4"
                />
                <label htmlFor="enableSEO" className="text-white font-medium">
                  تحسين SEO (إضافة عناوين meta و keywords محسّنة)
                </label>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">سجلات النظام</h3>
              <button
                onClick={() => {
                  logsAPI.clear();
                  setLogs([]);
                  alert('تم مسح السجلات');
                }}
                className="text-sm bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition-colors"
              >
                مسح
              </button>
            </div>
            <div className="divide-y divide-gray-700 max-h-96 overflow-y-auto">
              {logs && logs.length > 0 ? (
                logs.map((log, idx) => (
                  <div key={idx} className="p-4 hover:bg-gray-750 transition-colors">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className={`font-bold text-sm px-2 py-1 rounded ${
                        log.level === 'error' ? 'bg-red-900/50 text-red-400' :
                        log.level === 'warn' ? 'bg-yellow-900/50 text-yellow-400' :
                        'bg-green-900/50 text-green-400'
                      }`}>
                        {log.level?.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(log.timestamp).toLocaleString('ar-SA')}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm">{log.message}</p>
                    {log.details && (
                      <details className="mt-2">
                        <summary className="text-xs text-gray-500 cursor-pointer">التفاصيل</summary>
                        <pre className="mt-2 bg-gray-900 p-2 rounded text-xs text-gray-400 overflow-x-auto">
                          {JSON.stringify(log.details, null, 2)}
                        </pre>
                      </details>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-gray-400">
                  لا توجد سجلات حالياً
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
