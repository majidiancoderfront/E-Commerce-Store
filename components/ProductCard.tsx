'use client';

import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useToast } from '@/components/Toast';

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { showToast, ToastComponent } = useToast();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      showToast('لطفا ابتدا وارد حساب کاربری خود شوید!', 'error');
      router.push('/login');
      return;
    }
    
    addItem(product);
    showToast('محصول به سبد خرید اضافه شد!', 'success');
  };

  return (
    <>
      <ToastComponent />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="col-md-6 col-lg-4 col-xl-3 mb-4"
      >
        <div className="product-card">
          <Link href={`/products/${product.id}`} className="text-decoration-none">
            <div className="product-card-image">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-fit-contain p-3"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          </Link>
          
          <div className="product-card-body">
            <Link href={`/products/${product.id}`} className="text-decoration-none">
              <h5 className="product-card-title">
                {product.title}
              </h5>
            </Link>
            
            <div className="mb-2">
              <span className="product-card-category">{product.category}</span>
              <div className="product-card-rating">
                <span>⭐ {product.rating.rate}</span>
                <span>({product.rating.count} نظر)</span>
              </div>
            </div>
            
            <div className="mt-auto">
              <div className="product-card-price">
                ${product.price.toFixed(2)}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                className="btn btn-primary w-100"
              >
                افزودن به سبد خرید
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

