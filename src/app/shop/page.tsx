"use client";

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import styles from './page.module.css';
import { allProducts } from "@/lib/data";
import { useLanguage } from "@/components/i18n/LanguageContext";

function ShopContent() {
    const { t, language } = useLanguage();
    const searchParams = useSearchParams();
    const query = searchParams.get('q');

    const [searchTerm, setSearchTerm] = useState(query || '');
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);
    const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    useEffect(() => {
        setSearchTerm(query || '');
    }, [query]);

    const toggleCategory = (category: string) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const toggleSubCategory = (subCat: string) => {
        setSelectedSubCategories(prev =>
            prev.includes(subCat)
                ? prev.filter(s => s !== subCat)
                : [...prev, subCat]
        );
    };

    const togglePrice = (priceRange: string) => {
        setSelectedPrices(prev =>
            prev.includes(priceRange)
                ? prev.filter(p => p !== priceRange)
                : [...prev, priceRange]
        );
    };

    const subCategories = useMemo(() => {
        const cats = selectedCategories.length > 0
            ? allProducts.filter(p => selectedCategories.includes(p.category))
            : allProducts;
        return Array.from(new Set(cats.map(p => p.subCategory)));
    }, [selectedCategories]);

    const filteredProducts = useMemo(() => {
        return allProducts.filter(product => {
            const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
            const subCategoryMatch = selectedSubCategories.length === 0 || selectedSubCategories.includes(product.subCategory);

            let priceMatch = selectedPrices.length === 0;
            if (!priceMatch) {
                if (selectedPrices.includes('under5') && product.basePrice < 5000) priceMatch = true;
                if (selectedPrices.includes('5to10') && product.basePrice >= 5000 && product.basePrice <= 10000) priceMatch = true;
                if (selectedPrices.includes('over10') && product.basePrice > 10000) priceMatch = true;
            }

            let searchMatch = true;
            if (searchTerm) {
                const s = searchTerm.toLowerCase();
                const nameMatch = product.name.toLowerCase().includes(s) ||
                    (product.nameAr && product.nameAr.includes(s)) ||
                    (product.nameFr && product.nameFr.toLowerCase().includes(s));
                const catMatch = product.category.toLowerCase().includes(s) ||
                    product.subCategory.toLowerCase().includes(s);
                searchMatch = nameMatch || catMatch;
            }

            return categoryMatch && subCategoryMatch && priceMatch && searchMatch;
        });
    }, [selectedCategories, selectedSubCategories, selectedPrices, searchTerm]);

    return (
        <div className={styles.shopContainer}>
            <header className={styles.shopHeader}>
                <div className={styles.titleRow}>
                    <h1 className={styles.title}>
                        {searchTerm ? `${t('searchResults')} "${searchTerm}"` : t('allGear')}
                    </h1>
                    {searchTerm && (
                        <Link href="/shop" className={styles.clearSearch}>
                            {t('clearFilters')} ×
                        </Link>
                    )}
                </div>
                <p className={styles.subtitle}>
                    {searchTerm
                        ? `${filteredProducts.length} ${t('productType').toLowerCase()}`
                        : t('shopSubtitle')}
                </p>
            </header>

            <div className={styles.content}>
                <button
                    className={styles.mobileFilterBtn}
                    onClick={() => setShowMobileFilters(!showMobileFilters)}
                >
                    {t('filters')} {showMobileFilters ? '↑' : '↓'}
                </button>

                <aside className={`${styles.filters} ${showMobileFilters ? styles.showFilters : ''}`}>
                    <div className={styles.filterTitle}>
                        <h3>{t('filters')}</h3>
                        {(selectedCategories.length > 0 || selectedSubCategories.length > 0 || selectedPrices.length > 0) && (
                            <button
                                className={styles.clearBtn}
                                onClick={() => {
                                    setSelectedCategories([]);
                                    setSelectedSubCategories([]);
                                    setSelectedPrices([]);
                                }}
                            >
                                {t('clearAll')}
                            </button>
                        )}
                    </div>

                    <div className={styles.filterGroup}>
                        <h4>{t('category')}</h4>
                        {['Football', 'Training', 'Running', 'Lifestyle'].map(cat => (
                            <label key={cat}>
                                <input
                                    type="checkbox"
                                    checked={selectedCategories.includes(cat)}
                                    onChange={() => toggleCategory(cat)}
                                /> {t(cat.toLowerCase())}
                            </label>
                        ))}
                    </div>

                    <div className={styles.filterGroup}>
                        <h4>{t('productType')}</h4>
                        {subCategories.sort().map(sub => (
                            <label key={sub}>
                                <input
                                    type="checkbox"
                                    checked={selectedSubCategories.includes(sub)}
                                    onChange={() => toggleSubCategory(sub)}
                                /> {sub}
                            </label>
                        ))}
                    </div>

                    <div className={styles.filterGroup}>
                        <h4>{t('priceRange')}</h4>
                        <label>
                            <input
                                type="checkbox"
                                checked={selectedPrices.includes('under5')}
                                onChange={() => togglePrice('under5')}
                            /> {t('under5k')}
                        </label>
                        <label>
                            <input
                                type="checkbox"
                                checked={selectedPrices.includes('5to10')}
                                onChange={() => togglePrice('5to10')}
                            /> {t('range5to10k')}
                        </label>
                        <label>
                            <input
                                type="checkbox"
                                checked={selectedPrices.includes('over10')}
                                onChange={() => togglePrice('over10')}
                            /> {t('over10k')}
                        </label>
                    </div>
                </aside>

                <main className={styles.productGrid}>
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <ProductCard key={product.id} {...product} />
                        ))
                    ) : (
                        <div className={styles.noResults}>
                            <p>{t('noResults')}</p>
                            <button onClick={() => {
                                setSelectedCategories([]);
                                setSelectedSubCategories([]);
                                setSelectedPrices([]);
                            }}>{t('resetFilters')}</button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default function Shop() {
    return (
        <Suspense fallback={<div className={styles.shopContainer}><p>Loading...</p></div>}>
            <ShopContent />
        </Suspense>
    );
}
