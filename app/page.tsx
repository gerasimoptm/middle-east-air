'use client';

import { useState, useEffect } from 'react';
import { Twitter, Newspaper, Map as MapIcon } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('x');
  const [news, setNews] = useState<any[]>([]);
  const [loadingNews, setLoadingNews] = useState(false);
  const [newsError, setNewsError] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab === 'news' && news.length === 0) {
      fetchNews();
    }
  }, [activeTab]);

  const fetchNews = async () => {
    setLoadingNews(true);
    setNewsError(null);
    try {
      const res = await fetch('/api/news');
      if (!res.ok) throw new Error('Failed to fetch news');
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setNews(data.results || []);
    } catch (err: any) {
      setNewsError(err.message);
    } finally {
      setLoadingNews(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'x':
        return (
          <div className="flex-1 w-full h-[calc(100vh-120px)] bg-black overflow-y-auto">
            <a 
              className="twitter-timeline" 
              data-theme="dark" 
              href="https://twitter.com/gerasimoptm?ref_src=twsrc%5Etfw"
            >
              Loading X Timeline...
            </a>
            <script async src="https://platform.twitter.com/widgets.js" charSet="utf-8"></script>
          </div>
        );
      case 'news':
        return (
          <div className="flex-1 w-full overflow-y-auto p-4 pb-20 space-y-4">
            <h2 className="text-xl font-bold mb-4">최신 뉴스</h2>
            {loadingNews && <p className="text-gray-400">뉴스를 불러오는 중...</p>}
            {newsError && <p className="text-red-500">에러: {newsError}</p>}
            {!loadingNews && !newsError && news.length === 0 && (
              <p className="text-gray-400">뉴스 결과가 없습니다.</p>
            )}
            {news.map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 bg-zinc-900 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <div className="text-xs text-zinc-500 mb-1">{item.source} • {item.age}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 line-clamp-2">{item.description}</p>
              </a>
            ))}
          </div>
        );
      case 'map':
        return (
          <div className="flex-1 w-full h-[calc(100vh-120px)]">
            <iframe
              src="https://www.flightradar24.com/simple_index.php?lat=31.95&lon=35.91&z=7"
              className="w-full h-full border-none bg-zinc-900"
              title="Flight24 Map"
              loading="lazy"
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="flex flex-col h-screen bg-black text-white overflow-hidden">
      {/* Header */}
      <header className="p-4 border-b border-zinc-800 bg-black/80 backdrop-blur-sm sticky top-0 z-10 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight text-amber-500">
          중동 항공상황 업데이트
        </h1>
        <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
      </header>

      {/* Main Content Area */}
      {renderContent()}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-zinc-950 border-t border-zinc-800 flex items-center justify-around px-4 pb-safe z-50">
        <button
          onClick={() => setActiveTab('x')}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'x' ? 'text-amber-500' : 'text-zinc-500'
          }`}
        >
          <Twitter size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">X 속보</span>
        </button>
        <button
          onClick={() => setActiveTab('news')}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'news' ? 'text-amber-500' : 'text-zinc-500'
          }`}
        >
          <Newspaper size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">뉴스</span>
        </button>
        <button
          onClick={() => setActiveTab('map')}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'map' ? 'text-amber-500' : 'text-zinc-500'
          }`}
        >
          <MapIcon size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Flight24</span>
        </button>
      </nav>
    </main>
  );
}
