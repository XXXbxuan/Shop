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
                    <a v-for="link in column.links" :key="link" href="#" @click.prevent>
                        {{ link }}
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
        links: ['Perkhidmatan pelanggan dalam talian', 'Hubungi kami'],
    },
    {
        title: 'Pulangan dan pertukaran',
        links: ['Dasar Privasi', 'Dasar Pulangan', 'Penghantaran dan pickup', 'Dasar Penjual'],
    },
    {
        title: 'Pusat Pengguna',
        links: ['Pendaftaran Pengguna', 'Pertanyaan pesanan', 'Koleksi Produk', 'Dompet saya'],
    },
    {
        title: 'Mengenai kita',
        links: ['Mengenai kita', 'Pengambilan', 'Berita', 'Kenyataan hamba moden'],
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
        }
    },
}
</script>
