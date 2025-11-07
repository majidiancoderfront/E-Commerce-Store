'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  FiShoppingBag, 
  FiShoppingCart, 
  FiUser, 
  FiUserPlus, 
  FiSun, 
  FiMoon,
  FiHome,
  FiMenu,
  FiX,
  FiLogOut,
  FiInfo,
  FiStar
} from 'react-icons/fi';
import { useState } from 'react';

export default function Header() {
  const totalItems = useCartStore((state) => state.getTotalItems());
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="custom-header"
    >
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link href="/" className="logo">
            <FiShoppingBag className="logo-icon" />
            <span className="logo-text">فروشگاه اینترنتی</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <Link href="/" className="nav-link">
              <FiHome className="nav-icon" />
              <span>خانه</span>
            </Link>
            <Link href="/products" className="nav-link">
              <FiShoppingBag className="nav-icon" />
              <span>محصولات</span>
            </Link>
            <Link href="/about" className="nav-link">
              <FiInfo className="nav-icon" />
              <span>درباره ما</span>
            </Link>
            <Link href="/testimonials" className="nav-link">
              <FiStar className="nav-icon" />
              <span>اعتماد مشتریان</span>
            </Link>
            <Link href="/cart" className="nav-link cart-link position-relative">
              <FiShoppingCart className="nav-icon" />
              <span>سبد خرید</span>
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="cart-badge"
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>
            {isAuthenticated ? (
              <>
                <Link href="/dashboard" className="nav-link">
                  <FiUser className="nav-icon" />
                  <span>پنل کاربری</span>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="nav-link logout-btn"
                >
                  <FiLogOut className="nav-icon" />
                  <span>خروج</span>
                </motion.button>
              </>
            ) : (
              <>
                <Link href="/login" className="nav-link">
                  <FiUser className="nav-icon" />
                  <span>ورود</span>
                </Link>
                <Link href="/register" className="nav-link">
                  <FiUserPlus className="nav-icon" />
                  <span>ثبت‌نام</span>
                </Link>
              </>
            )}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="تغییر تم"
            >
              {theme === 'dark' ? (
                <FiSun className="theme-icon" />
              ) : (
                <FiMoon className="theme-icon" />
              )}
            </motion.button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="منو"
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-nav"
          >
            <Link href="/" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              <FiHome className="nav-icon" />
              <span>خانه</span>
            </Link>
            <Link href="/products" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              <FiShoppingBag className="nav-icon" />
              <span>محصولات</span>
            </Link>
            <Link href="/about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              <FiInfo className="nav-icon" />
              <span>درباره ما</span>
            </Link>
            <Link href="/testimonials" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              <FiStar className="nav-icon" />
              <span>اعتماد مشتریان</span>
            </Link>
            <Link 
              href="/cart" 
              className="mobile-nav-link position-relative" 
              onClick={() => setMobileMenuOpen(false)}
            >
              <FiShoppingCart className="nav-icon" />
              <span>سبد خرید</span>
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </Link>
                    {isAuthenticated ? (
                      <>
                        <Link href="/dashboard" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                          <FiUser className="nav-icon" />
                          <span>پنل کاربری</span>
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="mobile-nav-link logout-btn"
                        >
                          <FiLogOut className="nav-icon" />
                          <span>خروج</span>
                        </button>
                      </>
                    ) : (
              <>
                <Link href="/login" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                  <FiUser className="nav-icon" />
                  <span>ورود</span>
                </Link>
                <Link href="/register" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                  <FiUserPlus className="nav-icon" />
                  <span>ثبت‌نام</span>
                </Link>
              </>
            )}
            <button
              onClick={() => {
                toggleTheme();
                setMobileMenuOpen(false);
              }}
              className="mobile-nav-link theme-toggle-mobile"
            >
              {theme === 'dark' ? (
                <>
                  <FiSun className="nav-icon" />
                  <span>تم روشن</span>
                </>
              ) : (
                <>
                  <FiMoon className="nav-icon" />
                  <span>تم تاریک</span>
                </>
              )}
            </button>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
