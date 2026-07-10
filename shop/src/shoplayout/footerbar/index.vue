<template>
    <footer class="shop-footer">
        <div class="shop-footer-grid">
            <section class="shop-footer-links">
                <section
                    v-for="column in footerColumns"
                    :key="column.title"
                    class="shop-footer-column"
                >
                    <h3>{{ column.title }}</h3>
                    <a
                        v-for="link in column.links"
                        :key="link.label"
                        href="#"
                        @click.prevent="goFooterLink(link)"
                    >
                        {{ link.label }}
                    </a>
                </section>
            </section>

            <section class="shop-payment-panel">
                <div class="item-1">
                    <div class="text-1">Kaedah pembayaran</div>

                    <div class="wallet-list">
                        <div
                            v-for="payment in paymentMethods"
                            :key="payment.name"
                            class="wallet-item"
                        >
                            <img :src="payment.icon" :alt="payment.name">
                            <div class="text-1">{{ payment.name }}</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>

        <form class="shop-footer-email" @submit.prevent="sendFooterEmail">
            <span>Melanggan berita</span>
            <input v-model="footerEmail" type="email" placeholder="Masukkan e-mel anda">
            <button type="submit">Langganan</button>
        </form>

        <div class="shop-container shop-footer-bottom">
            <span>© 2026 Shop Demo. Hak cipta terpelihara.</span>
            <span>Direka untuk pengalaman membeli-belah yang lebih mudah.</span>
        </div>
    </footer>
</template>

<script>
import binanceIcon from '@/assets/img/payments/binance.png'
import bitfinexIcon from '@/assets/img/payments/bitfinex.png'
import coinbaseIcon from '@/assets/img/payments/coinbase.png'
import huobiIcon from '@/assets/img/payments/huobi.png'
import krakenIcon from '@/assets/img/payments/kraken.png'
import kucoinIcon from '@/assets/img/payments/kucoin.png'
import metamaskIcon from '@/assets/img/payments/metamask.png'
import okxIcon from '@/assets/img/payments/okx.png'

const footerColumns = [
    {
        title: 'Perkhidmatan pelanggan',
        links: [
            { label: 'Perkhidmatan pelanggan dalam talian', event: 'shop-open-support' },
            { label: 'Hubungi kami', event: 'shop-open-faq' },
        ],
    },
    {
        title: 'Pulangan dan pertukaran',
        links: [
            { label: 'Dasar Privasi', route: '/shop/page/security' },
            { label: 'Dasar Pulangan', route: '/shop/page/return' },
            { label: 'Penghantaran dan pickup', route: '/shop/page/exchange' },
            { label: 'Dasar Penjual', route: '/shop/page/seller' },
        ],
    },
    {
        title: 'Pusat Pengguna',
        links: [
            { label: 'Pendaftaran Pengguna', route: '/register' },
            { label: 'Pertanyaan pesanan', route: '/my_order' },
            { label: 'Koleksi Produk', route: '/my_product_collection' },
            { label: 'Dompet saya', route: '/my_wallet' },
        ],
    },
    {
        title: 'Mengenai kita',
        links: [
            { label: 'Mengenai kita', url: 'https://www.aboutamazon.com/about-us' },
            { label: 'Pengambilan', url: 'https://www.aboutamazon.com/impact/economy/job-creation' },
            { label: 'Berita', url: 'https://www.aboutamazon.com/news' },
            { label: 'Kenyataan hamba moden', url: 'https://www.aboutamazon.com/impact/community' },
        ],
    },
]

const paymentMethods = [
    { name: 'Binance', icon: binanceIcon },
    { name: 'Huobi', icon: huobiIcon },
    { name: 'OKX', icon: okxIcon },
    { name: 'Kraken', icon: krakenIcon },
    { name: 'Coinbase', icon: coinbaseIcon },
    { name: 'MetaMask', icon: metamaskIcon },
    { name: 'KuCoin', icon: kucoinIcon },
    { name: 'Bitfinex', icon: bitfinexIcon },
]

export default {
    name: 'ShopFooterBar',

    data() {
        return {
            footerColumns,
            paymentMethods,
            footerEmail: '',
        }
    },

    methods: {
        goFooterLink(link) {
            if (!link) return

            if (link.event) {
                window.dispatchEvent(new CustomEvent(link.event))
                return
            }

            if (link.url) {
                this.$m.openBrowser(link.url)
                return
            }

            if (!link.route) return

            this.$router.push(link.route)
        },

        sendFooterEmail() {
            if (!this.footerEmail) {
                this.$message({
                    message: 'Sila masukkan e-mel anda',
                    type: 'warning',
                    duration: 1200,
                })
                return
            }

            this.$message({
                message: 'Langganan berjaya',
                type: 'success',
                duration: 1200,
            })
            this.footerEmail = ''
        },
    },
}
</script>
