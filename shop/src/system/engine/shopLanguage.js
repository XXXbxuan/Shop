import { getItem, setItem } from '@/system/store/localstorage.js'

const SUPPORTED_LOCALES = new Set(['cn', 'en', 'ms', 'bm', 'my'])

export function normalizeI18nLanguage(language) {
    const value = String(language || '').toLowerCase()

    if (value === 'ms' || value === 'my') return 'bm'
    if (value === 'cn' || value === 'en' || value === 'bm') return value

    return 'en'
}

export function normalizeShopLocale(language) {
    const value = String(language || '').toLowerCase()

    if (value === 'bm' || value === 'my') return 'ms'
    if (SUPPORTED_LOCALES.has(value)) return value

    return 'en'
}

function getRawStorageValue(key) {
    if (typeof localStorage === 'undefined') return ''

    try {
        return localStorage.getItem(key) || ''
    } catch (error) {
        return ''
    }
}

function getEncryptedStorageValue(key) {
    try {
        return getItem(key)
    } catch (error) {
        return ''
    }
}

export function getCurrentShopLanguage() {
    const savedLanguage = getRawStorageValue('currenttemplateLanguage')
        || getEncryptedStorageValue('currenttemplateLanguage')
        || getRawStorageValue('template_currenttemplateLanguage')

    return normalizeShopLocale(savedLanguage || 'en')
}

export function setCurrentShopLanguage(language) {
    const nextLanguage = normalizeShopLocale(language)

    try {
        setItem('currenttemplateLanguage', nextLanguage)
    } catch (error) {}

    if (typeof localStorage !== 'undefined') {
        try {
            localStorage.setItem('currenttemplateLanguage', nextLanguage)
        } catch (error) {}
    }

    if (typeof document !== 'undefined') {
        document.documentElement.lang = nextLanguage
    }

    if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('shop-language-changed', {
            detail: nextLanguage,
        }))
    }

    return nextLanguage
}
