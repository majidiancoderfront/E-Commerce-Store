'use client';

import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export default function TestimonialsPage() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'علی احمدی',
      rating: 5,
      comment: 'خرید از این فروشگاه تجربه فوق‌العاده‌ای بود. محصولات با کیفیت و ارسال سریع. حتما دوباره خرید می‌کنم.',
      date: '1403/08/15',
    },
    {
      id: 2,
      name: 'مریم رضایی',
      rating: 5,
      comment: 'خدمات مشتریان عالی است و محصولات دقیقا مطابق با توضیحات هستند. قیمت‌ها هم بسیار مناسب است.',
      date: '1403/08/10',
    },
    {
      id: 3,
      name: 'حسین کریمی',
      rating: 5,
      comment: 'بهترین فروشگاه آنلاینی که تا حالا خرید کردم. کیفیت محصولات عالی و بسته‌بندی بسیار خوب.',
      date: '1403/08/05',
    },
    {
      id: 4,
      name: 'فاطمه محمدی',
      rating: 5,
      comment: 'پشتیبانی 24 ساعته و پاسخگویی سریع به سوالات. واقعا از خرید راضی هستم.',
      date: '1403/07/28',
    },
    {
      id: 5,
      name: 'رضا نوری',
      rating: 5,
      comment: 'ارسال سریع و بسته‌بندی محکم. محصولات با کیفیت و قیمت مناسب. پیشنهاد می‌کنم.',
      date: '1403/07/20',
    },
    {
      id: 6,
      name: 'سارا احمدی',
      rating: 5,
      comment: 'تنوع محصولات زیاد است و پیدا کردن محصول مورد نظر بسیار راحت است. طراحی سایت هم عالی است.',
      date: '1403/07/15',
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <FiStar
        key={index}
        className={index < rating ? 'star-filled' : 'star-empty'}
      />
    ));
  };

  return (
    <div className="testimonials-page">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="testimonials-hero"
      >
        <h1 className="testimonials-title">اعتماد مشتریان</h1>
        <p className="testimonials-subtitle">
          نظرات و تجربیات مشتریان ما مهمترین سرمایه ماست. در اینجا می‌توانید نظرات واقعی
          مشتریان ما را بخوانید.
        </p>
      </motion.section>

      {/* Stats */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="testimonials-stats"
      >
        <div className="row text-center">
          <div className="col-md-4">
            <div className="stat-box">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">مشتری راضی</div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stat-box">
              <div className="stat-number">4.9</div>
              <div className="stat-label">میانگین امتیاز</div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stat-box">
              <div className="stat-number">99%</div>
              <div className="stat-label">رضایت مشتری</div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Testimonials Grid */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="testimonials-grid-section"
      >
        <div className="row">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="col-md-6 col-lg-4 mb-4"
            >
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                    </svg>
                  </div>
                  <div className="testimonial-rating">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <p className="testimonial-comment">{testimonial.comment}</p>
                <div className="testimonial-footer">
                  <div className="testimonial-name">{testimonial.name}</div>
                  <div className="testimonial-date">{testimonial.date}</div>
                </div>
              </div>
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
        className="testimonials-cta"
      >
        <div className="cta-card">
          <h2 className="cta-title">تجربه خود را با ما به اشتراک بگذارید</h2>
          <p className="cta-subtitle">
            اگر از خرید خود راضی هستید، لطفا نظر خود را با ما و دیگر مشتریان به اشتراک بگذارید.
          </p>
        </div>
      </motion.section>
    </div>
  );
}

