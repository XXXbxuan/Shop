<template>
    <header class="shop-header">
        <div class="shop-container shop-header-row">
            <button class="shop-wordmark shop-wordmark-logo-button" type="button" @click="$router.push('/shop')">
                <img
                    class="shop-wordmark-logo"
                    src="https://shopdemoai.xyz/assets/logo-BtJFXMnz.png"
                    alt="Shop Demo"
                >
            </button>

            <label class="shop-search">
                <span class="shop-search-symbol" aria-hidden="true"></span>
                <input
                    v-model="search"
                    type="search"
                    placeholder="Cari sumber barang, barangan, pembekal atau pembelian"
                >
                <button type="button">Cari</button>
            </label>

            <div class="shop-header-actions">
                <button class="shop-header-icon-btn" type="button" aria-label="Troli">
                    <i class="fa-solid fa-cart-plus" aria-hidden="true"></i>
                </button>

                <div class="shop-header-dropdown" :class="{ open: openMenu === 'help' }" @click.stop>
                    <button
                        class="shop-header-icon-btn"
                        type="button"
                        aria-label="Bantuan pelanggan"
                        :aria-expanded="openMenu === 'help'"
                        @click="toggleMenu('help')"
                    >
                        <i class="fa-solid fa-headset" aria-hidden="true"></i>
                    </button>

                    <div class="shop-header-dropdown-menu">
                        <button type="button" @click="closeMenus">
                            <i class="fa-solid fa-headset" aria-hidden="true"></i>
                            Khidmat pelanggan
                        </button>
                        <button type="button" @click="closeMenus">
                            <i class="fa-regular fa-comments" aria-hidden="true"></i>
                            FAQ / Mesej
                        </button>
                    </div>
                </div>

                <div class="shop-header-dropdown" :class="{ open: openMenu === 'language' }" @click.stop>
                    <button
                        class="shop-header-icon-btn shop-language-icon-btn"
                        type="button"
                        aria-label="Pilih bahasa"
                        :aria-expanded="openMenu === 'language'"
                        @click="toggleMenu('language')"
                    >
                        <span class="shop-language-flag">{{ selectedLanguage.flag }}</span>
                        <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                    </button>

                    <div class="shop-header-dropdown-menu shop-language-menu">
                        <button
                            v-for="language in languages"
                            :key="language.code"
                            type="button"
                            :class="{ active: selectedLanguage.code === language.code }"
                            @click="chooseLanguage(language)"
                        >
                            <span>{{ language.flag }}</span>
                            {{ language.label }}
                        </button>
                    </div>
                </div>

                <div class="shop-header-dropdown shop-user-dropdown" :class="{ open: openMenu === 'account' }" @click.stop>
                    <button
                        class="shop-header-icon-btn"
                        type="button"
                        aria-label="Akaun saya"
                        :aria-expanded="openMenu === 'account'"
                        @click="toggleMenu('account')"
                    >
                        <i class="fa-regular fa-circle-user" aria-hidden="true"></i>
                    </button>

                    <div class="shop-header-dropdown-menu shop-account-menu">
                        <button type="button" @click="closeMenus">
                            <i class="fa-regular fa-circle-user" aria-hidden="true"></i>
                            Log masuk
                        </button>
                        <button type="button" @click="closeMenus">
                            <i class="fa-solid fa-user-plus" aria-hidden="true"></i>
                            Daftar
                        </button>
                    </div>
                </div>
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
            openMenu: null,
            selectedLanguage: {
                code: 'MY',
                label: 'Malaysia',
                flag: '🇲🇾',
            },
            languages: [
                { code: 'MY', label: 'Malaysia', flag: '🇲🇾' },
                { code: 'EN', label: 'English', flag: '🇬🇧' },
                { code: 'CN', label: '中文', flag: '🇨🇳' },
                { code: 'ID', label: 'Indonesia', flag: '🇮🇩' },
            ],
        }
    },

    mounted() {
        document.addEventListener('click', this.closeMenus)
    },

    beforeUnmount() {
        document.removeEventListener('click', this.closeMenus)
    },

    methods: {
        toggleMenu(menu) {
            this.openMenu = this.openMenu === menu ? null : menu
        },

        closeMenus() {
            this.openMenu = null
        },

        chooseLanguage(language) {
            this.selectedLanguage = language
            this.closeMenus()
        },
    },
}
</script>
