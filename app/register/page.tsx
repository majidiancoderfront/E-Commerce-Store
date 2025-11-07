'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useToast } from '@/components/Toast';
import { useAuth } from '@/contexts/AuthContext';
import { FiMail, FiLock, FiUser, FiShoppingBag, FiArrowLeft, FiCheck } from 'react-icons/fi';

export default function RegisterPage() {
  const router = useRouter();
  const { showToast, ToastComponent } = useToast();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      showToast('رمز عبور و تکرار آن مطابقت ندارند!', 'error');
      return;
    }

    if (formData.password.length < 6) {
      showToast('رمز عبور باید حداقل ۶ کاراکتر باشد!', 'error');
      return;
    }

    setLoading(true);

    const success = await register(formData.name, formData.email, formData.password);
    setLoading(false);

    if (success) {
      showToast('ثبت‌نام با موفقیت انجام شد!', 'success');
      router.push('/products');
    } else {
      showToast('این ایمیل قبلا ثبت شده است!', 'error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const passwordStrength = () => {
    const password = formData.password;
    if (password.length === 0) return { strength: 0, text: '' };
    if (password.length < 6) return { strength: 1, text: 'ضعیف' };
    if (password.length < 10) return { strength: 2, text: 'متوسط' };
    return { strength: 3, text: 'قوی' };
  };

  const strength = passwordStrength();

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
              <h2 className="illustration-title">به جمع ما بپیوندید!</h2>
              <p className="illustration-text">
                با ثبت‌نام در فروشگاه ما، از مزایای ویژه و تخفیف‌های خاص بهره‌مند شوید.
              </p>
              <div className="illustration-features">
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>تخفیف‌های ویژه برای اعضا</span>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>پیگیری سفارشات</span>
                </div>
                <div className="feature-item">
                  <span className="feature-check">✓</span>
                  <span>تاریخچه خرید</span>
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
                <h1 className="auth-title-modern">ثبت‌نام</h1>
                <p className="auth-subtitle-modern">
                  حساب کاربری جدید ایجاد کنید
                </p>
              </div>

              <form onSubmit={handleSubmit} className="auth-form-modern">
                <div className="form-group-modern">
                  <label htmlFor="name" className="form-label-modern">
                    <FiUser className="label-icon" />
                    نام و نام خانوادگی
                  </label>
                  <div className="input-wrapper">
                    <FiUser className="input-icon" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-input-modern"
                      placeholder="نام و نام خانوادگی خود را وارد کنید"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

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
                      placeholder="حداقل ۶ کاراکتر"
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
                  {formData.password && (
                    <div className="password-strength">
                      <div className="strength-bar">
                        <div
                          className={`strength-fill strength-${strength.strength}`}
                          style={{ width: `${(strength.strength / 3) * 100}%` }}
                        />
                      </div>
                      <span className="strength-text">{strength.text}</span>
                    </div>
                  )}
                </div>

                <div className="form-group-modern">
                  <label htmlFor="confirmPassword" className="form-label-modern">
                    <FiLock className="label-icon" />
                    تکرار رمز عبور
                  </label>
                  <div className="input-wrapper">
                    <FiLock className="input-icon" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      className="form-input-modern"
                      placeholder="رمز عبور را دوباره وارد کنید"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                  {formData.confirmPassword && (
                    <div className="password-match">
                      {formData.password === formData.confirmPassword ? (
                        <span className="match-success">
                          <FiCheck /> رمز عبور مطابقت دارد
                        </span>
                      ) : (
                        <span className="match-error">رمز عبور مطابقت ندارد</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="form-terms">
                  <label className="terms-checkbox">
                    <input type="checkbox" required />
                    <span>
                      با{' '}
                      <Link href="#" className="terms-link">
                        قوانین و مقررات
                      </Link>{' '}
                      موافقم
                    </span>
                  </label>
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
                      در حال ثبت‌نام...
                    </>
                  ) : (
                    'ثبت‌نام و ایجاد حساب کاربری'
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
                  ثبت‌نام با گوگل
                </button>
              </div>

              <div className="auth-footer">
                <p>
                  قبلا ثبت‌نام کرده‌اید؟{' '}
                  <Link href="/login" className="auth-link-modern">
                    وارد شوید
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
