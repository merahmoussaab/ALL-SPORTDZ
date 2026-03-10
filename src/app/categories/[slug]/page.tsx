"use client";

import React, { use } from 'react';
import { getProductsByCategory, categories } from '@/lib/data';
import ProductCard from '@/components/ui/ProductCard';
import styles from './page.module.css';
import Link from 'next/link';
import { useLanguage } from '@/components/i18n/LanguageContext';

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const { language, t } = useLanguage();
    const [selectedSubCategories, setSelectedSubCategories] = React.useState<string[]>([]);

    const products = getProductsByCategory(slug);
    const category = categories.find(c => c.id === slug);
    const categoryName = category ? (language === 'ar' ? category.nameAr : language === 'fr' ? category.nameFr : category.nameEn) : slug;

    const subCategories = React.useMemo(() => {
        return Array.from(new Set(products.map(p => p.subCategory))).sort();
    }, [products]);

    const filteredProducts = React.useMemo(() => {
        if (selectedSubCategories.length === 0) return products;
        return products.filter(p => selectedSubCategories.includes(p.subCategory));
    }, [products, selectedSubCategories]);

    const toggleSubCategory = (subCat: string) => {
        setSelectedSubCategories(prev =>
            prev.includes(subCat)
                ? prev.filter(s => s !== subCat)
                : [...prev, subCat]
        );
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.breadcrumb}>
                    <Link href="/">{t('home') || 'Home'}</Link> / <span>{categoryName}</span>
                </div>
                <h1 className={styles.title}>{categoryName} {t('collection') || 'Collection'}</h1>
                <p className={styles.subtitle}>{t('exploreCollection') || `Explore our premium ${categoryName.toLowerCase()} gear optimized for performance.`}</p>

                {subCategories.length > 1 && (
                    <div className={styles.subFilterBar}>
                        {subCategories.map(sub => (
                            <button
                                key={sub}
                                className={`${styles.subFilterBtn} ${selectedSubCategories.includes(sub) ? styles.active : ''}`}
                                onClick={() => toggleSubCategory(sub)}
                            >
                                {sub}
                            </button>
                        ))}
                    </div>
                )}
            </header>

            {filteredProducts.length > 0 ? (
                <div className={styles.productGrid}>
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            ) : (
                <div className={styles.emptyState}>
                    <p>{t('emptyState') || 'No products found with the selected filters.'}</p>
                    <button onClick={() => setSelectedSubCategories([])} className={styles.backBtn}>{t('clearFilters') || 'Clear Filters'}</button>
                </div>
            )}
        </div>
    );
}
