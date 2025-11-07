'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useToast } from '@/components/Toast';
import { useAuth } from '@/contexts/AuthContext';
import { FiMail, FiLock, FiUser, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';

export default function LoginPage() {
  const router = useRouter();
  const { showToast, ToastComponent } = useToast();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const success = await login(formData.email, formData.password);
    setLoading(false);

    if (success) {
      showToast('ورود با موفقیت انجام شد!', 'success');
      router.push('/products');
    } else {
      showToast('ایمیل یا رمز عبور اشتباه است!', 'error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <ToastComponent />
      <div className="auth-page-wrapper">
        <div className="auth-container-modern">
          {/* Left Side - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="auth-illustration"
          >
            <div className="illustration-content">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="illustration-icon"
              >
                <FiShoppingBag />
              </motion.div>
              <h2 className="illustration-title">خوش آمدید!</h2>
              <p className="illustration-text">
                به فروشگاه اینترنتی ما خوش آمدید. وارد حساب کاربری خود شوید و از خرید لذت ببرید.
              </p>
              <div className="illustration-features">
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>خرید امن و مطمئن</span>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>پشتیبانی 24 ساعته</span>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>ارسال سریع</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="auth-form-wrapper"
          >
            <div className="auth-card-modern">
              <Link href="/" className="back-link">
                <FiArrowLeft />
                <span>بازگشت به صفحه اصلی</span>
              </Link>

              <div className="auth-header">
                <h1 className="auth-title-modern">ورود به حساب کاربری</h1>
                <p className="auth-subtitle-modern">
                  لطفا اطلاعات خود را وارد کنید
                </p>
              </div>

              <form onSubmit={handleSubmit} className="auth-form-modern">
                <div className="form-group-modern">
                  <label htmlFor="email" className="form-label-modern">
                    <FiMail className="label-icon" />
                    ایمیل
                  </label>
                  <div className="input-wrapper">
                    <FiMail className="input-icon" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-input-modern"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group-modern">
                  <label htmlFor="password" className="form-label-modern">
                    <FiLock className="label-icon" />
                    رمز عبور
                  </label>
                  <div className="input-wrapper">
                    <FiLock className="input-icon" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      className="form-input-modern"
                      placeholder="رمز عبور خود را وارد کنید"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>

                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" />
                    <span>مرا به خاطر بسپار</span>
                  </label>
                  <Link href="#" className="forgot-password">
                    رمز عبور را فراموش کرده‌اید؟
                  </Link>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="auth-submit-btn-modern"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      در حال ورود...
                    </>
                  ) : (
                    'ورود به حساب کاربری'
                  )}
                </motion.button>
              </form>

              <div className="auth-divider">
                <span>یا</span>
              </div>

              <div className="social-login">
                <button type="button" className="social-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  ورود با گوگل
                </button>
              </div>

              <div className="auth-footer">
                <p>
                  حساب کاربری ندارید؟{' '}
                  <Link href="/register" className="auth-link-modern">
                    ثبت‌نام کنید
                  </Link>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
