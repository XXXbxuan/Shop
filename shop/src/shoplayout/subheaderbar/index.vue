<template>
    <nav class="shop-navigation" aria-label="Navigasi utama">
        <div class="shop-container shop-navigation-inner">
            <router-link
                v-for="(item, index) in menuList"
                :key="item.label"
                :to="item.to"
                :class="{ active: $route.path === item.to || (index === 0 && $route.path === '/shop') }"
                @click="$emit('close-mobile-menu')"
            >
                {{ item.label }}
            </router-link>
        </div>
    </nav>
</template>

<script>
export default {
    name: 'ShopSubHeaderBar',

    props: {
        mobileMenuOpen: {
            type: Boolean,
            default: false,
        },
    },

    emits: ['close-mobile-menu'],

    data() {
        return {
            menuList: [
                { label: 'Rumah', to: '/shop' },
                { label: 'Klasifikasi', to: '/shop/classification' },
                { label: 'Komoditi', to: '/shop/commodity' },
                { label: 'Produk diskaun', to: '/shop/discount' },
                { label: 'Pedagang menetap di', to: '/shop/merchant' },
                { label: 'Perkhidmatan kredit', to: '/shop/credit' },

            ],
        }
    },
}
</script>
