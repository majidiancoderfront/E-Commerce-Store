'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { useToast } from '@/components/Toast';
import { FiCreditCard, FiMapPin, FiPhone, FiMail, FiCheckCircle } from 'react-icons/fi';

export default function CheckoutPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { items, getTotalPrice, getTotalItems, clearCart } = useCartStore();
  const { showToast, ToastComponent } = useToast();
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    address: '',
    phone: '',
    paymentMethod: 'cash',
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push('/login');
      return;
    }

    if (mounted && items.length === 0) {
      router.push('/cart');
      return;
    }
  }, [mounted, isAuthenticated, items.length, router]);

  if (!mounted) {
    return null;
  }

  if (!isAuthenticated || items.length === 0) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // شبیه‌سازی پرداخت
    setTimeout(() => {
      // ایجاد سفارش
      if (user) {
        const order = {
          id: Date.now().toString(),
          orderNumber: `ORD-${Date.now()}`,
          date: new Date().toLocaleDateString('fa-IR'),
          status: formData.paymentMethod === 'cash' ? 'pending' : 'processing',
          total: getTotalPrice(),
          items: items.map((item) => ({
            id: item.id,
            name: item.title,
            quantity: item.quantity,
            price: item.price,
            image: item.image,
          })),
        };

        // ذخیره سفارش در localStorage
        const savedOrders = localStorage.getItem(`user_${user.id}_orders`);
        const orders = savedOrders ? JSON.parse(savedOrders) : [];
        orders.unshift(order); // اضافه کردن به ابتدای لیست
        localStorage.setItem(`user_${user.id}_orders`, JSON.stringify(orders));
      }

      setLoading(false);
      showToast('سفارش شما با موفقیت ثبت شد!', 'success');
      clearCart();
      setTimeout(() => {
        // هدایت به پنل کاربری با تب سفارشات
        router.push('/dashboard?tab=orders');
      }, 2000);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <ToastComponent />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="checkout-page"
      >
        <h1 className="display-5 mb-4">تکمیل سفارش</h1>

        <div className="row">
          <div className="col-lg-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="checkout-card mb-4"
            >
              <h3 className="mb-4">
                <FiMapPin className="me-2" />
                اطلاعات ارسال
              </h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">نام و نام خانوادگی</label>
                  <input
                    type="text"
                    className="form-control"
                    value={user?.name || ''}
                    disabled
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">ایمیل</label>
                  <input
                    type="email"
                    className="form-control"
                    value={user?.email || ''}
                    disabled
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">
                    <FiPhone className="me-2" />
                    شماره تماس
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-control"
                    placeholder="09123456789"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="address" className="form-label">
                    <FiMapPin className="me-2" />
                    آدرس ارسال
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    className="form-control"
                    rows={4}
                    placeholder="آدرس کامل خود را وارد کنید"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="paymentMethod" className="form-label">
                    <FiCreditCard className="me-2" />
                    روش پرداخت
                  </label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    className="form-select"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    required
                  >
                    <option value="cash">پرداخت در محل</option>
                    <option value="online">پرداخت آنلاین</option>
                  </select>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="btn btn-primary btn-lg w-100"
                  disabled={loading}
                >
                  {loading ? 'در حال پردازش...' : 'تایید و پرداخت'}
                </motion.button>
              </form>
            </motion.div>
          </div>

          <div className="col-lg-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="checkout-summary"
            >
              <h3 className="mb-4">خلاصه سفارش</h3>
              
              <div className="summary-item">
                <span>تعداد محصولات:</span>
                <strong>{getTotalItems()}</strong>
              </div>

              <div className="summary-item">
                <span>مجموع:</span>
                <strong className="text-primary">${getTotalPrice().toFixed(2)}</strong>
              </div>

              <hr />

              <div className="summary-total">
                <span>مبلغ قابل پرداخت:</span>
                <h4 className="text-primary mb-0">${getTotalPrice().toFixed(2)}</h4>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

