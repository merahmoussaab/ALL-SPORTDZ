"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/components/cart/CartContext';
import { useLanguage } from '@/components/i18n/LanguageContext';
import styles from './page.module.css';

import { getProductBySlug } from '@/lib/data';

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, totalPrice } = useCart();
    const { t, language } = useLanguage();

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

    if (items.length === 0) {
        return (
            <div className={styles.emptyCart}>
                <h2>{t('emptyCart')}</h2>
                <p>{t('emptyCartDesc')}</p>
                <Link href="/shop" className={styles.primaryBtn}>{t('keepShopping')}</Link>
            </div>
        );
    }

    return (
        <div className={styles.cartContainer}>
            <h1 className={styles.title}>{t('yourCart')}</h1>

            <div className={styles.content}>
                <div className={styles.itemsList}>
                    {items.map(item => (
                        <div key={`${item.id}-${item.size}`} className={styles.cartItem}>
                            <div className={styles.itemImage}>
                                <Image
                                    src={item.imageUrl}
                                    alt={getLocalizedName(item)}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    unoptimized
                                />
                            </div>
                            <div className={styles.itemDetails}>
                                <Link href={`/product/${item.slug}`}>
                                    <h3>{getLocalizedName(item)}</h3>
                                </Link>
                                {item.size && <p className={styles.itemSize}>{t('size')}: <strong>{item.size}</strong></p>}
                                <p className={styles.price}>{formatPrice(item.price)}</p>
                                <div className={styles.actions}>
                                    <div className={styles.quantityCtrl}>
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}>+</button>
                                    </div>
                                    <button className={styles.removeBtn} onClick={() => removeFromCart(item.id, item.size)}>{t('remove')}</button>
                                </div>
                            </div>
                            <div className={styles.itemTotal}>
                                {formatPrice(item.price * item.quantity)}
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.summary}>
                    <h3>{t('orderSummary')}</h3>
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
                    <Link href="/checkout" className={styles.checkoutBtn}>{t('checkout')}</Link>
                </div>
            </div>
        </div>
    );
}
