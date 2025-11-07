'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiTrendingUp, FiShield, FiTruck, FiStar } from 'react-icons/fi';

export default function HomePage() {
  const features = [
    {
      icon: <FiShoppingBag />,
      title: 'محصولات متنوع',
      description: 'بیش از هزاران محصول با کیفیت',
    },
    {
      icon: <FiShield />,
      title: 'امنیت بالا',
      description: 'خرید امن و مطمئن',
    },
    {
      icon: <FiTruck />,
      title: 'ارسال سریع',
      description: 'ارسال در کمترین زمان',
    },
    {
      icon: <FiStar />,
      title: 'کیفیت عالی',
      description: 'محصولات با کیفیت و تضمین شده',
    },
  ];

  return (
    <div className="homepage">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="hero-section"
      >
        <div className="hero-content">
          <h1 className="hero-title">
            به فروشگاه اینترنتی ما خوش آمدید
          </h1>
          <p className="hero-subtitle">
            بهترین محصولات با بهترین قیمت را از ما خریداری کنید
          </p>
          <div className="hero-buttons">
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary btn-lg"
              >
                مشاهده محصولات
              </motion.button>
            </Link>
            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-outline-primary btn-lg"
              >
                ثبت‌نام کنید
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="features-section"
      >
        <h2 className="section-title">چرا ما را انتخاب کنید؟</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="feature-card"
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="cta-section"
      >
        <div className="cta-content">
          <h2 className="cta-title">آماده شروع خرید هستید؟</h2>
          <p className="cta-subtitle">
            همین حالا ثبت‌نام کنید و از تخفیف‌های ویژه بهره‌مند شوید
          </p>
          <Link href="/register">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary btn-lg"
            >
              شروع کنید
            </motion.button>
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
