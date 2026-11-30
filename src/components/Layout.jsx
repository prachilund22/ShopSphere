import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { ScrollToTop } from './ScrollToTop';
import { Toasts } from './Toasts';
import { useShopSphere } from '../context/ShopSphereContext';

export function Layout() {
  const location = useLocation();
  const { currentUser } = useShopSphere();
  const hideFooter =
    location.pathname === '/login'
    || location.pathname === '/register'
    || (location.pathname === '/profile' && !currentUser);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-content">
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
      <Toasts />
      <ScrollToTop />
    </div>
  );
}
