"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/cart/CartContext';
import { useLanguage } from '@/components/i18n/LanguageContext';
import styles from './page.module.css';

import { getProductBySlug } from '@/lib/data';

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const { t, language } = useLanguage();
    const [isSuccess, setIsSuccess] = useState(false);

    const getLocalizedName = (item: any) => {
        const product = getProductBySlug(item.slug);
        if (!product) return item.name;
        return language === 'ar' ? product.nameAr || product.name :
            language === 'fr' ? product.nameFr || product.name :
                product.name;
    };

    const formatPrice = (price: number) => {
        return price.toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-DZ') + ' DZD';
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call for order placement
        setTimeout(() => {
            setIsSuccess(true);
            clearCart();
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className={styles.successContainer}>
                <div className={styles.successIcon}>✅</div>
                <h1>{t('orderConfirmed')}</h1>
                <p>{t('thankYou')}</p>
                <p className={styles.orderId}>{t('orderIdText')} #{Math.floor(Math.random() * 10000) + 1000}</p>
                <Link href="/shop" className={styles.primaryBtn}>{t('returnToShop')}</Link>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className={styles.emptyContainer}>
                <h2>{t('checkoutEmptyError')}</h2>
                <Link href="/shop" className={styles.primaryBtn}>{t('keepShopping')}</Link>
            </div>
        );
    }

    return (
        <div className={styles.checkoutContainer}>
            <h1 className={styles.title}>{t('secureCheckout')}</h1>

            <div className={styles.content}>
                <div className={styles.formSection}>
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.formGroup}>
                            <h3>{t('contactInfo')}</h3>
                            <input type="email" placeholder={t('emailAddress')} required />
                            <input type="tel" placeholder={t('phoneNumber')} required />
                        </div>

                        <div className={styles.formGroup}>
                            <h3>{t('shippingDetails')}</h3>
                            <div className={styles.row}>
                                <input type="text" placeholder={t('firstName')} required />
                                <input type="text" placeholder={t('lastName')} required />
                            </div>
                            <input type="text" placeholder={t('address')} required />
                            <div className={styles.row}>
                                <input type="text" placeholder={t('cityWilaya')} required />
                                <input type="text" placeholder={t('postalCode')} />
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <h3>{t('paymentMethod')}</h3>
                            <div className={styles.paymentOptions}>
                                <label className={styles.paymentOption}>
                                    <input type="radio" name="payment" defaultChecked />
                                    <span>{t('cashOnDelivery')}</span>
                                </label>
                                <label className={styles.paymentOption}>
                                    <input type="radio" name="payment" disabled />
                                    <span>{t('onlinePaymentComingSoon')}</span>
                                </label>
                            </div>
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            {t('placeOrder')} — {formatPrice(totalPrice + (totalPrice > 15000 ? 0 : 1000))}
                        </button>
                    </form>
                </div>

                <div className={styles.summarySection}>
                    <div className={styles.summary}>
                        <h3>{t('orderSummary')}</h3>
                        <div className={styles.summaryItems}>
                            {items.map(item => (
                                <div key={`${item.id}-${item.size}`} className={styles.summaryItem}>
                                    <span>{item.quantity}x {getLocalizedName(item)}</span>
                                    <span>{formatPrice(item.price * item.quantity)}</span>
                                </div>
                            ))}
                        </div>

                        <div className={styles.summaryTotals}>
                            <div className={styles.summaryRow}>
                                <span>{t('subtotal')}</span>
                                <span>{formatPrice(totalPrice)}</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>{t('shipping')}</span>
                                <span>{totalPrice > 15000 ? t('free') : formatPrice(1000)}</span>
                            </div>
                            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                                <span>{t('total')}</span>
                                <span>
                                    {formatPrice(totalPrice + (totalPrice > 15000 ? 0 : 1000))}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
