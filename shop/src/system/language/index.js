import { createI18n } from 'vue-i18n'
import en from './en.json'
import cn from './cn.json'
import bm from './bm.json'
import { getCurrentShopLanguage } from '@/system/engine/shopLanguage.js'

const i18n = createI18n({
	legacy: false,
	locale: getCurrentShopLanguage(),
	fallbackLocale: 'en',
	globalInjection: true,
	messages: { en, cn, bm, ms: bm }
});

export default i18n;
