import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Link, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';

import Navbar from './components/Navbar';
import Home from './pages/Home';

// Lazy-load Chatbot route for code-splitting
const Chatbot = lazy(() => import('./pages/Chatbot'));

// Hugging Face Space URL for pre-warming cold starts
const CHATBOT_SPACE_URL = 'https://abdullahtahir-my-chatbot.hf.space';
const PORTFOLIO_TITLE = 'Abdullah Tahir — Computer Vision & Agentic AI Engineer';

function RouteScroll() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    document.title = pathname === '/chat'
      ? 'AI Portfolio Assistant | Abdullah Tahir'
      : PORTFOLIO_TITLE;
    const target = pathname === '/' && hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key]);

  return null;
}

function App() {
  // Wake up Hugging Face Space when the website opens
  useEffect(() => {
    const wakeUpChatbot = () => {
      fetch(CHATBOT_SPACE_URL, {
        method: 'GET',
        mode: 'no-cors',
        cache: 'no-store',
      }).catch((error) => {
        console.error('Chatbot wake-up request failed:', error);
      });
    };

    wakeUpChatbot();
  }, []);

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-bg-base text-content-primary font-sans selection:bg-accent/30 selection:text-white">
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-surface-2 focus:px-4 focus:py-2">
            Skip to content
          </a>
          <Navbar />

          {/* Page Routes with Suspense fallback */}
          <Suspense
            fallback={
              <div role="status" className="flex h-dvh items-center justify-center bg-bg-base">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
                  <span className="text-sm text-content-muted">Loading page…</span>
                </div>
              </div>
            }
          >
            <RouteScroll />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/chat" element={<Chatbot />} />
              <Route path="*" element={
                <main id="main-content" tabIndex={-1} className="mx-auto max-w-3xl px-6 pb-20 pt-36">
                  <h1 className="font-display text-4xl font-bold">Page not found</h1>
                  <Link to="/" className="mt-5 inline-block text-accent-light underline underline-offset-4">Back to portfolio</Link>
                </main>
              } />
            </Routes>
          </Suspense>
        </div>
      </MotionConfig>
    </BrowserRouter>
  );
}

export default App;
