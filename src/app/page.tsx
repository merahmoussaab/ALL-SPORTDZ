"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import ProductCard from "@/components/ui/ProductCard";
import { getFeaturedProducts, categories } from "@/lib/data";
import { useLanguage } from "@/components/i18n/LanguageContext";

const featuredProducts = getFeaturedProducts();

export default function Home() {
  const { t, language } = useLanguage();

  return (
    <div className={styles.page}>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image
            src="/images/hero/hero-bg.png"
            alt="Athlete performing high-intensity movement"
            fill
            /* Using unoptimized for local placeholder images if needed */
            unoptimized
            className={styles.heroImage}
            priority
          />
          <div className={styles.heroOverlay}></div>
        </div>

        <div className={styles.heroContent}>
          <div className={`${styles.badge} animate-fade-in`}>
            {t('heroBadge')}
          </div>
          <h1 className={`${styles.heroTitle} animate-fade-in`}>
            {t('heroTitle').split(' ').map((word, i) => (
              <React.Fragment key={i}>
                {word}
                {i === 0 && <br />}
                {i !== t('heroTitle').split(' ').length - 1 && ' '}
              </React.Fragment>
            ))}
          </h1>
          <p className={`${styles.heroSubtitle} animate-fade-in`}>
            {t('heroSubtitle')}
          </p>
          <div className={`${styles.heroActions} animate-fade-in`}>
            <Link href="/shop" className={styles.primaryBtn}>
              {t('shopNow')}
            </Link>
            <Link href="/shop" className={styles.secondaryBtn}>
              {t('explore')}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t('shopBySport')}</h2>
            <Link href="/shop" className={styles.sectionLink}>{t('viewAll')} &rarr;</Link>
          </div>

          <div className={styles.categoryGrid}>
            {categories.map((category) => {
              const categoryName = language === 'ar' ? category.nameAr : language === 'fr' ? category.nameFr : category.nameEn;
              return (
                <Link href={`/categories/${category.id}`} key={category.id} className={styles.categoryCard}>
                  <Image
                    src={category.image}
                    alt={`${categoryName} gear`}
                    fill
                    style={{ objectFit: 'cover' }}
                    className={styles.catImage}
                    unoptimized
                  />
                  <div className={styles.catOverlay}>
                    <h3>{categoryName}</h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={`${styles.section} ${styles.bgLight}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t('essentials')}</h2>
            <Link href="/shop" className={styles.sectionLink}>{t('latestDrops')} &rarr;</Link>
          </div>

          <div className={styles.productGrid}>
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                {...product}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className={styles.valueProps}>
        <div className={styles.container}>
          <div className={styles.propGrid}>
            <div className={styles.prop}>
              <div className={styles.propIconWrapper}>
                <Image
                  src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=400&auto=format&fit=crop"
                  alt="Delivery Truck Box"
                  fill
                  unoptimized
                  className={styles.propImage}
                />
              </div>
              <h3>{t('fastDelivery')}</h3>
              <p>{t('fastDeliveryDesc')}</p>
            </div>
            <div className={styles.prop}>
              <div className={styles.propIconWrapper}>
                <Image
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop"
                  alt="Premium Sneaker Quality"
                  fill
                  unoptimized
                  className={styles.propImage}
                />
              </div>
              <h3>{t('premiumQuality')}</h3>
              <p>{t('premiumQualityDesc')}</p>
            </div>
            <div className={styles.prop}>
              <div className={styles.propIconWrapper}>
                <Image
                  src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?q=80&w=400&auto=format&fit=crop"
                  alt="Return Box Package"
                  fill
                  unoptimized
                  className={styles.propImage}
                />
              </div>
              <h3>{t('easyReturns')}</h3>
              <p>{t('easyReturnsDesc')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
