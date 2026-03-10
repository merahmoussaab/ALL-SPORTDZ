"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar' | 'fr';

interface Translations {
    [key: string]: {
        [key in Language]: string;
    };
}

const translations: Translations = {
    // Navbar & General
    home: { en: 'Home', ar: 'الرئيسية', fr: 'Accueil' },
    shopAll: { en: 'Shop All', ar: 'تسوق الكل', fr: 'Tout Acheter' },
    searchPlaceholder: { en: 'Search products...', ar: 'بحث عن المنتجات...', fr: 'Rechercher des produits...' },
    searchResults: { en: 'Search results for', ar: 'نتائج البحث عن', fr: 'Résultats de recherche pour' },
    noResultsFor: { en: 'No results found for', ar: 'لم يتم العثور على نتائج لـ', fr: 'Aucun résultat trouvé pour' },
    football: { en: 'Football', ar: 'كرة القدم', fr: 'Football' },
    training: { en: 'Training', ar: 'تدريب', fr: 'Entraînement' },
    running: { en: 'Running', ar: 'جري', fr: 'Course' },
    lifestyle: { en: 'Lifestyle', ar: 'لايف ستايل', fr: 'Mode de vie' },
    cart: { en: 'Cart', ar: 'السلة', fr: 'Panier' },

    // Hero
    heroBadge: { en: 'Premium DZ Performance', ar: 'أداء DZ المتميز', fr: 'Performance DZ Premium' },
    heroTitle: { en: 'DOMINATE YOUR GAME', ar: 'سيطر على لعبتك', fr: 'DOMINEZ VOTRE JEU' },
    heroSubtitle: { en: 'Engineered for the Algerian athlete. High-performance gear for high-intensity play.', ar: 'مصمم خصيصاً للرياضي الجزائري. معدات عالية الأداء للعب عالي الكثافة.', fr: 'Conçu pour l\'athlète algérien. Équipement haute performance pour un jeu intensif.' },
    shopNow: { en: 'Shop All Gear', ar: 'تسوق كل المعدات', fr: 'Acheter tout l\'équipement' },
    explore: { en: 'Explore Collections', ar: 'استكشف المجموعات', fr: 'Explorer les collections' },

    // Shop & Category
    allGear: { en: 'All Gear', ar: 'كل المعدات', fr: 'Tout l\'Équipement' },
    shopSubtitle: { en: 'Premium athletic wear designed to elevate your game.', ar: 'ملابس رياضية متميزة مصممة للارتقاء بلعبتك.', fr: 'Vêtements de sport haut de gamme conçus pour élever votre jeu.' },
    filters: { en: 'Filters', ar: 'الفلاتر', fr: 'Filtres' },
    clearAll: { en: 'Clear All', ar: 'مسح الكل', fr: 'Tout Effacer' },
    category: { en: 'Category', ar: 'الفئة', fr: 'Catégorie' },
    productType: { en: 'Product Type', ar: 'نوع المنتج', fr: 'Type de Produit' },
    priceRange: { en: 'Price Range', ar: 'نطاق السعر', fr: 'Gamme de Prix' },
    under5k: { en: 'Under 5,000 DZD', ar: 'أقل من 5,000 دج', fr: 'Moins de 5 000 DZD' },
    range5to10k: { en: '5,000 - 10,000 DZD', ar: '5,000 - 10,000 دج', fr: '5 000 - 10 000 DZD' },
    over10k: { en: 'Over 10,000 DZD', ar: 'أكثر من 10,000 دج', fr: 'Plus de 10 000 DZD' },
    noResults: { en: 'No products match your selected filters.', ar: 'لا توجد منتجات تطابق الفلاتر المختارة.', fr: 'Aucun produit ne correspond aux filtres sélectionnés.' },
    resetFilters: { en: 'Reset Filters', ar: 'إعادة ضبط الفلاتر', fr: 'Réinitialiser les Filtres' },
    collection: { en: 'Collection', ar: 'مجموعة', fr: 'Collection' },
    exploreCollection: { en: 'Explore our premium gear optimized for performance.', ar: 'استكشف معداتنا المتميزة والمحسنة للأداء.', fr: 'Explorez nos équipements haut de gamme optimisés pour la performance.' },
    emptyState: { en: 'No products found with the selected filters.', ar: 'لم يتم العثور على منتجات بالفلاتر المختارة.', fr: 'Aucun produit trouvé avec les filtres sélectionnés.' },
    clearFilters: { en: 'Clear Filters', ar: 'مسح الفلاتر', fr: 'Effacer les Filtres' },

    // Sections
    shopBySport: { en: 'Shop by Sport', ar: 'تسوق حسب الرياضة', fr: 'Acheter par sport' },
    viewAll: { en: 'View All Categories', ar: 'عرض جميع الفئات', fr: 'Voir toutes les catégories' },
    essentials: { en: 'Performance Essentials', ar: 'أساسيات الأداء', fr: 'Essentiels de performance' },
    latestDrops: { en: 'Shop Latest Drops', ar: 'تسوق أحدث التشكيلات', fr: 'Acheter les nouveautés' },

    // Why Us
    fastDelivery: { en: 'Fast Delivery in DZ', ar: 'توصيل سريع في الجزائر', fr: 'Livraison rapide en DZ' },
    fastDeliveryDesc: { en: 'Express 48h shipping to 58 wilayas.', ar: 'شحن سريع خلال 48 ساعة لـ 58 ولاية.', fr: 'Expédition express 48h vers 58 wilayas.' },
    premiumQuality: { en: 'Premium Quality', ar: 'جودة ممتازة', fr: 'Qualité Premium' },
    premiumQualityDesc: { en: 'Professional grade materials and construction.', ar: 'مواد وبناء بمستوى احترافي.', fr: 'Matériaux et construction de qualité professionnelle.' },
    easyReturns: { en: 'Easy Returns', ar: 'إرجاع سهل', fr: 'Retours faciles' },
    easyReturnsDesc: { en: '14-day hassle-free exchange policy.', ar: 'سياسة استبدال خالية من المتاعب لمدة 14 يومًا.', fr: 'Politique d\'échange sans tracas de 14 jours.' },

    // Footer
    footerTagline: { en: 'Premium sports apparel for the Algerian athlete. Performance meets culture.', ar: 'ملابس رياضية متميزة للرياضي الجزائري. الأداء يلتقي بالثقافة.', fr: 'Vêtements de sport haut de gamme pour l\'athlète algérien. La performance rencontre la culture.' },
    shop: { en: 'Shop', ar: 'تسوق', fr: 'Boutique' },
    company: { en: 'Company', ar: 'الشركة', fr: 'Entreprise' },
    support: { en: 'Support', ar: 'الدعم', fr: 'Support' },
    aboutUs: { en: 'About Us', ar: 'من نحن', fr: 'À Propos' },
    careers: { en: 'Careers', ar: 'وظائف', fr: 'Carrières' },
    dzHeritage: { en: 'DZ Heritage', ar: 'تراث DZ', fr: 'Héritage DZ' },
    storeLocator: { en: 'Store Locator', ar: 'مواقع المتاجر', fr: 'Nos Boutiques' },
    shipping: { en: 'Shipping', ar: 'الشحن', fr: 'Livraison' },
    returns: { en: 'Returns', ar: 'الإرجاع', fr: 'Retours' },
    contactUs: { en: 'Contact Us', ar: 'اتصل بنا', fr: 'Contactez-nous' },
    faqs: { en: 'FAQs', ar: 'الأسئلة الشائعة', fr: 'FAQ' },
    copyright: { en: 'Made for Algeria.', ar: 'صنع للجزائر.', fr: 'Fait pour l\'Algérie.' },

    // Product Card / Detail
    addToCart: { en: 'Add to Cart', ar: 'أضف إلى السلة', fr: 'Ajouter au panier' },
    added: { en: 'Added ✓', ar: 'تمت الإضافة ✓', fr: 'Ajouté ✓' },
    selectSize: { en: 'Select Size', ar: 'اختر المقاس', fr: 'Choisir la taille' },
    description: { en: 'Description', ar: 'الوصف', fr: 'Description' },
    freeDelivery: { en: 'Free delivery in Algiers on orders over 15,000 DZD', ar: 'توصيل مجاني في الجزائر العاصمة للطلبات فوق 15,000 دج', fr: 'Livraison gratuite à Alger pour les commandes de plus de 15 000 DZD' },
    productNotFound: { en: 'Product Not Found', ar: 'المنتج غير موجود', fr: 'Produit non trouvé' },
    productNotFoundDesc: { en: "Sorry, the product you're looking for doesn't exist in our current showcase.", ar: 'عذراً، المنتج الذي تبحث عنه غير موجود في متجرنا الحالي.', fr: 'Désolé, le produit que vous recherchez n\'existe pas dans notre catalogue actuel.' },
    backToShop: { en: 'Back to Shop', ar: 'العودة للمتجر', fr: 'Retour à la Boutique' },

    // Cart
    yourCart: { en: 'Your Shopping Cart', ar: 'سلة التسوق الخاصة بك', fr: 'Votre panier' },
    emptyCart: { en: 'Your cart is empty', ar: 'سلتك فارغة', fr: 'Votre panier est vide' },
    emptyCartDesc: { en: "Looks like you haven't added anything to your cart yet.", ar: 'يبدو أنك لم تضف أي شيء إلى سلتك بعد.', fr: "Il semble que vous n'ayez encore rien ajouté à votre panier." },
    keepShopping: { en: 'Keep Shopping', ar: 'مواصلة التسوق', fr: 'Continuer les achats' },
    size: { en: 'Size', ar: 'المقاس', fr: 'Taille' },
    remove: { en: 'Remove', ar: 'إزالة', fr: 'Supprimer' },
    free: { en: 'Free', ar: 'مجاني', fr: 'Gratuit' },
    orderSummary: { en: 'Order Summary', ar: 'ملخص الطلب', fr: 'Résumé de la commande' },
    subtotal: { en: 'Subtotal', ar: 'المجموع الفرعي', fr: 'Sous-total' },
    total: { en: 'Total', ar: 'الإجمالي', fr: 'Total' },
    checkout: { en: 'Proceed to Checkout', ar: 'الاتجاه للدفع', fr: 'Passer à la caisse' },

    // Checkout
    secureCheckout: { en: 'Secure Checkout', ar: 'الدفع الآمن', fr: 'Paiement Sécurisé' },
    contactInfo: { en: 'Contact Information', ar: 'معلومات الاتصال', fr: 'Informations de Contact' },
    emailAddress: { en: 'Email Address', ar: 'البريد الإلكتروني', fr: 'Adresse E-mail' },
    phoneNumber: { en: 'Phone Number', ar: 'رقم الهاتف', fr: 'Numéro de Téléphone' },
    shippingDetails: { en: 'Shipping Details', ar: 'تفاصيل الشحن', fr: 'Détails de Livraison' },
    firstName: { en: 'First Name', ar: 'الاسم الأول', fr: 'Prénom' },
    lastName: { en: 'Last Name', ar: 'الاسم الأخير', fr: 'Nom' },
    address: { en: 'Address', ar: 'العنوان', fr: 'Adresse' },
    cityWilaya: { en: 'City / Wilaya', ar: 'المدينة / الولاية', fr: 'Ville / Wilaya' },
    postalCode: { en: 'Postal Code', ar: 'الرمز البريدي', fr: 'Code Postal' },
    paymentMethod: { en: 'Payment Method', ar: 'طريقة الدفع', fr: 'Mode de Paiement' },
    cashOnDelivery: { en: 'Cash on Delivery (COD)', ar: 'الدفع عند الاستلام', fr: 'Paiement à la Livraison' },
    onlinePaymentComingSoon: { en: 'CIB / Edahabia (Coming soon)', ar: 'CIB / الذهبية (قريبًا)', fr: 'CIB / Edahabia (Prochainement)' },
    placeOrder: { en: 'Place Order', ar: 'إتمام الطلب', fr: 'Passer la Commande' },
    orderConfirmed: { en: 'Order Confirmed!', ar: 'تم تأكيد الطلب!', fr: 'Commande Confirmée !' },
    thankYou: { en: 'Thank you for shopping with ALL-SPORT DZ.', ar: 'شكراً للتسوق مع ALL-SPORT DZ.', fr: 'Merci d\'avoir acheté chez ALL-SPORT DZ.' },
    orderIdText: { en: 'Order', ar: 'طلب', fr: 'Commande' },
    returnToShop: { en: 'Return to Shop', ar: 'العودة للمتجر', fr: 'Retour à la Boutique' },
    checkoutEmptyError: { en: 'You cannot checkout an empty cart.', ar: 'لا يمكنك الدفع مع سلة فارغة.', fr: 'Vous ne pouvez pas passer à la caisse avec un panier vide.' }
};

interface LanguageContextProps {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>('en');

    useEffect(() => {
        const saved = localStorage.getItem('dz-lang') as Language;
        if (saved && (saved === 'en' || saved === 'ar' || saved === 'fr')) {
            setLanguage(saved);
        }
    }, []);

    const handleSetLanguage = (lang: Language) => {
        setLanguage(lang);
        localStorage.setItem('dz-lang', lang);
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
    };

    const t = (key: string) => {
        if (!translations[key]) return key;
        return translations[key][language];
    };

    const isRTL = language === 'ar';

    return (
        <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, isRTL }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
