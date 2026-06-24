<template>
    <header class="shop-header">
        <div class="shop-container shop-utility-bar">
            <button class="shop-wordmark" type="button" @click="$router.push('/shop')">
                <span class="shop-wordmark-mark">S</span>
                <span>SHOP DEMO</span>
            </button>

            <div class="shop-account-links">
                <button type="button">Log masuk</button>
                <span>atau</span>
                <button type="button">Daftar</button>
            </div>
        </div>

        <div class="shop-container shop-main-header">
            <label class="shop-search">
                <span class="shop-search-symbol" aria-hidden="true"></span>
                <input
                    v-model="search"
                    type="search"
                    placeholder="Cari sumber barang, barangan, pembekal atau pembelian"
                >
                <button type="button">Cari</button>
            </label>

            <div class="shop-quick-actions">
                <button type="button" aria-label="Troli">
                    <span class="shop-action-icon shop-cart-icon" aria-hidden="true"></span>
                    <span>Troli</span>
                </button>
                <button type="button" aria-label="Akaun saya">
                    <span class="shop-action-icon shop-user-icon" aria-hidden="true"></span>
                    <span>Saya</span>
                </button>
            </div>
        </div>
    </header>
</template>

<script>
export default {
    name: 'ShopHeaderBar',

    data() {
        return {
            search: '',
        }
    },
}
</script>
