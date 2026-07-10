<template>
    <main class="shop-credit-history-page" :data-mobile-title="historyText.mobileTitle">
        <button type="button" class="shop-mobile-page-back" @click="$router.back()">
            <i class="fa-solid fa-chevron-left"></i>
        </button>

        <section class="shop-credit-history-hero">
            <p>Credit Services</p>
            <h1>Pinjaman saya</h1>
            <span>Semak sejarah permohonan pinjaman anda di sini.</span>
        </section>

        <section class="shop-credit-history-shell">
            <div v-if="loading" class="shop-credit-history-empty">
                <i class="fa-solid fa-spinner fa-spin"></i>
                <h2>Loading...</h2>
            </div>

            <div v-else-if="!loanList.length" class="shop-credit-history-empty">
                <i class="fa-solid fa-file-invoice-dollar"></i>
                <h2>Pinjaman keusahawanan tidak digunakan</h2>
                <p>Anda belum mempunyai rekod pinjaman.</p>
                <button type="button" @click="goApplication">
                    Pergi untuk memohon
                </button>
            </div>

            <div v-else class="shop-credit-history-card">
                <div class="shop-credit-history-card-head">
                    <div>
                        <p>Records</p>
                        <h2>Senarai pinjaman</h2>
                    </div>

                    <button type="button" @click="goApplication">
                        Memohon baru
                    </button>
                </div>

                <div class="shop-credit-history-table">
                    <div class="shop-credit-history-row head">
                        <span>Tarikh</span>
                        <span>Jumlah</span>
                        <span>Tempoh</span>
                        <span>Faedah</span>
                        <span>Status</span>
                    </div>

                    <div
                        v-for="item in loanList"
                        :key="item.id || item.code"
                        class="shop-credit-history-row"
                    >
                        <span>{{ item.date }}</span>
                        <strong>{{ item.amount }}</strong>
                        <span>{{ item.days }}</span>
                        <span>{{ item.interest }}</span>
                        <em>{{ item.status }}</em>
                    </div>
                </div>
            </div>
        </section>
    </main>
</template>

<script>
import { getLoanRecords } from '@/api/shop.js'

export default {
    name: 'ShopCreditHistory',

    data() {
        return {
            loading: false,
            loanList: [],
        }
    },

    computed: {
        currentLanguage() {
            if (this.$i18n && this.$i18n.locale) {
                return this.$i18n.locale
            }

            return 'ms'
        },

        loanMethodLabel() {
            if (this.currentLanguage === 'en') {
                return 'Account Balance'
            }

            return 'Baki akaun'
        },

        languageKey() {
            const locale = this.currentLanguage

            if (locale === 'en') return 'en'
            if (locale === 'cn' || locale === 'zh') return 'cn'

            return 'bm'
        },

        historyText() {
            const dictionary = {
                en: {
                    mobileTitle: 'My Loan',
                },
                cn: {
                    mobileTitle: '我的贷款',
                },
                bm: {
                    mobileTitle: 'Pinjaman saya',
                },
            }

            return dictionary[this.languageKey] || dictionary.bm
        },
    },

    mounted() {
        this.loadRecords()
    },

    methods: {
        async loadRecords() {
            this.loading = true

            try {
                const value = await getLoanRecords({
                    loan_method: this.loanMethodLabel,
                }, this.currentLanguage)

                if (!value || value.valid === false || value.error) {
                    this.loanList = []
                    return
                }

                this.loanList = this.extractLoanList(value.data).map((item) => this.normalizeLoanRecord(item))
            } catch (error) {
                this.loanList = []
            } finally {
                this.loading = false
            }
        },

        extractLoanList(data = {}) {
            const current = data.current || {}
            const nestedData = data.data || {}

            const candidates = [
                data.dataList,
                data.list,
                data.records,
                data.rows,
                data.loanList,
                current.data,
                current.dataList,
                current.list,
                nestedData.dataList,
                nestedData.list,
                nestedData.records,
                nestedData.rows,
            ]

            for (const candidate of candidates) {
                if (Array.isArray(candidate)) {
                    return candidate
                }
            }

            return this.findArray(data)
        },

        findArray(source, depth = 0) {
            if (!source || depth > 5) {
                return []
            }

            if (Array.isArray(source)) {
                return source
            }

            if (typeof source !== 'object') {
                return []
            }

            for (const value of Object.values(source)) {
                const list = this.findArray(value, depth + 1)

                if (list.length) {
                    return list
                }
            }

            return []
        },

        normalizeLoanRecord(item = {}) {
            return {
                ...item,
                id: item.id || item.code || item.loan_code || '',
                date: item.created_at || item.date || item.request_date || '-',
                amount: item.amount || item.loan_amount || '0.00',
                days: item.days || item.period || '-',
                interest: item.interest || item.daily_rate || item.rate || '0',
                status: item.status_name || item.status || item.state || 'Pending',
            }
        },

        goApplication() {
            this.$router.push({
                name: 'ShopCreditApplication',
            })
        },
    },
}
</script>
