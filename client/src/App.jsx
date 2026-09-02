import { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import AppRoutes from './routes/AppRoutes';
import Sidebar from './components/common/Sidebar';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import './styles/index.css';

/* ── THEME CONTEXT (built-in, no separate file needed) ── */
export const ThemeCtx = createContext({ theme: 'light', toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('nxb-theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nxb-theme', theme);
  }, [theme]);

  const toggle = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <ThemeCtx.Provider value={{ theme, toggle }}>
      {children}
    </ThemeCtx.Provider>
  );
}

/* ── LAYOUT ── */
const PUBLIC_PATHS = ['/', '/login', '/register', '/forgot-password'];

function Layout() {
  const { user } = useSelector(s => s.auth);
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isPublic = PUBLIC_PATHS.includes(pathname);
  if (!user || isPublic) return <AppRoutes />;

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main style={{ paddingTop: 'var(--topbar-h)', minHeight: 'calc(100vh - var(--topbar-h))' }}>
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </div>
  );
}

/* ── APP ── */
export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Toaster position="top-right" toastOptions={{
          style: { fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 500 },
        }} />
        <Layout />
      </BrowserRouter>
    </ThemeProvider>
  );
}