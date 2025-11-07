'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FiShoppingBag,
  FiMail,
  FiPhone,
  FiMapPin,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiGithub
} from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="custom-footer">
      <div className="container">
        <div className="footer-content">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="footer-section"
          >
            <div className="footer-logo">
              <FiShoppingBag className="footer-logo-icon" />
              <h3>فروشگاه اینترنتی</h3>
            </div>
            <p className="footer-description">
              بهترین مقصد برای خرید آنلاین با کیفیت بالا و قیمت مناسب
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="فیسبوک">
                <FiFacebook />
              </a>
              <a href="#" className="social-link" aria-label="اینستاگرام">
                <FiInstagram />
              </a>
              <a href="#" className="social-link" aria-label="توییتر">
                <FiTwitter />
              </a>
              <a href="#" className="social-link" aria-label="گیت‌هاب">
                <FiGithub />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="footer-section"
          >
            <h4 className="footer-title">لینک‌های سریع</h4>
            <ul className="footer-links">
              <li>
                <Link href="/">خانه</Link>
              </li>
              <li>
                <Link href="/products">محصولات</Link>
              </li>
              <li>
                <Link href="/about">درباره ما</Link>
              </li>
              <li>
                <Link href="/testimonials">اعتماد مشتریان</Link>
              </li>
              <li>
                <Link href="/cart">سبد خرید</Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="footer-section"
          >
            <h4 className="footer-title">تماس با ما</h4>
            <ul className="footer-contact">
              <li>
                <FiMapPin className="contact-icon" />
                <span>تهران، خیابان ولیعصر</span>
              </li>
              <li>
                <FiPhone className="contact-icon" />
                <span>021-12345678</span>
              </li>
              <li>
                <FiMail className="contact-icon" />
                <span>info@store.com</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            © {currentYear} فروشگاه اینترنتی. تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}

