<template>
    <main class="shop-merchant-page" :data-mobile-title="merchantMobileTitle">
        <button type="button" class="shop-mobile-page-back" @click="$router.back()">
            <i class="fa-solid fa-chevron-left"></i>
        </button>

        <section class="shop-merchant-editorial-section">
            <div class="shop-merchant-container">
                <article class="shop-merchant-editorial-card">
                    <div class="shop-merchant-left">
                        

                        <div class="shop-merchant-vertical-image">
                            <span class="shop-merchant-image-corner shop-merchant-image-corner-left"></span>
                            <span class="shop-merchant-image-corner shop-merchant-image-corner-right"></span>

                            <img :src="heroImage" :alt="tText('mix.table_page_6')">
                        </div>
                    </div>

                    <div class="shop-merchant-right">
                        <div class="shop-merchant-right-inner">

                            <h1>{{ tText('mix.table_page_6') }}</h1>

                            <p class="shop-merchant-desc">
                                {{ tText('mix.table_page_7') }}
                            </p>

                            <button type="button" class="shop-merchant-action" @click="scrollToApplication">
                                {{ tText('mix.table_submit_application') }}
                                <i class="fa-light fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                </article>
            </div>
        </section>

        <section class="shop-merchant-benefit-section">
            <div class="shop-merchant-container">
                <div class="shop-merchant-section-head">
                    <h2>{{ tText('mix.table_page_8') }}</h2>
                </div>

                <div class="shop-merchant-benefit-grid">
                    <article
                        v-for="item in benefitList"
                        :key="item.number"
                        class="shop-merchant-benefit-card"
                    >
                        <span class="shop-merchant-benefit-icon">
                            <i :class="item.icon" aria-hidden="true"></i>
                        </span>

                        <h3>{{ tText(item.titleKey) }}</h3>
                        <p>{{ tText(item.descKey) }}</p>
                    </article>
                </div>
            </div>
        </section>

        <section class="shop-merchant-process-section">
            <div class="shop-merchant-container">
                <div class="shop-merchant-process-card">
                    <span class="shop-merchant-process-pattern" aria-hidden="true"></span>

                    <div class="shop-merchant-process-media">
                        <img :src="processImage" :alt="tText('mix.table_page_15')">
                    </div>

                    <div class="shop-merchant-process-copy">
                        <p>PROCESS</p>
                        <h2>{{ tText('mix.table_page_15') }}</h2>

                        <div
                            v-for="item in processList"
                            :key="item.number"
                            class="shop-merchant-process-step"
                        >
                            <span>{{ item.number }}</span>
                            <div>
                                <h3>{{ tText(item.titleKey) }}</h3>
                                <p>{{ tText(item.descKey) }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="merchant-application" class="shop-merchant-application-section">
            <div class="shop-merchant-container">
                <div class="shop-merchant-application-card">
                    <div class="shop-merchant-application-head">
                        <p>APPLICATION</p>
                        <h2>{{ tText('mix.table_business_info') }}</h2>
                    </div>

                    <form class="shop-merchant-form shop-merchant-step-form" @submit.prevent="submitMerchant">
                        <div class="shop-merchant-step-tabs">
                            <button
                                v-for="(step, index) in applicationSteps"
                                :key="step.number"
                                type="button"
                                class="shop-merchant-step-tab"
                                :class="{ active: activeApplicationStep === index }"
                                @click="goToApplicationStep(index)"
                            >
                                <span>{{ step.number }}</span>
                                <strong>{{ step.title }}</strong>
                            </button>
                        </div>

                        <section class="shop-merchant-step-panel">
                            <div class="shop-merchant-step-number">{{ activeStep.number }}</div>

                            <div class="shop-merchant-step-content">
                                <div class="shop-merchant-form-part-title">
                                    <h3>{{ activeStep.title }}</h3>
                                    <p>{{ activeStep.summary }}</p>
                                </div>

                                <div v-show="activeStep.key === 'store'" class="shop-merchant-step-body">

                                    <div class="shop-merchant-field shop-merchant-field-full">
                                        <label>{{ tText('mix.table_merchant_logo') }}</label>
                                        <div class="shop-merchant-upload" @click="openUploadFile('logo')">
                                            <img v-if="postForm.logo" :src="postForm.logo" alt="">
                                            <i v-else class="fa-solid fa-camera"></i>
                                            <input
                                                id="logo"
                                                type="file"
                                                accept="image/*"
                                                @change="uploadFileChange('logo')"
                                            >
                                        </div>
                                    </div>

                                    <div class="shop-merchant-field">
                                        <label>{{ tText('mix.table_merchant_name') }}</label>
                                        <input
                                            v-model="postForm.shop_name"
                                            type="text"
                                            :placeholder="tText('mix.table_merchant_name_ph')"
                                        >
                                    </div>

                                    <div class="shop-merchant-field">
                                        <label>{{ tText('mix.table_merchant_address') }}</label>
                                        <input
                                            v-model="postForm.address"
                                            type="text"
                                            :placeholder="tText('mix.table_merchant_address_ph')"
                                        >
                                    </div>

                                    <div class="shop-merchant-field">
                                        <label>{{ tText('mix.table_nation') }}</label>
                                        <select v-model="postForm.country_id">
                                            <option value="">{{ tText('mix.table_nation_ph') }}</option>
                                            <option
                                                v-for="country in countryList"
                                                :key="country.id"
                                                :value="country.id"
                                            >
                                                {{ country.name }}
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                <div v-show="activeStep.key === 'identity'" class="shop-merchant-step-body">
                                    <div class="shop-merchant-field">
                                        <label>{{ tText('mix.table_real_name') }}</label>
                                        <input
                                            v-model="postForm.name"
                                            type="text"
                                            :placeholder="tText('mix.table_real_name_ph')"
                                        >
                                    </div>

                                    <div class="shop-merchant-field">
                                        <label>{{ tText('mix.table_id_number') }}</label>
                                        <input
                                            v-model="postForm.icpass"
                                            type="text"
                                            :placeholder="tText('mix.table_id_number_ph')"
                                        >
                                    </div>

                                    <div class="shop-merchant-field shop-merchant-field-full">
                                        <label>{{ tText('mix.table_id_photo') }}</label>
                                        <div class="shop-merchant-upload-row">
                                            <div class="shop-merchant-upload" @click="openUploadFile('ic_front')">
                                                <img v-if="postForm.ic_front" :src="postForm.ic_front" alt="">
                                                <i v-else class="fa-solid fa-camera"></i>
                                                <input
                                                    id="ic_front"
                                                    type="file"
                                                    accept="image/*"
                                                    @change="uploadFileChange('ic_front')"
                                                >
                                            </div>

                                            <div class="shop-merchant-upload" @click="openUploadFile('ic_back')">
                                                <img v-if="postForm.ic_back" :src="postForm.ic_back" alt="">
                                                <i v-else class="fa-solid fa-camera"></i>
                                                <input
                                                    id="ic_back"
                                                    type="file"
                                                    accept="image/*"
                                                    @change="uploadFileChange('ic_back')"
                                                >
                                            </div>

                                            <div class="shop-merchant-sample">
                                                <p>{{ tText('mix.table_photo_example') }}</p>
                                                <div>
                                                    <span><i class="fa-solid fa-id-card"></i></span>
                                                    <span><i class="fa-regular fa-address-card"></i></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div v-show="activeStep.key === 'contact'" class="shop-merchant-step-body">
                                    <div class="shop-merchant-field">
                                        <label>{{ tText('mix.table_verify_contact') }}</label>
                                        <select v-model="postForm.type">
                                            <option value="phone">{{ tText('mix.table_phone_number') }}</option>
                                            <option value="email">{{ tText('mix.table_email') }}</option>
                                        </select>
                                    </div>

                                    <div v-if="postForm.type === 'phone'" class="shop-merchant-field">
                                        <label>{{ tText('mix.table_phone_number') }}</label>
                                        <div class="shop-merchant-phone">
                                            <input v-model="defaultCountry.default" type="text" aria-label="phone prefix">
                                            <input
                                                v-model="postForm.phone_mobile"
                                                type="text"
                                                :placeholder="tText('mix.table_phone_number_ph')"
                                            >
                                        </div>
                                    </div>

                                    <div v-if="postForm.type === 'email'" class="shop-merchant-field">
                                        <label>{{ tText('mix.table_email') }}</label>
                                        <input
                                            v-model="postForm.email"
                                            type="email"
                                            :placeholder="tText('mix.table_email_ph')"
                                        >
                                    </div>

                                    <div class="shop-merchant-field">
                                        <label>{{ tText('mix.table_login_password') }}</label>
                                        <input
                                            v-model="postForm.password"
                                            type="password"
                                            :placeholder="tText('mix.table_login_password_ph')"
                                        >
                                    </div>

                                    <div class="shop-merchant-field">
                                        <label>{{ tText('mix.table_login_password_confirm') }}</label>
                                        <input
                                            v-model="postForm.confirm_password"
                                            type="password"
                                            :placeholder="tText('mix.table_login_password_confirm_ph')"
                                        >
                                    </div>

                                    <div class="shop-merchant-field">
                                        <label>{{ tText('mix.table_sponsor') }}</label>
                                        <input
                                            v-model="postForm.sponsor"
                                            type="text"
                                            :placeholder="tText('mix.table_sponsor_ph')"
                                        >
                                    </div>

                                    <label class="shop-merchant-agreement">
                                        <input v-model="postForm.checked" type="checkbox">
                                        <span>
                                            {{ tText('mix.table_agree_msg') }}
                                            <button type="button" @click.stop="openAgreement">
                                                {{ tText('mix.table_merchant_settled_agreement') }}
                                            </button>
                                        </span>
                                    </label>
                                </div>

                                <div class="shop-merchant-step-actions">
                                    <button
                                        type="button"
                                        class="shop-merchant-step-back"
                                        :disabled="isFirstApplicationStep"
                                        @click="previousApplicationStep"
                                    >
                                        <i class="fa-light fa-arrow-left"></i>
                                        Back
                                    </button>

                                    <button
                                        v-if="!isLastApplicationStep"
                                        type="button"
                                        class="shop-merchant-step-next"
                                        @click="nextApplicationStep"
                                    >
                                        Next
                                        <i class="fa-light fa-arrow-right"></i>
                                    </button>

                                    <button v-else class="shop-merchant-submit" type="submit">
                                        {{ tText('mix.table_submit_application') }}
                                        <i class="fa-light fa-arrow-right"></i>
                                    </button>
                                </div>
                            </div>
                        </section>
                    </form>
                </div>
            </div>
        </section>

        <div
            v-if="agreementOpen"
            class="shop-merchant-agreement-overlay"
            @click.self="closeAgreement"
        >
            <section class="shop-merchant-agreement-modal" @click.stop>
                <button class="shop-merchant-agreement-close" type="button" aria-label="Close" @click="closeAgreement">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <div class="shop-merchant-agreement-hero">
                    <img :src="agreementImage" :alt="tText('mix.table_merchant_settled_agreement')">
                </div>

                <div class="shop-merchant-agreement-copy">
                    <p class="shop-merchant-agreement-kicker">{{ merchantAgreementText.kicker }}</p>
                    <h2>{{ merchantAgreementText.title }}</h2>
                    <p>{{ merchantAgreementText.intro }}</p>
                </div>

                <article class="shop-merchant-agreement-content">
                    <div v-for="(paragraph, index) in agreementParagraphs" :key="index">
                        {{ paragraph }}
                    </div>
                </article>
            </section>
        </div>
    </main>
</template>

<script>
import { getMerchantRegister, submitMerchantRegister } from '@/api/shop.js'

export default {
    name: 'ShopMerchant',

    data() {
        return {
            postData: {
                data: '',
                language: '',
                ic_front: '',
                ic_back: '',
                logo: '',
            },
            postForm: {
                email: '',
                ic_front: '',
                ic_back: '',
                logo: '',
                checked: false,
                shop_name: '',
                country_id: '',
                address: '',
                type: 'phone',
                phone_prefix: '',
                phone_mobile: '',
                name: '',
                icpass: '',
                password: '',
                confirm_password: '',
                sponsor: '',
            },
            defaultCountry: {
                default: '86',
            },
            countryList: [],
            agreementOpen: false,
            agreementImage: 'https://shopdemoai.xyz/assets/banner_13-DPZmVJ0k.jpg',
            agreementContent: '',
            activeApplicationStep: 0,
            applicationSteps: [
                {
                    number: '01',
                    title: 'Store profile',
                    summary: 'Start with your shop identity, address and country.',
                    key: 'store',
                },
                {
                    number: '02',
                    title: 'Identity review',
                    summary: 'Add your real name and upload the required ID documents.',
                    key: 'identity',
                },
                {
                    number: '03',
                    title: 'Login & contact',
                    summary: 'Set your contact method, login details and submit the application.',
                    key: 'contact',
                },
            ],
            heroImage: 'https://shopdemoai.xyz/assets/banner_13-DPZmVJ0k.jpg',
            processImage: 'https://shopdemoai.xyz/assets/banner_12-Dy1LzMCt.jpg',
            benefitList: [
                { number: '01', titleKey: 'mix.table_page_9', descKey: 'mix.table_page_10', icon: 'fa-solid fa-chart-simple' },
                { number: '02', titleKey: 'mix.table_page_11', descKey: 'mix.table_page_12', icon: 'fa-solid fa-wand-magic-sparkles' },
                { number: '03', titleKey: 'mix.table_page_13', descKey: 'mix.table_page_14', icon: 'fa-solid fa-arrow-trend-up' },
            ],
            processList: [
                { number: '01', titleKey: 'mix.table_page_16', descKey: 'mix.table_page_17' },
                { number: '02', titleKey: 'mix.table_page_18', descKey: 'mix.table_page_19' },
                { number: '03', titleKey: 'mix.table_page_20', descKey: 'mix.table_page_21' },
            ],
            merchantText: {
                'mix.table_page_6': 'Menjadi Penjual di Shop Demo',
                'mix.table_page_7': 'Program rakan kongsi kami memberi anda sokongan dan perkhidmatan pemasaran penuh. Pasukan perkhidmatan pelanggan kami menyediakan panduan profesional untuk membantu anda mengoptimumkan paparan produk dan strategi jualan. Sertailah kami sekarang! Mari kita buat peluang perniagaan yang lebih besar dan berkembang bersama-sama.',
                'mix.table_page_8': 'Mengapa menyertai kami',
                'mix.table_page_9': 'Sokongan Pemasaran',
                'mix.table_page_10': 'Panduan Pakar untuk Meningkatkan Jualan Anda',
                'mix.table_page_11': 'Perkhidmatan pelanggan',
                'mix.table_page_12': '24/7 Sokongan Penjual Profesional.',
                'mix.table_page_13': 'Logistik & Pembayaran',
                'mix.table_page_14': 'Penghantaran pantas dan pembayaran selamat',
                'mix.table_page_15': 'Bagaimana ia berfungsi',
                'mix.table_page_16': 'Daftar:',
                'mix.table_page_17': 'Lengkapkan borang pendaftaran.',
                'mix.table_page_18': 'Sahkan perniagaan anda:',
                'mix.table_page_19': 'Memuat naik dokumen yang diperlukan.',
                'mix.table_page_20': 'Mula menjual:',
                'mix.table_page_21': 'Senaraikan produk dan mula menerima pesanan.',
                'mix.table_business_info': 'Maklumat perniagaan',
                'mix.table_business_info_msg_1': 'Sekiranya anda sudah menjadi penjual, sila',
                'mix.table_business_info_msg_2': 'Klik untuk log masuk',
                'mix.table_merchant_logo': 'Logo kedai',
                'mix.table_merchant_name': 'Nama Simpan',
                'mix.table_merchant_name_ph': 'Sila masukkan nama kedai, tidak termasuk watak khas',
                'mix.table_merchant_address': 'Alamat Store',
                'mix.table_merchant_address_ph': 'Sila masukkan alamat kedai, tidak termasuk watak khas',
                'mix.table_nation': 'Bangsa',
                'mix.table_nation_ph': 'Sila pilih negara',
                'mix.table_id_number': 'Nombor ID/nombor pasport',
                'mix.table_id_number_ph': 'Sila masukkan nombor ID/nombor pasport anda',
                'mix.table_real_name': 'Nama sebenar',
                'mix.table_real_name_ph': 'Sila masukkan nama sebenar anda, tidak termasuk watak khas',
                'mix.table_id_photo': 'Muat naik foto/pasport ID',
                'mix.table_photo_example': 'Contoh foto',
                'mix.table_verify_contact': 'Pilih kaedah pengesahan',
                'mix.table_phone_number': 'Nombor telefon',
                'mix.table_phone_number_ph': 'Sila masukkan nombor telefon bimbit anda',
                'mix.table_email': 'E-mel',
                'mix.table_email_ph': 'Sila masukkan e-mel anda',
                'mix.table_login_password': 'Kata laluan masuk',
                'mix.table_login_password_ph': 'Sila masukkan kata laluan masuk anda',
                'mix.table_login_password_confirm': 'Sahkan kata laluan masuk anda',
                'mix.table_login_password_confirm_ph': 'Sila masukkan kata laluan masuk sahkan',
                'mix.table_sponsor': 'Kod jemputan',
                'mix.table_sponsor_ph': 'Sila masukkan kod jemputan',
                'mix.table_agree_msg': 'Saya telah membaca dan bersetuju',
                'mix.table_merchant_settled_agreement': 'Perjanjian Kemasukan Pedagang',
                'mix.table_submit_application': 'Hantar permohonan',
                'mix.table_pls_agree_agreement': 'Sila bersetuju dengan perjanjian terlebih dahulu',
            },
        }
    },

    computed: {
        activeStep() {
            return this.applicationSteps[this.activeApplicationStep]
        },

        languageKey() {
            const locale = this.$i18n && this.$i18n.locale ? this.$i18n.locale : 'ms'

            if (locale === 'cn' || locale === 'zh') return 'cn'
            if (locale === 'en') return 'en'

            return 'bm'
        },

        merchantAgreementText() {
            const dictionary = {
                en: {
                    kicker: 'Merchant Agreement',
                    title: 'Merchant Entry Agreement',
                    intro: 'Our partner program provides marketing, customer service, logistics and payment support to help sellers run their store smoothly.',
                    paragraphs: [
                        'Before submitting the merchant application, please make sure the store information, identity information and contact details are true, complete and valid.',
                        'After submission, the platform may review your store profile, identity documents and login contact information. Applications with unclear or incomplete documents may be rejected or returned for correction.',
                        'Approved merchants must follow platform rules when listing products, handling orders, arranging delivery and communicating with customers.',
                        'The platform may provide marketing support, customer service support, logistics support and payment support according to store operation status and platform policy.',
                        'By ticking the agreement and submitting the application, you confirm that you have read, understood and accepted this merchant entry agreement.',
                    ],
                },
                cn: {
                    kicker: '商家协议',
                    title: '商家入驻协议',
                    intro: '我们的合作伙伴计划提供营销、客服、物流和支付支持，帮助商家更顺利地经营店铺。',
                    paragraphs: [
                        '提交商家入驻申请前，请确保店铺资料、身份资料和联系方式真实、完整、有效。',
                        '提交后，平台可能会审核您的店铺资料、身份证明文件和登录联系方式。资料不清晰或不完整的申请可能会被拒绝或退回修改。',
                        '入驻成功后，商家在发布商品、处理订单、安排物流和联系客户时，必须遵守平台规则。',
                        '平台会根据店铺经营情况和平台政策，为商家提供营销支持、客服支持、物流支持和支付支持。',
                        '勾选协议并提交申请，即表示您已阅读、理解并接受本商家入驻协议。',
                    ],
                },
                bm: {
                    kicker: 'Perjanjian Pedagang',
                    title: 'Perjanjian Kemasukan Pedagang',
                    intro: 'Program rakan kongsi kami menyediakan sokongan pemasaran, khidmat pelanggan, logistik dan pembayaran untuk membantu pedagang mengurus kedai dengan lancar.',
                    paragraphs: [
                        'Sebelum menghantar permohonan pedagang, pastikan maklumat kedai, maklumat identiti dan butiran hubungan adalah benar, lengkap dan sah.',
                        'Selepas dihantar, platform boleh menyemak profil kedai, dokumen identiti dan maklumat hubungan log masuk anda. Permohonan dengan dokumen yang tidak jelas atau tidak lengkap boleh ditolak atau dikembalikan untuk pembetulan.',
                        'Pedagang yang diluluskan mesti mematuhi peraturan platform semasa menyenaraikan produk, mengurus pesanan, mengatur penghantaran dan berkomunikasi dengan pelanggan.',
                        'Platform boleh menyediakan sokongan pemasaran, sokongan khidmat pelanggan, sokongan logistik dan sokongan pembayaran mengikut status operasi kedai dan dasar platform.',
                        'Dengan menanda persetujuan dan menghantar permohonan, anda mengesahkan bahawa anda telah membaca, memahami dan menerima perjanjian kemasukan pedagang ini.',
                    ],
                },
            }

            return dictionary[this.languageKey] || dictionary.bm
        },

        merchantMobileTitle() {
            const dictionary = {
                en: 'Seller Registration',
                cn: '商家入驻',
                bm: 'Pedagang menetap di',
            }

            return dictionary[this.languageKey] || dictionary.bm
        },

        agreementParagraphs() {
            if (this.merchantAgreementText.paragraphs && this.merchantAgreementText.paragraphs.length) {
                return this.merchantAgreementText.paragraphs
            }

            const source = this.agreementContent || this.defaultAgreementContent()

            return source
                .split(/\n+/)
                .map((item) => item.trim())
                .filter(Boolean)
        },

        isFirstApplicationStep() {
            return this.activeApplicationStep === 0
        },

        isLastApplicationStep() {
            return this.activeApplicationStep === this.applicationSteps.length - 1
        },
    },

    created() {
        this.postData.language = this.$i18n.locale || 'ms'
        this.initial()
    },

    methods: {
        initial() {
            if (this.$route.query.merchant != null) {
                this.postForm.sponsor = this.$route.query.merchant
            }

            var result = getMerchantRegister(this.postForm, this.postData.language)

            result.then((value) => {
                var data = value.data

                if (value.valid && data.countryList) {
                    this.countryList = data.countryList
                }

                if (value.valid) {
                    this.setAgreementFromApi(data)
                }
            })
        },

        setAgreementFromApi(data) {
            const candidates = [
                data && data.agreement,
                data && data.agreement_content,
                data && data.merchant_agreement,
                data && data.merchantAgreement,
                data && data.settledAgreement,
                data && data.protocol,
                data && data.rule,
            ]

            const apiAgreement = candidates.find((item) => typeof item === 'string' && item.trim())

            if (apiAgreement) {
                this.agreementContent = apiAgreement
            }
        },

        defaultAgreementContent() {
            return [
                '升级销量扶持 轻松月入过万',
                '1.卖家等级介绍 平台为鼓励广大创业者，为创业者提供更大的商业机会，让您与我们一同成长，助您在销售中获得更大的成功。',
                '2.会员升级说明 会员升级通过直属推分店数决定会员级别，分店数越高或运行资金满足条件，系统将自动升级。',
                '3.成长规则 会员等级从升级那一刻开始计算，等级身份将终生有效。',
                '4.平台流量扶持 系统将优先为您提供一定商品流量曝光，创造更多的销售机会。',
            ].join('\n')
        },

        tText(key) {
            const translated = this.$t(key)

            if (translated && translated !== key) {
                return translated
            }

            return this.merchantText[key] || key
        },

        openUploadFile(name) {
            const input = document.getElementById(name)

            if (input) {
                input.click()
            }
        },

        uploadFileChange(name) {
            const input = document.getElementById(name)

            if (!input || !input.files || !input.files[0]) return

            this.postData[name] = input.files[0]
            this.postForm[name] = URL.createObjectURL(input.files[0])
        },

        goToApplicationStep(index) {
            this.activeApplicationStep = index
        },

        nextApplicationStep() {
            if (!this.isLastApplicationStep) {
                this.activeApplicationStep += 1
            }
        },

        previousApplicationStep() {
            if (!this.isFirstApplicationStep) {
                this.activeApplicationStep -= 1
            }
        },

        submitMerchant() {
            if (!this.postForm.checked) {
                this.$message({
                    message: this.tText('mix.table_pls_agree_agreement'),
                    type: 'warning',
                    duration: 1500,
                })
                return
            }

            this.postForm.phone_prefix = this.defaultCountry.default

            var formData = new FormData()
            formData.append('data', JSON.stringify(this.postForm))
            formData.append('language', this.postData.language)
            formData.append('ic_front', this.postData.ic_front)
            formData.append('ic_back', this.postData.ic_back)
            formData.append('logo', this.postData.logo)

            var result = submitMerchantRegister(formData)

            result.then((value) => {
                var data = value.data

                if (value.valid) {
                    this.$message({
                        message: data.returnMsg,
                        type: 'success',
                        duration: 1500,
                    })
                    this.goToMerchant('https://wap.xpohatn.com/')
                } else if (data.returnMsg) {
                    this.$m.popupErrorMessage(data.returnMsg, this)
                }
            })
        },

        openAgreement() {
            this.agreementOpen = true
        },

        closeAgreement() {
            this.agreementOpen = false
        },

        goToMerchant(url) {
            window.location.href = url
        },

        scrollToApplication() {
            const target = document.getElementById('merchant-application')

            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
        },
    },
}
</script>
