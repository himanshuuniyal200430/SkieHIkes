import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

const NotFound = () => {
  // Tell search engines not to index this page
  useEffect(() => {
    document.title = 'Page not found | Trek Skies';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, []);

  return (
    <div className="mtk-sans bg-[#FBF7EC] min-h-[60vh] flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-md">
        <div className="w-14 h-14 rounded-full border border-[#F59A1B] flex items-center justify-center mx-auto mb-6">
          <Compass size={26} className="text-[#F59A1B]" />
        </div>
        <p className="mtk-serif text-6xl text-[#0A2B4A] mb-3">404</p>
        <h1 className="mtk-serif text-2xl text-[#0A2B4A] mb-3">Looks like you wandered off the trail</h1>
        <p className="text-[#0A2B4A]/60 text-sm mb-8">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="bg-[#F59A1B] hover:bg-[#DD8610] text-[#072036] font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Back to home
          </Link>
          <Link
            to="/packages"
            className="border border-[#0A2B4A]/30 hover:border-[#0A2B4A] text-[#0A2B4A] font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Browse treks
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
