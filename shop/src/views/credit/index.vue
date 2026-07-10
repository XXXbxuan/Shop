<template>
    <main class="shop-credit-page" :data-mobile-title="creditMobileTitle">
        <button type="button" class="shop-mobile-page-back" @click="$router.back()">
            <i class="fa-solid fa-chevron-left"></i>
        </button>

        <!-- Hero -->
        <section class="shop-credit-hero">
            <div
                class="shop-credit-hero-panel"
                :style="heroBackgroundStyle"
            >
                <div class="shop-credit-hero-card">
                    <h1>{{ $t('credit.hero.title') }}</h1>

                    <p>{{ $t('credit.hero.description') }}</p>

                    <div class="shop-credit-hero-actions">
                        <button type="button" @click="goCreditApplication">
                            {{ $t('credit.hero.primaryAction') }}
                        </button>

                        <button type="button" @click="goCreditHistory">
                            {{ $t('credit.hero.secondaryAction') }}
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Benefits -->
        <section class="shop-credit-benefits">
            <div class="shop-credit-benefit-band" aria-hidden="true"></div>

            <div class="shop-credit-benefit-grid">
                <article
                    v-for="item in benefitList"
                    :key="item.titleKey"
                    class="shop-credit-benefit-card"
                >
                    <div class="shop-credit-benefit-icon-box">
                        <img :src="item.icon" :alt="$t(item.titleKey)">
                    </div>

                    <h2>{{ $t(item.titleKey) }}</h2>
                    <p>{{ $t(item.descKey) }}</p>
                </article>
            </div>
        </section>

        <!-- Partners / Company -->
        <section class="shop-credit-company">
            <div class="shop-credit-company-stage">
                <div class="shop-credit-company-photo">
                    <img :src="companyImage" :alt="$t('credit.company.title')">
                </div>

                <div class="shop-credit-company-title-card">
                    <h2>{{ $t('credit.company.title') }}</h2>

                    <div class="shop-credit-bank-grid">
                        <div
                            v-for="bank in bankLogoList"
                            :key="bank.name"
                            class="shop-credit-bank-item"
                        >
                            <img
                                v-if="bank.src"
                                :src="bank.src"
                                :alt="bank.name"
                            >

                            <strong v-else>
                                {{ bank.name }}
                            </strong>
                        </div>
                    </div>
                </div>

                <div class="shop-credit-company-orange" aria-hidden="true"></div>

                <div class="shop-credit-company-copy-card">
                    <p>{{ $t('credit.company.description') }}</p>
                </div>
            </div>
        </section>
    </main>
</template>

<script>
import creditBg from '@/assets/images/credit/credit-bg.jpg'

export default {
    name: 'ShopCredit',

    data() {
        return {
            heroImage: creditBg,
            companyImage: 'https://shopdemoai.xyz/assets/credit-about-bg-nBHK0HV9.jpg',
            isMobileCredit: false,

            benefitList: [
                {
                    titleKey: 'credit.benefits.flexible.title',
                    descKey: 'credit.benefits.flexible.description',
                    icon: 'https://shopdemoai.xyz/assets/credit-icon-1-BoahkTj_.png',
                },
                {
                    titleKey: 'credit.benefits.fast.title',
                    descKey: 'credit.benefits.fast.description',
                    icon: 'https://shopdemoai.xyz/assets/credit-icon-2-DhHgxbVT.png',
                },
                {
                    titleKey: 'credit.benefits.safe.title',
                    descKey: 'credit.benefits.safe.description',
                    icon: 'https://shopdemoai.xyz/assets/credit-icon-3-DtQYv77l.png',
                },
            ],

            bankLogoList: [
                {
                    name: 'CIMB Clicks',
                    src: 'https://shopdemoai.xyz/assets/bank-logo-1-D3NvL2u-.png',
                },
                {
                    name: 'CIMB Bank',
                    src: 'https://shopdemoai.xyz/assets/bank-logo-2-D87XQLGG.png',
                },
                {
                    name: 'RHB',
                    src: 'https://shopdemoai.xyz/assets/bank-logo-3--BQowXqN.png',
                },
                {
                    name: 'DBS',
                    src: '',
                },
                {
                    name: 'GRACELOAN ADVANCE',
                    src: 'https://shopdemoai.xyz/assets/bank-logo-5-CLXPQRQo.png',
                },
                {
                    name: 'lendela',
                    src: 'https://shopdemoai.xyz/assets/bank-logo-6-CJD98UwW.png',
                },
                {
                    name: 'Epay Cash',
                    src: 'https://shopdemoai.xyz/assets/bank-logo-7-df80AZoC.png',
                },
                {
                    name: 'Hang Seng Bank',
                    src: 'https://shopdemoai.xyz/assets/bank-logo-8-DRQmXiQ0.png',
                },
                {
                    name: 'HSBC',
                    src: 'https://shopdemoai.xyz/assets/bank-logo-9-Dlrwcb_b.png',
                },
            ],
        }
    },

    computed: {
        creditMobileTitle() {
            const locale = this.$i18n && this.$i18n.locale ? this.$i18n.locale : 'ms'

            if (locale === 'en') return 'Credit Service'
            if (locale === 'cn' || locale === 'zh') return '信贷服务'

            return 'Perkreditan kredit'
        },

        heroBackgroundStyle() {
            if (this.isMobileCredit) {
                return null
            }

            return {
                backgroundImage: `url(${this.heroImage})`,
            }
        },
    },

    mounted() {
        this.checkCreditMobile()
        window.addEventListener('resize', this.checkCreditMobile)
    },

    beforeUnmount() {
        window.removeEventListener('resize', this.checkCreditMobile)
    },

    methods: {
        checkCreditMobile() {
            this.isMobileCredit = window.innerWidth <= 640
        },

        goCreditApplication() {
            this.$router.push({
                name: 'ShopCreditApplication',
            })
        },

        goCreditHistory() {
            this.$router.push({
                name: 'ShopCreditHistory',
            })
        },
    },
}
</script>
