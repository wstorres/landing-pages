import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Home from '@/pages/Home';
import BlogIndex from '@/pages/BlogIndex';
import PostPage from '@/pages/PostPage';
import Contact from '@/pages/Contact';
import Privacy from '@/pages/Privacy';
import NotFound from '@/pages/NotFound';
import { initAttribution } from '@/lib/attribution';
import { trackEvent } from '@/lib/tracking';

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    initAttribution();
    trackEvent('page_view', { path: window.location.pathname });

    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (nextPath: string) => {
    window.history.pushState({}, '', nextPath);
    const clean = nextPath.split('?')[0];
    setPath(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    trackEvent('page_view', { path: clean });
  };

  const renderPage = () => {
    if (path === '/' || path === '') return <Home onNavigate={navigate} />;
    if (path === '/blog') return <BlogIndex onNavigate={navigate} />;
    if (path.startsWith('/blog/')) {
      return <PostPage slug={path.replace('/blog/', '')} onNavigate={navigate} />;
    }
    if (path.startsWith('/categoria/')) {
      return <BlogIndex categoryFilter={path.replace('/categoria/', '')} onNavigate={navigate} />;
    }
    if (path === '/contato') return <Contact />;
    if (path === '/privacidade') return <Privacy />;
    return <NotFound onNavigate={navigate} />;
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header currentPath={path} onNavigate={navigate} />
      <main id="conteudo-principal" className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
      <WhatsAppFloat />
    </div>
  );
}
