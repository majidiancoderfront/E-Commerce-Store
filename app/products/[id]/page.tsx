'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Product } from '@/types';
import { fetchProduct } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import { validateProductId } from '@/lib/validation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useToast } from '@/components/Toast';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = validateProductId(params.id);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const addItem = useCartStore((state) => state.addItem);
  const { showToast, ToastComponent } = useToast();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    async function loadProduct() {
      if (!productId) {
        setError('شناسه محصول نامعتبر است.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await fetchProduct(productId);
        setProduct(data);
      } catch (err) {
        setError('خطا در بارگذاری محصول. لطفا دوباره تلاش کنید.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      showToast('لطفا ابتدا وارد حساب کاربری خود شوید!', 'error');
      router.push('/login');
      return;
    }

    if (product) {
      addItem(product);
      showToast('محصول به سبد خرید اضافه شد!', 'success');
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">در حال بارگذاری...</span>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="error-message">
        <h3>خطا</h3>
        <p>{error || 'محصول یافت نشد'}</p>
        <Link href="/" className="btn btn-primary mt-3">
          بازگشت به صفحه اصلی
        </Link>
      </div>
    );
  }

  return (
    <>
      <ToastComponent />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link href="/" className="btn btn-outline-secondary mb-4">
          ← بازگشت به صفحه اصلی
        </Link>

      <div className="row">
        <div className="col-md-6 mb-4">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="product-detail-image"
            style={{ height: '500px' }}
          >
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-fit-contain p-4"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </div>

        <div className="col-md-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="badge bg-secondary mb-2">{product.category}</span>
            <h1 className="display-5 mb-3">{product.title}</h1>
            
            <div className="mb-3">
              <span className="text-muted">امتیاز: </span>
              <span className="fw-bold">⭐ {product.rating.rate}</span>
              <span className="text-muted ms-2">({product.rating.count} نظر)</span>
            </div>

            <div className="mb-4">
              <h2 className="text-primary display-4">${product.price.toFixed(2)}</h2>
            </div>

            <div className="mb-4">
              <h4>توضیحات:</h4>
              <p className="text-muted">{product.description}</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="btn btn-primary btn-lg w-100"
            >
              افزودن به سبد خرید
            </motion.button>
          </motion.div>
        </div>
      </div>
      </motion.div>
    </>
  );
}

