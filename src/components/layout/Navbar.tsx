"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/cart/CartContext';
import { useLanguage } from '@/components/i18n/LanguageContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { totalItems } = useCart();
  const { language, setLanguage, t } = useLanguage();
  const router = useRouter();

  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleSearchToggle = () => {
    if (!isSearchActive) {
      setIsSearchActive(true);
      setIsMobileMenuOpen(false);
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (isSearchActive) setIsSearchActive(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchActive(false);
      setSearchQuery('');
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          ALL-SPORT<span className={styles.dz}>DZ</span>
        </Link>
        <div className={`${styles.links} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
          <Link href="/shop" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>{t('shopAll')}</Link>
          <Link href="/categories/football" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>{t('football')}</Link>
          <Link href="/categories/training" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>{t('training')}</Link>
          <Link href="/categories/running" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>{t('running')}</Link>

          <div className={styles.mobileOnly}>
            <div className={styles.mobileLangTitle}>{t('language')}</div>
            <div className={styles.langSwitcher}>
              <button
                className={`${styles.langBtn} ${language === 'en' ? styles.activeLang : ''}`}
                onClick={() => setLanguage('en')}
              >
                EN
              </button>
              <button
                className={`${styles.langBtn} ${language === 'fr' ? styles.activeLang : ''}`}
                onClick={() => setLanguage('fr')}
              >
                FR
              </button>
              <button
                className={`${styles.langBtn} ${language === 'ar' ? styles.activeLang : ''}`}
                onClick={() => setLanguage('ar')}
              >
                عربي
              </button>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <div className={`${styles.langSwitcher} ${styles.desktopOnly}`}>
            <button
              className={`${styles.langBtn} ${language === 'en' ? styles.activeLang : ''}`}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
            <button
              className={`${styles.langBtn} ${language === 'fr' ? styles.activeLang : ''}`}
              onClick={() => setLanguage('fr')}
            >
              FR
            </button>
            <button
              className={`${styles.langBtn} ${language === 'ar' ? styles.activeLang : ''}`}
              onClick={() => setLanguage('ar')}
            >
              عربي
            </button>
          </div>

          <form
            onSubmit={handleSearch}
            className={`${styles.searchContainer} ${isSearchActive ? styles.searchActive : ''}`}
            onClick={handleSearchToggle}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input
              ref={searchInputRef}
              type="text"
              className={styles.searchInput}
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onBlur={() => !searchQuery && setIsSearchActive(false)}
            />
          </form>

          <Link href="/cart" className={styles.iconBtn}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            <span className={styles.badge}>{totalItems}</span>
          </Link>

          <button
            className={`${styles.mobileToggle} ${isMobileMenuOpen ? styles.mobileToggleActive : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Menu"
          >
            <div className={styles.dot}></div>
            <div className={styles.dot}></div>
            <div className={styles.dot}></div>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && <div className={styles.overlay} onClick={() => setIsMobileMenuOpen(false)}></div>}
    </nav>
  );
};

export default Navbar;
