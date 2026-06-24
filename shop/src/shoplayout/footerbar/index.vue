<template>
    <footer class="shop-footer">
        <div class="shop-container shop-footer-grid">
            <section class="shop-newsletter">
                <p class="shop-footer-kicker">Ikuti perkembangan kami</p>
                <h2>Jangan terlepas tawaran terbaik.</h2>
                <p>Berita, koleksi baru dan diskaun dihantar terus ke peti masuk anda.</p>

                <form class="shop-newsletter-form" @submit.prevent="subscribed = true">
                    <input type="email" required placeholder="Masukkan e-mel anda">
                    <button type="submit">{{ subscribed ? 'Berjaya!' : 'Langgan' }}</button>
                </form>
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
            subscribed: false,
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
