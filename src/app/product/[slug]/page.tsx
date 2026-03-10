"use client";

import React, { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/components/cart/CartContext';
import { useLanguage } from '@/components/i18n/LanguageContext';
import styles from './page.module.css';

import { getProductBySlug } from '@/lib/data';

export default function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const product = getProductBySlug(slug);
    const { addToCart } = useCart();
    const { t, language } = useLanguage();
    const [selectedSize, setSelectedSize] = useState(product ? Object.keys(product.sizePrices)[0] : 'M');
    const [isAdded, setIsAdded] = useState(false);

    if (!product) {
        return (
            <div className={styles.productContainer}>
                <h2>{t('productNotFound')}</h2>
                <p>{t('productNotFoundDesc')}</p>
                <Link href="/shop" className={styles.backBtn}>{t('backToShop')}</Link>
            </div>
        );
    }

    const currentPrice = product.sizePrices[selectedSize] || product.basePrice;

    const productName = language === 'ar' ? product.nameAr || product.name :
        language === 'fr' ? product.nameFr || product.name :
            product.name;

    const productDescription = language === 'ar' ? product.descriptionAr || product.description :
        language === 'fr' ? product.descriptionFr || product.description :
            product.description;

    const productFeatures = language === 'ar' ? product.featuresAr || product.features :
        language === 'fr' ? product.featuresFr || product.features :
            product.features;

    const formatPrice = (price: number) => {
        return price.toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-DZ') + ' DZD';
    };

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            slug: slug,
            price: currentPrice,
            quantity: 1,
            imageUrl: product.imageUrl,
            size: selectedSize
        });
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className={styles.productContainer}>
            <div className={styles.breadcrumb}>
                <Link href="/">{t('home')}</Link> / <Link href="/shop">{t('shop')}</Link> / <span>{productName}</span>
            </div>

            <div className={styles.mainContent}>
                <div className={styles.imageSection}>
                    <div className={styles.imageWrapper}>
                        <Image
                            src={product.imageUrl}
                            alt={productName}
                            fill
                            style={{ objectFit: 'contain' }}
                            unoptimized
                        />
                    </div>
                </div>

                <div className={styles.infoSection}>
                    <span className={styles.category}>{t(product.category.toLowerCase())}</span>
                    <h1 className={styles.title}>{productName}</h1>
                    <p className={styles.price}>{formatPrice(currentPrice)}</p>

                    <div className={styles.selectorGroup}>
                        <h3>{t('selectSize')}</h3>
                        <div className={styles.buttonGroup}>
                            {Object.keys(product.sizePrices).map(size => (
                                <button
                                    key={size}
                                    className={`${styles.selectorBtn} ${selectedSize === size ? styles.activeSize : ''}`}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.actionGroup}>
                        <button
                            className={styles.addToCartBtn}
                            onClick={handleAddToCart}
                            style={{ backgroundColor: isAdded ? '#000' : '' }}
                        >
                            {isAdded ? t('added') : `${t('addToCart').split(' ')[0]} — ${formatPrice(currentPrice)}`}
                        </button>
                        <p className={styles.deliveryInfo}>🚚 {t('freeDelivery')}</p>
                    </div>

                    <div className={styles.descriptionGroup}>
                        <h3>{t('description')}</h3>
                        <p>{productDescription}</p>

                        <ul className={styles.featureList}>
                            {productFeatures?.map((feature: string, idx: number) => (
                                <li key={idx}>{feature}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
