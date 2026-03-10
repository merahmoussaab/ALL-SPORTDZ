"use client";

import { useLanguage } from '../i18n/LanguageContext';
import styles from './Footer.module.css';

const Footer = () => {
    const { language, setLanguage, t } = useLanguage();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <h2 className={styles.logo}>ALL-SPORT<span>DZ</span></h2>
                        <p className={styles.tagline}>{t('footerTagline')}</p>
                    </div>
                    <div className={styles.linksGrid}>
                        <div className={styles.column}>
                            <h3>{t('shop')}</h3>
                            <ul>
                                <li>{t('football')}</li>
                                <li>{t('training')}</li>
                                <li>{t('running')}</li>
                                <li>{t('lifestyle')}</li>
                            </ul>
                        </div>
                        <div className={styles.column}>
                            <h3>{t('company')}</h3>
                            <ul>
                                <li>{t('aboutUs')}</li>
                                <li>{t('careers')}</li>
                                <li>{t('dzHeritage')}</li>
                                <li>{t('storeLocator')}</li>
                            </ul>
                        </div>
                        <div className={styles.column}>
                            <h3>{t('support')}</h3>
                            <ul>
                                <li>{t('shipping')}</li>
                                <li>{t('returns')}</li>
                                <li>{t('contactUs')}</li>
                                <li>{t('faqs')}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p>© {new Date().getFullYear()} ALL-SPORT DZ. {t('copyright')}</p>

                    <div className={styles.footerActions}>
                        <div className={styles.langSwitcher}>
                            <button
                                onClick={() => setLanguage('en')}
                                className={language === 'en' ? styles.activeLang : ''}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => setLanguage('fr')}
                                className={language === 'fr' ? styles.activeLang : ''}
                            >
                                FR
                            </button>
                            <button
                                onClick={() => setLanguage('ar')}
                                className={language === 'ar' ? styles.activeLang : ''}
                            >
                                AR
                            </button>
                        </div>

                        <div className={styles.social}>
                            <span>IG</span>
                            <span>FB</span>
                            <span>TW</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
