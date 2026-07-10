import cn from './cn.json'
import en from './en.json'
import bm from './bm.json'
import { getCurrentShopLanguage, normalizeI18nLanguage } from '@/system/engine/shopLanguage.js'

const LOOKUP = new Map()

function normalizeVisibleText(text) {
    return String(text || '').replace(/\s+/g, ' ').trim()
}

function addLookupValue(value, entry) {
    const key = normalizeVisibleText(value)

    if (key && !LOOKUP.has(key)) {
        LOOKUP.set(key, entry)
    }
}

const SHOP_TEXT_KEYS = new Set([
    ...Object.keys(en.shopText || {}),
    ...Object.keys(cn.shopText || {}),
    ...Object.keys(bm.shopText || {}),
])

SHOP_TEXT_KEYS.forEach((source) => {
    const entry = {
        en: (en.shopText && en.shopText[source]) || source,
        cn: (cn.shopText && cn.shopText[source]) || source,
        bm: (bm.shopText && bm.shopText[source]) || source,
    }

    addLookupValue(source, entry)
    addLookupValue(entry.en, entry)
    addLookupValue(entry.cn, entry)
    addLookupValue(entry.bm, entry)
})

export function shopText(text, language = getCurrentShopLanguage()) {
    if (text === undefined || text === null) return text

    const original = String(text)
    const trimmed = normalizeVisibleText(original)

    if (!trimmed) return original

    const entry = LOOKUP.get(trimmed)

    if (!entry) return original

    const locale = normalizeI18nLanguage(language)
    const translated = entry[locale] || entry.en || trimmed
    const prefix = original.match(/^\s*/)?.[0] || ''
    const suffix = original.match(/\s*$/)?.[0] || ''

    return `${prefix}${translated}${suffix}`
}

function translateAttribute(el, attr, language) {
    if (!el.hasAttribute || !el.hasAttribute(attr)) return

    const value = el.getAttribute(attr)
    const translated = shopText(value, language)

    if (translated !== value) {
        el.setAttribute(attr, translated)
    }
}

export function applyShopTextToElement(root = document.body, language = getCurrentShopLanguage()) {
    if (!root || typeof document === 'undefined') return

    const skipTags = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA'])
    const targetRoot = root.nodeType === Node.ELEMENT_NODE || root.nodeType === Node.DOCUMENT_FRAGMENT_NODE
        ? root
        : document.body

    const translateElement = (el) => {
        if (!el || skipTags.has(el.tagName) || el.closest?.('[data-no-shop-translate]')) return

        ;['placeholder', 'title', 'aria-label', 'alt'].forEach((attr) => {
            translateAttribute(el, attr, language)
        })
    }

    if (targetRoot.nodeType === Node.ELEMENT_NODE) {
        translateElement(targetRoot)
    }

    const elementWalker = document.createTreeWalker(
        targetRoot,
        NodeFilter.SHOW_ELEMENT,
        {
            acceptNode(node) {
                if (skipTags.has(node.tagName) || node.closest?.('[data-no-shop-translate]')) {
                    return NodeFilter.FILTER_REJECT
                }

                return NodeFilter.FILTER_ACCEPT
            },
        }
    )

    while (elementWalker.nextNode()) {
        translateElement(elementWalker.currentNode)
    }

    const textWalker = document.createTreeWalker(
        targetRoot,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode(node) {
                const parent = node.parentElement

                if (!parent || skipTags.has(parent.tagName) || parent.closest?.('[data-no-shop-translate]')) {
                    return NodeFilter.FILTER_REJECT
                }

                return normalizeVisibleText(node.nodeValue)
                    ? NodeFilter.FILTER_ACCEPT
                    : NodeFilter.FILTER_REJECT
            },
        }
    )

    while (textWalker.nextNode()) {
        const node = textWalker.currentNode
        const value = node.nodeValue
        const translated = shopText(value, language)

        if (translated !== value) {
            node.nodeValue = translated
        }
    }
}

let translateTimer = null
let activeLanguage = getCurrentShopLanguage()
let shopTextObserver = null
let isApplyingShopText = false

export function scheduleShopTextTranslation(language = getCurrentShopLanguage()) {
    if (typeof window === 'undefined') return

    activeLanguage = language || getCurrentShopLanguage()
    window.clearTimeout(translateTimer)

    translateTimer = window.setTimeout(() => {
        if (!document.body || isApplyingShopText) return

        isApplyingShopText = true

        try {
            applyShopTextToElement(document.body, activeLanguage)
        } finally {
            window.setTimeout(() => {
                isApplyingShopText = false
            }, 0)
        }
    }, 30)
}

function startShopTextObserver() {
    if (typeof window === 'undefined' || shopTextObserver || !document.body) return

    shopTextObserver = new MutationObserver(() => {
        if (isApplyingShopText) return
        scheduleShopTextTranslation(activeLanguage || getCurrentShopLanguage())
    })

    shopTextObserver.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['placeholder', 'title', 'aria-label', 'alt'],
    })
}

export function installShopAutoText(app) {
    app.config.globalProperties.$shopText = shopText

    app.mixin({
        mounted() {
            this.$nextTick(() => scheduleShopTextTranslation(activeLanguage || getCurrentShopLanguage()))
        },
        updated() {
            this.$nextTick(() => scheduleShopTextTranslation(activeLanguage || getCurrentShopLanguage()))
        },
    })

    if (typeof window !== 'undefined') {
        window.__shopText = shopText
        window.__applyShopText = applyShopTextToElement

        const bootTranslator = () => {
            activeLanguage = getCurrentShopLanguage()
            startShopTextObserver()
            scheduleShopTextTranslation(activeLanguage)
            window.setTimeout(() => scheduleShopTextTranslation(activeLanguage), 250)
            window.setTimeout(() => scheduleShopTextTranslation(activeLanguage), 900)
        }

        window.addEventListener('shop-language-changed', (event) => {
            const language = event.detail || getCurrentShopLanguage()

            activeLanguage = language
            document.documentElement.lang = language
            scheduleShopTextTranslation(language)
            window.setTimeout(() => scheduleShopTextTranslation(language), 250)
            window.setTimeout(() => scheduleShopTextTranslation(language), 900)
        })

        if (document.readyState === 'loading') {
            window.addEventListener('DOMContentLoaded', bootTranslator, { once: true })
        } else {
            window.setTimeout(bootTranslator, 0)
        }

        window.addEventListener('load', bootTranslator, { once: true })
    }
}
