<template>
    <footer class="shop-footer">
        <div class="shop-container shop-footer-grid">
            <section class="shop-newsletter">
                <p class="shop-footer-kicker">SHOP DEMO</p>
                <h2>Membeli-belah yang terasa lebih mudah.</h2>
                <p>Temui produk, pembekal dan kedai pilihan dalam satu pengalaman yang ringkas dan jelas.</p>
                <button class="shop-footer-brand-link" type="button">
                    Kenali Shop Demo
                    <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                </button>
            </section>

            <section v-for="column in footerColumns" :key="column.title" class="shop-footer-column">
                <h3>{{ column.title }}</h3>
                <a v-for="link in column.links" :key="link" href="#" @click.prevent>{{ link }}</a>
            </section>
        </div>

        <div class="shop-container shop-footer-bottom">
            <span>© 2026 Shop Demo. Hak cipta terpelihara.</span>
            <span>Direka untuk pengalaman membeli-belah yang lebih mudah.</span>
        </div>
    </footer>
</template>

<script>
export default {
    name: 'ShopFooterBar',

    data() {
        return {
            footerColumns: [
                {
                    title: 'Perkhidmatan pelanggan',
                    links: ['Khidmat dalam talian', 'Hubungi kami', 'Penghantaran', 'Pemulangan'],
                },
                {
                    title: 'Pusat pengguna',
                    links: ['Daftar pengguna', 'Semakan pesanan', 'Kegemaran saya', 'Akaun saya'],
                },
                {
                    title: 'Tentang kami',
                    links: ['Kisah kami', 'Kerjaya', 'Berita', 'Dasar privasi'],
                },
            ],
        }
    },
}
</script>
