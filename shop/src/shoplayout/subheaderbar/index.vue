<template>
    <nav class="shop-navigation" aria-label="Navigasi utama">
        <div class="shop-container shop-navigation-inner">
            <a
                v-for="(item, index) in menuList"
                :key="item"
                href="#"
                :class="{ active: index === 0 }"
                @click.prevent
            >
                {{ item }}
            </a>
        </div>
    </nav>
</template>

<script>
export default {
    name: 'ShopSubHeaderBar',

    data() {
        return {
            menuList: [
                'Rumah',
                'Klasifikasi',
                'Komoditi',
                'Produk diskaun',
                'Pedagang menetap di',
                'Perkhidmatan kredit',
            ],
        }
    },
}
</script>
