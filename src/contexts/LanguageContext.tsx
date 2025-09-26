import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations = {
  en: {
    // Navigation
    home: 'Home',
    shisha: 'Shisha',
    cafe: 'Cafe',
    dashboard: 'Dashboard',
    login: 'Login',
    signup: 'Sign Up',
    logout: 'Logout',
    
    // Home Page
    heroTitle: 'Premium Shisha & Cafe Delivery',
    heroSubtitle: 'Experience the finest shisha and delicious cafe items delivered to your doorstep',
    rentShisha: 'Rent a Shisha',
    orderCafe: 'Order from Cafe',
    howItWorks: 'How It Works',
    step1: 'Login',
    step2: 'Choose',
    step3: 'Enjoy',
    step1Desc: 'Create your account or sign in',
    step2Desc: 'Select your favorite shisha and flavors',
    step3Desc: 'Enjoy premium quality at home',
    
    // Shisha Section
    selectShishaType: 'Select Shisha Type',
    selectFlavor: 'Choose Flavor',
    numberOfShots: 'Number of Shots',
    rentalType: 'Rental Type',
    hourly: 'Hourly',
    daily: 'Daily',
    dateTime: 'Date & Time',
    basePrice: 'Base Price',
    perShot: 'Per Shot',
    total: 'Total',
    addToCart: 'Add to Cart',
    
    // Cafe Section
    cafeMenu: 'Cafe Menu',
    icedCoffee: 'Iced Coffee',
    milkshakes: 'Milkshakes',
    smoothies: 'Smoothies',
    cheesecakes: 'Cheesecakes',
    cakes: 'Cakes',
    desserts: 'Other Desserts',
    
    // Checkout
    checkout: 'Checkout',
    orderSummary: 'Order Summary',
    continueToCafe: 'Continue to Cafe',
    continueToShisha: 'Continue to Shisha Packages',
    paymentMethod: 'Payment Method',
    cashOnDelivery: 'Cash on Delivery',
    onlinePayment: 'Online Payment',
    confirmBooking: 'Confirm Booking',
    
    // General
    price: 'Price',
    currency: 'EGP',
    quantity: 'Quantity',
    category: 'Category',
    available: 'Available',
    outOfStock: 'Out of Stock',
    loading: 'Loading...',
    error: 'Error occurred',
    success: 'Success',
    contact: 'Contact Us',
    support: 'Customer Support',
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    shisha: 'الشيشة',
    cafe: 'الكافيه',
    dashboard: 'لوحة التحكم',
    login: 'تسجيل دخول',
    signup: 'إنشاء حساب',
    logout: 'تسجيل خروج',
    
    // Home Page
    heroTitle: 'توصيل شيشة وكافيه مميز',
    heroSubtitle: 'استمتع بأفضل شيشة ومشروبات الكافيه اللذيذة توصل لباب البيت',
    rentShisha: 'استأجر شيشة',
    orderCafe: 'اطلب من الكافيه',
    howItWorks: 'كيف يعمل',
    step1: 'سجل دخول',
    step2: 'اختر',
    step3: 'استمتع',
    step1Desc: 'أنشئ حسابك أو سجل دخول',
    step2Desc: 'اختر الشيشة والنكهات المفضلة',
    step3Desc: 'استمتع بالجودة المميزة في البيت',
    
    // Shisha Section
    selectShishaType: 'اختر نوع الشيشة',
    selectFlavor: 'اختر النكهة',
    numberOfShots: 'عدد الشوت',
    rentalType: 'نوع الإيجار',
    hourly: 'بالساعة',
    daily: 'يومي',
    dateTime: 'التاريخ والوقت',
    basePrice: 'السعر الأساسي',
    perShot: 'لكل شوت',
    total: 'المجموع',
    addToCart: 'أضف للسلة',
    
    // Cafe Section
    cafeMenu: 'قائمة الكافيه',
    icedCoffee: 'قهوة مثلجة',
    milkshakes: 'ميلك شيك',
    smoothies: 'سموثي',
    cheesecakes: 'تشيز كيك',
    cakes: 'كيك',
    desserts: 'حلويات أخرى',
    
    // Checkout
    checkout: 'الدفع',
    orderSummary: 'ملخص الطلب',
    continueToCafe: 'الانتقال للكافيه',
    continueToShisha: 'الانتقال لباقات الشيشة',
    paymentMethod: 'طريقة الدفع',
    cashOnDelivery: 'الدفع عند الاستلام',
    onlinePayment: 'الدفع الإلكتروني',
    confirmBooking: 'تأكيد الحجز',
    
    // General
    price: 'السعر',
    currency: 'جنيه',
    quantity: 'الكمية',
    category: 'الفئة',
    available: 'متوفر',
    outOfStock: 'غير متوفر',
    loading: 'جاري التحميل...',
    error: 'حدث خطأ',
    success: 'تم بنجاح',
    contact: 'اتصل بنا',
    support: 'خدمة العملاء',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && ['en', 'ar'].includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};
