'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/Toast';
import Image from 'next/image';
import {
  FiUser,
  FiShoppingBag,
  FiMapPin,
  FiLock,
  FiSettings,
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiCheck,
  FiX,
  FiHome,
  FiMail,
  FiPhone,
  FiCalendar,
  FiPackage,
  FiDollarSign,
  FiTrendingUp,
  FiCreditCard,
} from 'react-icons/fi';

type TabType = 'dashboard' | 'profile' | 'orders' | 'addresses' | 'password' | 'settings';

interface Address {
  id: string;
  title: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
    image: string;
  }>;
}

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isAuthenticated, updateUser } = useAuth();
  const { showToast, ToastComponent } = useToast();
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [loading, setLoading] = useState(false);

  // Profile state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    birthDate: '',
  });

  // Addresses state
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [addressForm, setAddressForm] = useState<Omit<Address, 'id'>>({
    title: '',
    fullName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    isDefault: false,
  });

  // Password state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Orders state
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // بررسی query parameter برای تنظیم تب
    const tabParam = searchParams.get('tab');
    if (tabParam && ['dashboard', 'profile', 'orders', 'addresses', 'password', 'settings'].includes(tabParam)) {
      setActiveTab(tabParam as TabType);
    }

    // Load user data
    if (user) {
      setProfileData({
        name: user.name,
        email: user.email,
        phone: localStorage.getItem(`user_${user.id}_phone`) || '',
        birthDate: localStorage.getItem(`user_${user.id}_birthDate`) || '',
      });
    }

    // Load addresses
    const savedAddresses = localStorage.getItem(`user_${user?.id}_addresses`);
    if (savedAddresses) {
      setAddresses(JSON.parse(savedAddresses));
    }

    // Load orders
    const loadOrders = () => {
      if (user) {
        const savedOrders = localStorage.getItem(`user_${user.id}_orders`);
        if (savedOrders) {
          setOrders(JSON.parse(savedOrders));
        }
      }
    };

    loadOrders();

    // گوش دادن به تغییرات localStorage برای به‌روزرسانی سفارشات
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `user_${user?.id}_orders`) {
        loadOrders();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // بررسی تغییرات localStorage هر 1 ثانیه (برای تغییرات در همان تب)
    const interval = setInterval(() => {
      if (user) {
        const savedOrders = localStorage.getItem(`user_${user.id}_orders`);
        if (savedOrders) {
          const newOrders = JSON.parse(savedOrders);
          setOrders((prevOrders) => {
            if (JSON.stringify(newOrders) !== JSON.stringify(prevOrders)) {
              return newOrders;
            }
            return prevOrders;
          });
        }
      }
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [user, isAuthenticated, router, searchParams]);

  if (!isAuthenticated) {
    return null;
  }

  // Dashboard Stats
  const stats = {
    totalOrders: orders.length,
    totalSpent: orders.reduce((sum, order) => sum + order.total, 0),
    pendingOrders: orders.filter((o) => o.status === 'pending' || o.status === 'processing').length,
    completedOrders: orders.filter((o) => o.status === 'delivered').length,
  };

  // Profile handlers
  const handleProfileUpdate = async () => {
    setLoading(true);
    try {
      // Save to localStorage
      if (user) {
        localStorage.setItem(`user_${user.id}_phone`, profileData.phone);
        localStorage.setItem(`user_${user.id}_birthDate`, profileData.birthDate);
        
        // Update user name if changed
        if (profileData.name !== user.name) {
          updateUser({ ...user, name: profileData.name });
        }
      }
      
      showToast('اطلاعات با موفقیت به‌روزرسانی شد', 'success');
    } catch (error) {
      showToast('خطا در به‌روزرسانی اطلاعات', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Address handlers
  const handleAddAddress = () => {
    setEditingAddress(null);
    setAddressForm({
      title: '',
      fullName: profileData.name,
      phone: profileData.phone,
      address: '',
      city: '',
      postalCode: '',
      isDefault: addresses.length === 0,
    });
    setShowAddressForm(true);
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setAddressForm({ ...address });
    setShowAddressForm(true);
  };

  const handleSaveAddress = () => {
    if (!user) return;

    let updatedAddresses: Address[];
    let currentAddressId: string;

    if (editingAddress) {
      currentAddressId = editingAddress.id;
      updatedAddresses = addresses.map((addr) =>
        addr.id === editingAddress.id ? { ...addressForm, id: editingAddress.id } : addr
      );
    } else {
      currentAddressId = Date.now().toString();
      const newAddress: Address = {
        ...addressForm,
        id: currentAddressId,
      };
      updatedAddresses = [...addresses, newAddress];
    }

    // If this is default, unset others
    if (addressForm.isDefault) {
      updatedAddresses = updatedAddresses.map((addr) =>
        addr.id === currentAddressId
          ? { ...addr, isDefault: true }
          : { ...addr, isDefault: false }
      );
    }

    setAddresses(updatedAddresses);
    localStorage.setItem(`user_${user.id}_addresses`, JSON.stringify(updatedAddresses));
    setShowAddressForm(false);
    setEditingAddress(null);
    showToast(editingAddress ? 'آدرس به‌روزرسانی شد' : 'آدرس اضافه شد', 'success');
  };

  const handleDeleteAddress = (id: string) => {
    if (!user) return;
    const updatedAddresses = addresses.filter((addr) => addr.id !== id);
    setAddresses(updatedAddresses);
    localStorage.setItem(`user_${user.id}_addresses`, JSON.stringify(updatedAddresses));
    showToast('آدرس حذف شد', 'success');
  };

  // Password handler
  const handlePasswordChange = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showToast('رمز عبور و تکرار آن مطابقت ندارند', 'error');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      showToast('رمز عبور باید حداقل ۶ کاراکتر باشد', 'error');
      return;
    }

    setLoading(true);
    try {
      // Update password in localStorage
      const savedUsers = localStorage.getItem('users');
      if (savedUsers && user) {
        const users = JSON.parse(savedUsers);
        const userIndex = users.findIndex((u: any) => u.id === user.id);
        if (userIndex !== -1) {
          users[userIndex].password = passwordData.newPassword;
          localStorage.setItem('users', JSON.stringify(users));
        }
      }

      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      showToast('رمز عبور با موفقیت تغییر کرد', 'success');
    } catch (error) {
      showToast('خطا در تغییر رمز عبور', 'error');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'dashboard' as TabType, label: 'داشبورد', icon: FiHome },
    { id: 'profile' as TabType, label: 'اطلاعات شخصی', icon: FiUser },
    { id: 'orders' as TabType, label: 'سفارشات', icon: FiShoppingBag },
    { id: 'addresses' as TabType, label: 'آدرس‌ها', icon: FiMapPin },
    { id: 'password' as TabType, label: 'تغییر رمز عبور', icon: FiLock },
    { id: 'settings' as TabType, label: 'تنظیمات', icon: FiSettings },
  ];

  return (
    <>
      <ToastComponent />
      <div className="dashboard-container">
        <div className="dashboard-sidebar">
          <div className="sidebar-header">
            <div className="user-avatar">
              <FiUser />
            </div>
            <h3>{user?.name}</h3>
            <p>{user?.email}</p>
          </div>

          <nav className="sidebar-nav">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                >
                  <Icon />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="dashboard-content">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="dashboard-tab"
              >
                <h2 className="tab-title">داشبورد</h2>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                      <FiShoppingBag />
                    </div>
                    <div className="stat-info">
                      <h3>{stats.totalOrders}</h3>
                      <p>کل سفارشات</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                      <FiDollarSign />
                    </div>
                    <div className="stat-info">
                      <h3>{stats.totalSpent.toLocaleString('fa-IR')} تومان</h3>
                      <p>کل خریدها</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                      <FiPackage />
                    </div>
                    <div className="stat-info">
                      <h3>{stats.pendingOrders}</h3>
                      <p>سفارشات در حال پردازش</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ec4899, #db2777)' }}>
                      <FiTrendingUp />
                    </div>
                    <div className="stat-info">
                      <h3>{stats.completedOrders}</h3>
                      <p>سفارشات تحویل شده</p>
                    </div>
                  </div>
                </div>

                {orders.length > 0 && (
                  <div className="recent-orders">
                    <h3 className="section-title">آخرین سفارشات</h3>
                    <div className="orders-list">
                      {orders.slice(0, 5).map((order) => (
                        <div key={order.id} className="order-item">
                          <div className="order-info">
                            <span className="order-number">#{order.orderNumber}</span>
                            <span className="order-date">{order.date}</span>
                            <span className={`order-status status-${order.status}`}>
                              {order.status === 'pending' && 'در انتظار'}
                              {order.status === 'processing' && 'در حال پردازش'}
                              {order.status === 'shipped' && 'ارسال شده'}
                              {order.status === 'delivered' && 'تحویل داده شده'}
                              {order.status === 'cancelled' && 'لغو شده'}
                            </span>
                          </div>
                          <div className="order-total">{order.total.toLocaleString('fa-IR')} تومان</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="dashboard-tab"
              >
                <h2 className="tab-title">اطلاعات شخصی</h2>
                <div className="profile-form">
                  <div className="form-group-modern">
                    <label className="form-label-modern">
                      <FiUser className="label-icon" />
                      نام و نام خانوادگی
                    </label>
                    <input
                      type="text"
                      className="form-input-modern"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group-modern">
                    <label className="form-label-modern">
                      <FiMail className="label-icon" />
                      ایمیل
                    </label>
                    <input
                      type="email"
                      className="form-input-modern"
                      value={profileData.email}
                      disabled
                    />
                  </div>
                  <div className="form-group-modern">
                    <label className="form-label-modern">
                      <FiPhone className="label-icon" />
                      شماره تماس
                    </label>
                    <input
                      type="tel"
                      className="form-input-modern"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      placeholder="09123456789"
                    />
                  </div>
                  <div className="form-group-modern">
                    <label className="form-label-modern">
                      <FiCalendar className="label-icon" />
                      تاریخ تولد
                    </label>
                    <input
                      type="date"
                      className="form-input-modern"
                      value={profileData.birthDate}
                      onChange={(e) => setProfileData({ ...profileData, birthDate: e.target.value })}
                    />
                  </div>
                  <button
                    onClick={handleProfileUpdate}
                    disabled={loading}
                    className="auth-submit-btn-modern"
                  >
                    {loading ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="dashboard-tab"
              >
                <h2 className="tab-title">سفارشات من</h2>
                {orders.length === 0 ? (
                  <div className="empty-state">
                    <FiShoppingBag size={64} />
                    <h3>هنوز سفارشی ثبت نکرده‌اید</h3>
                    <p>برای مشاهده سفارشات خود، ابتدا خرید کنید</p>
                  </div>
                ) : (
                  <div className="orders-container">
                    {orders.map((order) => (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <div>
                            <span className="order-number">سفارش #{order.orderNumber}</span>
                            <span className="order-date">{order.date}</span>
                          </div>
                          <span className={`order-status status-${order.status}`}>
                            {order.status === 'pending' && 'در انتظار'}
                            {order.status === 'processing' && 'در حال پردازش'}
                            {order.status === 'shipped' && 'ارسال شده'}
                            {order.status === 'delivered' && 'تحویل داده شده'}
                            {order.status === 'cancelled' && 'لغو شده'}
                          </span>
                        </div>
                        <div className="order-items">
                          {order.items.map((item) => (
                            <div key={item.id} className="order-item-row">
                              <div style={{ position: 'relative', width: '60px', height: '60px' }}>
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  fill
                                  className="order-item-image"
                                  style={{ objectFit: 'cover' }}
                                  sizes="60px"
                                />
                              </div>
                              <div className="order-item-info">
                                <h4>{item.name}</h4>
                                <p>تعداد: {item.quantity} × {item.price.toLocaleString('fa-IR')} تومان</p>
                              </div>
                              <div className="order-item-total">
                                {(item.quantity * item.price).toLocaleString('fa-IR')} تومان
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="order-footer">
                          <div className="order-total">
                            <strong>جمع کل: {order.total.toLocaleString('fa-IR')} تومان</strong>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'addresses' && (
              <motion.div
                key="addresses"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="dashboard-tab"
              >
                <div className="tab-header">
                  <h2 className="tab-title">آدرس‌های من</h2>
                  <button onClick={handleAddAddress} className="btn-add">
                    <FiPlus /> افزودن آدرس جدید
                  </button>
                </div>

                {addresses.length === 0 && !showAddressForm ? (
                  <div className="empty-state">
                    <FiMapPin size={64} />
                    <h3>هنوز آدرسی ثبت نکرده‌اید</h3>
                    <button onClick={handleAddAddress} className="auth-submit-btn-modern">
                      افزودن آدرس جدید
                    </button>
                  </div>
                ) : (
                  <>
                    {showAddressForm && (
                      <div className="address-form-modal">
                        <div className="address-form-card">
                          <div className="form-header">
                            <h3>{editingAddress ? 'ویرایش آدرس' : 'افزودن آدرس جدید'}</h3>
                            <button onClick={() => setShowAddressForm(false)} className="close-btn">
                              <FiX />
                            </button>
                          </div>
                          <div className="form-group-modern">
                            <label className="form-label-modern">عنوان آدرس</label>
                            <input
                              type="text"
                              className="form-input-modern"
                              value={addressForm.title}
                              onChange={(e) => setAddressForm({ ...addressForm, title: e.target.value })}
                              placeholder="مثلا: خانه، محل کار"
                            />
                          </div>
                          <div className="form-group-modern">
                            <label className="form-label-modern">نام و نام خانوادگی</label>
                            <input
                              type="text"
                              className="form-input-modern"
                              value={addressForm.fullName}
                              onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                            />
                          </div>
                          <div className="form-group-modern">
                            <label className="form-label-modern">شماره تماس</label>
                            <input
                              type="tel"
                              className="form-input-modern"
                              value={addressForm.phone}
                              onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                            />
                          </div>
                          <div className="form-group-modern">
                            <label className="form-label-modern">آدرس</label>
                            <textarea
                              className="form-input-modern"
                              rows={3}
                              value={addressForm.address}
                              onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })}
                            />
                          </div>
                          <div className="form-row">
                            <div className="form-group-modern">
                              <label className="form-label-modern">شهر</label>
                              <input
                                type="text"
                                className="form-input-modern"
                                value={addressForm.city}
                                onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                              />
                            </div>
                            <div className="form-group-modern">
                              <label className="form-label-modern">کد پستی</label>
                              <input
                                type="text"
                                className="form-input-modern"
                                value={addressForm.postalCode}
                                onChange={(e) => setAddressForm({ ...addressForm, postalCode: e.target.value })}
                              />
                            </div>
                          </div>
                          <div className="form-group-modern">
                            <label className="remember-me">
                              <input
                                type="checkbox"
                                checked={addressForm.isDefault}
                                onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                              />
                              <span>تنظیم به عنوان آدرس پیش‌فرض</span>
                            </label>
                          </div>
                          <div className="form-actions">
                            <button onClick={() => setShowAddressForm(false)} className="btn-cancel">
                              انصراف
                            </button>
                            <button onClick={handleSaveAddress} className="auth-submit-btn-modern">
                              ذخیره آدرس
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="addresses-grid">
                      {addresses.map((address) => (
                        <div key={address.id} className="address-card">
                          {address.isDefault && <span className="default-badge">پیش‌فرض</span>}
                          <h4>{address.title}</h4>
                          <p className="address-name">{address.fullName}</p>
                          <p className="address-phone">{address.phone}</p>
                          <p className="address-text">{address.address}</p>
                          <p className="address-city">
                            {address.city} - کد پستی: {address.postalCode}
                          </p>
                          <div className="address-actions">
                            <button onClick={() => handleEditAddress(address)} className="btn-edit">
                              <FiEdit2 /> ویرایش
                            </button>
                            <button onClick={() => handleDeleteAddress(address.id)} className="btn-delete">
                              <FiTrash2 /> حذف
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {activeTab === 'password' && (
              <motion.div
                key="password"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="dashboard-tab"
              >
                <h2 className="tab-title">تغییر رمز عبور</h2>
                <div className="profile-form">
                  <div className="form-group-modern">
                    <label className="form-label-modern">
                      <FiLock className="label-icon" />
                      رمز عبور فعلی
                    </label>
                    <input
                      type="password"
                      className="form-input-modern"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    />
                  </div>
                  <div className="form-group-modern">
                    <label className="form-label-modern">
                      <FiLock className="label-icon" />
                      رمز عبور جدید
                    </label>
                    <input
                      type="password"
                      className="form-input-modern"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    />
                  </div>
                  <div className="form-group-modern">
                    <label className="form-label-modern">
                      <FiLock className="label-icon" />
                      تکرار رمز عبور جدید
                    </label>
                    <input
                      type="password"
                      className="form-input-modern"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    />
                  </div>
                  <button
                    onClick={handlePasswordChange}
                    disabled={loading}
                    className="auth-submit-btn-modern"
                  >
                    {loading ? 'در حال تغییر...' : 'تغییر رمز عبور'}
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="dashboard-tab"
              >
                <h2 className="tab-title">تنظیمات</h2>
                <div className="settings-list">
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>اعلان‌های ایمیل</h4>
                      <p>دریافت اعلان‌های مربوط به سفارشات و تخفیف‌ها</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>اعلان‌های پیامکی</h4>
                      <p>دریافت اعلان‌های مربوط به سفارشات از طریق پیامک</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>خبرنامه</h4>
                      <p>دریافت آخرین اخبار و تخفیف‌های ویژه</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="dashboard-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <div>در حال بارگذاری...</div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}

