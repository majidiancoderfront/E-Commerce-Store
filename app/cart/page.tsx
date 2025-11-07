'use client';

import { useCartStore } from '@/store/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { validateQuantity } from '@/lib/validation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
  } = useCartStore();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  if (!isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-5"
      >
        <h2 className="mb-4">لطفا ابتدا وارد حساب کاربری خود شوید</h2>
        <Link href="/login" className="btn btn-primary btn-lg">
          ورود به حساب کاربری
        </Link>
      </motion.div>
    );
  }

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-5"
      >
        <h2 className="mb-4">سبد خرید شما خالی است</h2>
        <Link href="/products" className="btn btn-primary btn-lg">
          مشاهده محصولات
        </Link>
      </motion.div>
    );
  }

  const handleCheckout = () => {
    router.push('/checkout');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="display-5">سبد خرید</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={clearCart}
          className="btn btn-outline-danger"
        >
          پاک کردن سبد خرید
        </motion.button>
      </div>

      <div className="row">
        <div className="col-lg-8">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="cart-item-card"
              >
                <div className="row align-items-center">
                    <div className="col-md-2">
                      <div className="position-relative" style={{ height: '100px', width: '100px' }}>
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-fit-contain"
                          sizes="100px"
                        />
                      </div>
                    </div>

                    <div className="col-md-4">
                      <Link
                        href={`/products/${item.id}`}
                        className="text-decoration-none text-dark"
                      >
                        <h5 className="card-title mb-2">{item.title}</h5>
                      </Link>
                      <p className="text-muted small mb-0">{item.category}</p>
                    </div>

                    <div className="col-md-3">
                      <div className="input-group">
                        <button
                          className="btn btn-outline-secondary"
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <input
                          type="number"
                          className="form-control text-center"
                          value={item.quantity}
                          min="1"
                          max="100"
                          onChange={(e) => {
                            const value = parseInt(e.target.value) || 1;
                            updateQuantity(item.id, validateQuantity(value));
                          }}
                        />
                        <button
                          className="btn btn-outline-secondary"
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="col-md-2 text-center">
                      <h5 className="text-primary mb-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </h5>
                      <small className="text-muted">
                        ${item.price.toFixed(2)} هر کدام
                      </small>
                    </div>

                    <div className="col-md-1 text-end">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeItem(item.id)}
                        className="btn btn-outline-danger btn-sm"
                        aria-label="حذف"
                      >
                        🗑️
                      </motion.button>
                    </div>
                  </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="col-lg-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card shadow-lg sticky-top"
            style={{ top: '100px' }}
          >
            <div className="card-body">
              <h3 className="card-title mb-4">خلاصه سفارش</h3>
              
              <div className="d-flex justify-content-between mb-3">
                <span>تعداد محصولات:</span>
                <strong>{getTotalItems()}</strong>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <h4>مجموع:</h4>
                <h4 className="text-primary">${getTotalPrice().toFixed(2)}</h4>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                className="btn btn-primary btn-lg w-100 mb-3"
              >
                ادامه خرید و پرداخت
              </motion.button>

              <Link href="/products" className="btn btn-outline-secondary w-100">
                ادامه خرید
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

