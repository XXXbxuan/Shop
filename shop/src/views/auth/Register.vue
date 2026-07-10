<template>
    <main class="shop-auth-page">
        <section class="shop-auth-shell shop-auth-shell-register">
            <div class="shop-auth-panel shop-auth-form-panel">
                <button class="shop-auth-back" type="button" @click="$router.back()">
                    <i class="fa-light fa-arrow-left"></i>
                    Kembali
                </button>

                <p class="shop-auth-kicker">NEW SHOP DEMO ACCOUNT</p>
                <h1>Daftar</h1>
                <p class="shop-auth-subtitle">Daftar akaun baru menggunakan e-mel atau nombor telefon.</p>

                <div class="shop-auth-tabs">
                    <button
                        type="button"
                        :class="{ active: registerType === 'email' }"
                        @click="registerType = 'email'"
                    >
                        E-mel
                    </button>
                    <button
                        type="button"
                        :class="{ active: registerType === 'phone' }"
                        @click="registerType = 'phone'"
                    >
                        Nombor telefon
                    </button>
                </div>

                <form class="shop-auth-form" @submit.prevent="submitRegister">
                    <label v-if="registerType === 'email'" class="shop-auth-field">
                        <span>E-mel</span>
                        <input v-model="form.email" type="email" placeholder="Sila masukkan e-mel">
                    </label>

                    <label v-else class="shop-auth-field">
                        <span>Nombor telefon</span>
                        <div class="shop-auth-phone">
                            <select v-model="form.phone_prefix" aria-label="phone prefix">
                                <option
                                    v-for="country in phonePrefixOptions"
                                    :key="country.value"
                                    :value="country.value"
                                >
                                    {{ country.label }}
                                </option>
                            </select>
                            <input v-model="form.phone_mobile" type="text" placeholder="Sila masukkan nombor telefon">
                        </div>
                    </label>

                    <label class="shop-auth-field">
                        <span>Kata laluan masuk</span>
                        <input v-model="form.password" type="password" placeholder="Sila masukkan kata laluan masuk anda">
                    </label>

                    <label class="shop-auth-field">
                        <span>Sahkan kata laluan masuk anda</span>
                        <input v-model="form.confirm_password" type="password" placeholder="Sila masukkan kata laluan masuk sahkan">
                    </label>

                    <div class="shop-auth-links">
                        <span>Sudah mempunyai akaun? <button type="button" @click="$router.push('/login')">Log masuk</button></span>
                    </div>

                    <p v-if="feedback" class="shop-auth-feedback" :class="{ error: feedbackType === 'error' }">
                        {{ feedback }}
                    </p>

                    <button class="shop-auth-submit" type="submit" :disabled="loading">
                        {{ loading ? 'Memproses...' : 'Daftar' }}
                        <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                    </button>
                </form>
            </div>

            <aside class="shop-auth-panel shop-auth-art-panel">
                <span class="shop-auth-art-label">JOIN SHOP DEMO</span>
                <div class="shop-auth-phone-art">
                    <i class="fa-solid fa-mobile-screen-button"></i>
                    <i class="fa-solid fa-bag-shopping"></i>
                </div>
                <h2>Mulakan akaun baru dengan satu flow yang kemas.</h2>
                <p>Template ini ikut warna dashboard sekarang: putih, hitam dan oren Shop Demo.</p>
            </aside>
        </section>
    </main>
</template>

<script>
import {
    registerShop,
    getCommonProgress,
    getFallbackPhonePrefixOptions,
    extractPhonePrefixOptions,
} from '@/api/shop.js'

export default {
    name: 'ShopRegister',

    data() {
        return {
            registerType: 'email',
            loading: false,
            feedback: '',
            feedbackType: 'normal',
            form: {
                type: 'email',
                email: '',
                phone_prefix: '60',
                phone_mobile: '',
                password: '',
                confirm_password: '',
            },
            phonePrefixOptions: getFallbackPhonePrefixOptions(),
        }
    },

    mounted() {
        this.loadPhonePrefixOptions()
    },

    methods: {
        loadPhonePrefixOptions() {
            getCommonProgress(this.$i18n.locale || 'ms')
                .then((value) => {
                    const options = extractPhonePrefixOptions(value || {})

                    this.phonePrefixOptions = options

                    if (!options.some((item) => item.value === this.form.phone_prefix)) {
                        this.form.phone_prefix = options[0] ? options[0].value : '60'
                    }
                })
                .catch(() => {})
        },

        submitRegister() {
            this.loading = true
            this.feedback = ''

            const payload = {
                type: this.registerType,
                email: this.registerType === 'email' ? this.form.email : '',
                phone_prefix: this.registerType === 'phone' ? this.form.phone_prefix : '',
                phone_mobile: this.registerType === 'phone' ? this.form.phone_mobile : '',
                password: this.form.password,
                confirm_password: this.form.confirm_password,
            }

            registerShop(payload, this.$i18n.locale || 'ms')
                .then((value) => {
                    if (!value) {
                        this.feedbackType = 'error'
                        this.feedback = 'API tidak memberi respons daftar yang lengkap.'
                        return
                    }

                    const data = value.data || {}
                    const message = this.getResponseMessage(data) || this.getResponseMessage(value)

                    if (value.valid) {
                        this.feedbackType = 'normal'
                        this.feedback = message || 'Pendaftaran berjaya.'
                        setTimeout(() => {
                            this.$router.push('/login')
                        }, 800)
                    } else {
                        this.feedbackType = 'error'
                        this.feedback = message || 'Maklumat pendaftaran tidak lengkap atau tidak sah.'
                    }
                })
                .catch((error) => {
                    this.feedbackType = 'error'
                    this.feedback = this.getErrorMessage(error) || 'Tidak dapat menyambung ke pelayan buat masa ini.'
                })
                .finally(() => {
                    this.loading = false
                })
        },

        getResponseMessage(data) {
            if (!data) return ''

            const message = data.returnMsg || data.msg || data.message || data.error || data.returnMsgCode

            if (Array.isArray(message)) {
                return message.join(', ')
            }

            return message || ''
        },

        getErrorMessage(error) {
            const data = error && error.response && error.response.data

            return this.getResponseMessage(data)
        },
    },
}
</script>
