import { createApp } from 'vue'
import App from './App.vue'
import router from './system/engine/router.js'
import ElementPlus from 'element-plus'
import i18n from './system/language/index.js'
import Global from './system/store/global.js'
import PermmissionVue from './system/engine/permissionVue.js'
import BootstrapVue3 from 'bootstrap-vue-3'
import VueApexCharts from 'vue3-apexcharts'
import BootstrapVue3Wrappers from 'bootstrap-vue-3-wrappers'
import VueSocialSharing from 'vue-social-sharing'
import YoutubeIframe from '@techassi/vue-youtube-iframe'
import VueViewer from 'v-viewer'
import V3waterfall from 'v3-waterfall'
import { createMetaManager, defaultConfig, deepestResolver, plugin as vueMetaPlugin } from 'vue-meta'
import VueQrcode from '@chenfengyuan/vue-qrcode'
import VueCountdown from '@chenfengyuan/vue-countdown'
import VueTelInput from 'vue3-tel-input'
import Vue3VideoPlayer from '@cloudgeek/vue3-video-player'
import { installShopAutoText } from './system/language/shopText.js'

import './assets/fonts/font-awesome/style.css'
import 'element-plus/dist/index.css'
import 'nprogress/nprogress.css'
import './assets/css/animate.css'
import './assets/css/shop-fonts.css'
import './assets/css/shop-variables.css'
import './assets/css/shop-global.css'
import './assets/css/header.css'
import './assets/css/subheader.css'
import './assets/css/dashboard.css'
import './assets/css/shop-classification.css'
import './assets/css/shop-commodity.css'
import './assets/css/shop-discount.css'
import './assets/css/shop-product-detail.css'
import './assets/css/shop-store.css'
import './assets/css/shop-merchant.css'
import './assets/css/shop-auth.css'
import './assets/css/shop-profile.css'
import './assets/css/shop-cart.css'
import './assets/css/shop-page.css'
import './assets/css/footer.css'
import './assets/css/responsive.css'
import './assets/css/shop-credit.css'
import './assets/css/shop-checkout.css'
import './assets/scss/main.scss'
import './assets/css/responsive/dashboard-responsive.css'
import './assets/css/responsive/classification-responsive.css'
import './assets/css/responsive/commodity-responsive.css'
import './assets/css/responsive/discount-responsive.css'
import './assets/css/responsive/auth-responsive.css'
import './assets/css/responsive/shop-mobile-responsive.css'
import './assets/css/responsive/product-detail-responsive.css'
import './assets/css/responsive/cart-responsive.css'
import './assets/css/responsive/checkout-responsive.css'
import './assets/css/responsive/profile-responsive.css'
import './assets/css/responsive/credit-responsive.css'
import './assets/css/responsive/shop-support-responsive.css'
import './assets/css/responsive/store-responsive.css'

import './system/engine/permission'

const app = createApp(App)

const globalOptions = {
    mode: 'auto',
}

window.onerror = function (message, source, lineno, colno, error) {
    document.body.innerHTML = `
        <pre style="white-space: pre-wrap; padding: 20px; color: red;">
${message}
${source}:${lineno}:${colno}
${error && error.stack ? error.stack : ''}
        </pre>
    `
}

app.use(router)
app.use(i18n)
installShopAutoText(app)
app.use(ElementPlus)
app.use(Global)
app.use(PermmissionVue)
app.use(BootstrapVue3)
app.use(BootstrapVue3Wrappers)
app.use(VueApexCharts)
app.use(VueSocialSharing)
app.use(YoutubeIframe)
app.use(V3waterfall)
app.use(createMetaManager(defaultConfig, deepestResolver))
app.use(vueMetaPlugin)
app.use(Vue3VideoPlayer)
app.use(VueViewer, {
    defaultOptions: {
        title: false,
        navbar: false,
        scalable: false,
        rotatable: false,
    },
})
app.use(VueTelInput, globalOptions)
app.component(VueQrcode.name, VueQrcode)
app.component(VueCountdown.name, VueCountdown)

app.mount('#app')
