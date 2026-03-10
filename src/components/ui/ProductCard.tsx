"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../cart/CartContext';
import { useLanguage } from '../i18n/LanguageContext';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    id: number;
    name: string;
    nameAr?: string;
    nameFr?: string;
    basePrice: number;
    imageUrl: string;
    category: string;
    slug: string;
    sizePrices: Record<string, number>;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, nameAr, nameFr, basePrice, imageUrl, category, slug, sizePrices }) => {
    const { addToCart } = useCart();
    const { t, language } = useLanguage();
    const [selectedSize, setSelectedSize] = React.useState(Object.keys(sizePrices)[0] || 'M');
    const [isAdded, setIsAdded] = React.useState(false);

    const productName = language === 'ar' ? nameAr || name :
        language === 'fr' ? nameFr || name :
            name;

    const handleQuickAdd = (e: React.MouseEvent) => {
        e.preventDefault(); e.stopPropagation();
        const price = sizePrices[selectedSize] || basePrice;
        addToCart({
            id,
            name: name, // We store original name in cart for technical ID or keep it localized? 
            // Better keep technical name or original name in cart but display localized name in CartPage
            slug,
            price: price,
            quantity: 1,
            imageUrl,
            size: selectedSize
        });
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    const handleSizeSelect = (e: React.MouseEvent, size: string) => {
        e.preventDefault(); e.stopPropagation();
        setSelectedSize(size);
    };

    const formatPrice = (price: number) => {
        return price.toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-DZ') + ' DZD';
    };

    return (
        <div className={styles.card}>
            <Link href={`/product/${slug}`} className={styles.imageLink}>
                <div className={styles.imageContainer}>
                    <Image
                        src={imageUrl}
                        alt={productName}
                        fill
                        style={{ objectFit: 'contain' }}
                        className={styles.image}
                        unoptimized
                    />
                    <div className={styles.overlay}>
                        <div className={styles.sizePicker}>
                            {Object.keys(sizePrices).map(size => (
                                <button
                                    key={size}
                                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                                    onClick={(e) => handleSizeSelect(e, size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                        <button
                            className={`${styles.quickAdd} ${isAdded ? styles.added : ''}`}
                            onClick={handleQuickAdd}
                            disabled={isAdded}
                        >
                            {isAdded ? t('added') : `${t('addToCart').split(' ')[0]} — ${formatPrice(sizePrices[selectedSize] || basePrice)}`}
                        </button>
                    </div>
                </div>
            </Link>
            <div className={styles.info}>
                <span className={styles.category}>{t(category.toLowerCase())}</span>
                <Link href={`/product/${slug}`}>
                    <h3 className={styles.name}>{productName}</h3>
                </Link>
                <p className={styles.price}>{formatPrice(basePrice)}</p>
            </div>
        </div>
    );
};

export default ProductCard;
