<template>
    <main class="shop-auth-page">
        <section class="shop-auth-shell">
            <div class="shop-auth-panel shop-auth-form-panel">
                <button class="shop-auth-back" type="button" @click="$router.back()">
                    <i class="fa-light fa-arrow-left"></i>
                    Kembali
                </button>

                <p class="shop-auth-kicker">SHOP DEMO ACCOUNT</p>
                <h1>Log masuk</h1>
                <p class="shop-auth-subtitle">Masuk ke akaun anda untuk terus membeli, menyimpan pilihan dan mengurus pesanan.</p>

                <div class="shop-auth-tabs">
                    <button
                        type="button"
                        :class="{ active: loginType === 'email' }"
                        @click="loginType = 'email'"
                    >
                        E-mel
                    </button>
                    <button
                        type="button"
                        :class="{ active: loginType === 'phone' }"
                        @click="loginType = 'phone'"
                    >
                        Nombor telefon
                    </button>
                </div>

                <form class="shop-auth-form" @submit.prevent="submitLogin">
                    <label v-if="loginType === 'email'" class="shop-auth-field">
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

                    <div class="shop-auth-links">
                        <span>Belum ada akaun? <button type="button" @click="$router.push('/register')">Daftar</button></span>
                        <button type="button" @click="openSupport">Lupakan kata laluan</button>
                    </div>

                    <p v-if="feedback" class="shop-auth-feedback" :class="{ error: feedbackType === 'error' }">
                        {{ feedback }}
                    </p>

                    <button class="shop-auth-submit" type="submit" :disabled="loading">
                        {{ loading ? 'Memproses...' : 'Log masuk' }}
                        <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                    </button>
                </form>
            </div>

            <aside class="shop-auth-panel shop-auth-art-panel">
                <span class="shop-auth-art-label">SECURE SHOPPING</span>
                <div class="shop-auth-phone-art">
                    <i class="fa-solid fa-mobile-screen-button"></i>
                    <i class="fa-solid fa-cart-shopping"></i>
                </div>
                <h2>Akaun Shop Demo anda, lebih ringkas.</h2>
                <p>Semua permintaan dihantar melalui kaedah API asal supaya flow kekal sama seperti website asal.</p>
            </aside>
        </section>
    </main>
</template>

<script>
import {
    loginShop,
    getCommonProgress,
    getFallbackPhonePrefixOptions,
    extractPhonePrefixOptions,
} from '@/api/shop.js'
import { removeItem, setItem } from '@/system/store/localstorage.js'

export default {
    name: 'ShopLogin',

    data() {
        return {
            loginType: 'email',
            loading: false,
            feedback: '',
            feedbackType: 'normal',
            form: {
                type: 'email',
                email: '',
                phone_prefix: '60',
                phone_mobile: '',
                password: '',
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

        openSupport() {
            window.dispatchEvent(new CustomEvent('shop-open-support'))
        },

        submitLogin() {
            this.loading = true
            this.feedback = ''
            removeItem('authSignToken')
            removeItem('tokenExpire')

            const payload = {
                type: this.loginType,
                email: this.loginType === 'email' ? this.form.email : '',
                phone_prefix: this.loginType === 'phone' ? this.form.phone_prefix : '',
                phone_mobile: this.loginType === 'phone' ? this.form.phone_mobile : '',
                password: this.form.password,
            }

            loginShop(payload, this.$i18n.locale || 'ms')
                .then((value) => {
                    if (!value) {
                        this.feedbackType = 'error'
                        this.feedback = 'API tidak memberi respons login yang lengkap.'
                        return
                    }

                    const data = value.data || {}
                    const message = this.getResponseMessage(data) || this.getResponseMessage(value)

                    if (value.valid) {
                        this.saveLoginSession(data)
                        this.feedbackType = 'normal'
                        this.feedback = message || 'Log masuk berjaya.'
                        this.$router.push('/shop')
                    } else {
                        this.feedbackType = 'error'
                        this.feedback = message || 'Maklumat log masuk tidak lengkap atau tidak sah.'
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

        saveLoginSession(data) {
            const token = this.findAuthToken(data)

            if (token) {
                setItem('authSignToken', token)
            }

            if (data.user || data.member || data.userInfo || data.memberInfo) {
                setItem('shopUserInfo', data.user || data.member || data.userInfo || data.memberInfo)
            } else if (data.username || data.login || data.affiliateID || data.affiliate_id) {
                setItem('shopUserInfo', {
                    login: data.username || data.login,
                    affiliate_id: data.affiliateID || data.affiliate_id,
                    name: data.name || '',
                })
            }
        },

        findAuthToken(data) {
            const exactKeys = [
                'authSignToken',
                'auth_sign_token',
                'signToken',
                'sign_token',
                'accessToken',
                'access_token',
                'memberToken',
                'member_token',
                'userToken',
                'user_token',
                'loginToken',
                'login_token',
                'thisToken',
                'this_token',
                'apiToken',
                'api_token',
                'fToken',
                'f_token',
                'token',
            ]

            const search = (value) => {
                if (!value || typeof value !== 'object') return ''

                for (const key of exactKeys) {
                    if (typeof value[key] === 'string' && value[key]) {
                        return value[key]
                    }
                }

                for (const child of Object.values(value)) {
                    if (child && typeof child === 'object') {
                        const token = search(child)
                        if (token) return token
                    }
                }

                return ''
            }

            return search(data)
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
