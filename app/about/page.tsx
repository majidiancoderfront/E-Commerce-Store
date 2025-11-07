'use client';

import { motion } from 'framer-motion';
import { FiShoppingBag, FiUsers, FiAward, FiTarget, FiHeart, FiTrendingUp } from 'react-icons/fi';

export default function AboutPage() {
  const stats = [
    { icon: <FiShoppingBag />, number: '10,000+', label: 'محصول' },
    { icon: <FiUsers />, number: '50,000+', label: 'مشتری راضی' },
    { icon: <FiAward />, number: '15+', label: 'سال تجربه' },
    { icon: <FiTrendingUp />, number: '99%', label: 'رضایت مشتری' },
  ];

  const values = [
    {
      icon: <FiHeart />,
      title: 'رضایت مشتری',
      description: 'رضایت مشتریان ما اولویت اول ماست و تمام تلاش خود را برای ارائه بهترین خدمات انجام می‌دهیم.',
    },
    {
      icon: <FiAward />,
      title: 'کیفیت بالا',
      description: 'تمام محصولات ما با بالاترین استانداردهای کیفیت انتخاب و ارائه می‌شوند.',
    },
    {
      icon: <FiTarget />,
      title: 'تعهد',
      description: 'ما متعهد به ارائه بهترین تجربه خرید و پشتیبانی کامل از مشتریان خود هستیم.',
    },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="about-hero"
      >
        <h1 className="about-title">درباره ما</h1>
        <p className="about-subtitle">
          ما یک فروشگاه اینترنتی معتبر هستیم که با بیش از 15 سال تجربه در زمینه فروش آنلاین،
          بهترین محصولات را با قیمت مناسب به مشتریان خود ارائه می‌دهیم.
        </p>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="stats-section"
      >
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="stat-card"
            >
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Story Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="story-section"
      >
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="section-title">داستان ما</h2>
            <p className="story-text">
              فروشگاه اینترنتی ما در سال 2009 با هدف ارائه بهترین محصولات و خدمات به مشتریان
              تاسیس شد. از همان ابتدا، تمرکز ما بر روی کیفیت، قیمت مناسب و رضایت مشتری بوده است.
            </p>
            <p className="story-text">
              در طول این سال‌ها، ما توانسته‌ایم اعتماد هزاران مشتری را جلب کنیم و به یکی از
              معتبرترین فروشگاه‌های آنلاین تبدیل شویم. ما به طور مداوم در حال بهبود خدمات خود
              هستیم و همیشه سعی می‌کنیم تجربه خرید بهتری برای مشتریان خود فراهم کنیم.
            </p>
          </div>
          <div className="col-md-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="story-image"
            >
              <FiShoppingBag style={{ fontSize: '200px', opacity: 0.1 }} />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Values Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="values-section"
      >
        <h2 className="section-title text-center mb-5">ارزش‌های ما</h2>
        <div className="values-grid">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="value-card"
            >
              <div className="value-icon">{value.icon}</div>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-description">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Mission Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mission-section"
      >
        <div className="mission-card">
          <h2 className="mission-title">ماموریت ما</h2>
          <p className="mission-text">
            ماموریت ما این است که با ارائه بهترین محصولات و خدمات، تجربه خرید راحت و لذت‌بخشی
            را برای تمام مشتریان خود فراهم کنیم. ما معتقدیم که هر مشتری حق دارد بهترین کیفیت را
            با مناسب‌ترین قیمت دریافت کند.
          </p>
        </div>
      </motion.section>
    </div>
  );
}

