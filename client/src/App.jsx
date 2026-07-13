import { useState } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import AppRoutes from './routes/AppRoutes';
import Sidebar   from './components/common/Sidebar';
import Navbar    from './components/common/Navbar';
import Footer    from './components/common/Footer';
import { ThemeProvider } from './components/context/ThemeContext';
import './styles/index.css';

const PUBLIC_PATHS = ['/', '/login', '/register', '/forgot-password'];

function Layout() {
  const { user } = useSelector(s => s.auth);
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isPublicPage = PUBLIC_PATHS.includes(pathname);
  if (!user || isPublicPage) return <AppRoutes />;

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main style={{ minHeight: 'calc(100vh - var(--topbar-h) - 48px)', paddingTop: 'var(--topbar-h)' }}>
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Toaster position="top-right" toastOptions={{ style: { fontFamily: 'DM Sans, sans-serif', fontWeight: 600 } }} />
        <Layout />
      </BrowserRouter>
    </ThemeProvider>
  );
}