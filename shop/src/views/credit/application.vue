<template>
    <main class="shop-credit-form-page">
        <button type="button" class="shop-mobile-page-back" @click="$router.back()">
            <i class="fa-solid fa-chevron-left"></i>
        </button>

        <section class="shop-credit-form-hero">
            <p>{{ creditText.kicker }}</p>
            <h1>{{ creditText.title }}</h1>
            <span>{{ creditText.subtitle }}</span>
        </section>

        <section class="shop-credit-form-shell">
            <form class="shop-credit-application-card" @submit.prevent="submitApplication">
                <div class="shop-credit-form-grid">
                    <label class="shop-credit-field">
                        <span>{{ creditText.applicant }}</span>
                        <input
                            v-model="form.name"
                            type="text"
                            :placeholder="creditText.applicantPlaceholder"
                        >
                    </label>

                    <label class="shop-credit-field">
                        <span>{{ creditText.loanTerm }}</span>
                        <select v-model="form.days">
                            <option value="">{{ creditText.loanTermPlaceholder }}</option>
                            <option
                                v-for="day in dayOptions"
                                :key="day"
                                :value="day"
                            >
                                {{ day }} {{ creditText.dayUnit }}
                            </option>
                        </select>
                    </label>

                    <label class="shop-credit-field">
                        <span>{{ creditText.amount }}</span>
                        <input
                            v-model="form.amount"
                            type="number"
                            :placeholder="amountPlaceholder"
                        >
                    </label>

                    <label class="shop-credit-field">
                        <span>{{ creditText.interestRate }}</span>
                        <input
                            :value="loanInfo.dailyRate + '%'"
                            type="text"
                            readonly
                        >
                    </label>

                    <label class="shop-credit-field">
                        <span>{{ creditText.loanMethod }}</span>
                        <input
                            v-model="form.loan_method"
                            type="text"
                            readonly
                        >
                    </label>

                    <label class="shop-credit-field">
                        <span>{{ creditText.idNumber }}</span>
                        <input
                            v-model="form.icpass"
                            type="text"
                            :placeholder="creditText.idNumberPlaceholder"
                        >
                    </label>

                    <label class="shop-credit-field">
                        <span>{{ creditText.phone }}</span>
                        <div class="shop-credit-phone-row">
                            <select v-model="form.phone_prefix">
                                <option value="60">+60</option>
                                <option value="65">+65</option>
                                <option value="86">+86</option>
                                <option value="852">+852</option>
                            </select>

                            <input
                                v-model="form.phone_mobile"
                                type="text"
                                :placeholder="creditText.phonePlaceholder"
                            >
                        </div>
                    </label>

                    <label class="shop-credit-field">
                        <span>{{ creditText.address }}</span>
                        <input
                            v-model="form.address"
                            type="text"
                            :placeholder="creditText.addressPlaceholder"
                        >
                    </label>
                </div>

                <div class="shop-credit-upload-section">
                    <div>
                        <p>{{ creditText.uploadTitle }}</p>
                        <span>{{ creditText.uploadSubtitle }}</span>
                    </div>

                    <div class="shop-credit-upload-grid">
                        <label
                            v-for="upload in uploadList"
                            :key="upload.key"
                            class="shop-credit-upload-box"
                        >
                            <input
                                type="file"
                                accept="image/*"
                                @change="handleFileChange(upload.key, $event)"
                            >

                            <i class="fa-solid fa-camera"></i>
                            <strong>{{ creditText[upload.labelKey] }}</strong>
                            <small v-if="fileNames[upload.key]">{{ fileNames[upload.key] }}</small>
                        </label>
                    </div>
                </div>

                <label class="shop-credit-agreement">
                    <input type="checkbox" v-model="form.checked">
                    <span>{{ creditText.agree }}</span>
                    <button
                        type="button"
                        class="shop-credit-agreement-link"
                        @click.stop="agreementOpen = true"
                    >
                        {{ creditText.agreementTitle }}
                    </button>
                </label>

                <div v-if="returnMessages.length" class="shop-credit-return-msg">
                    <p
                        v-for="message in returnMessages"
                        :key="message"
                    >
                        {{ message }}
                    </p>
                </div>

                <div class="shop-credit-form-actions">
                    <button
                        type="submit"
                        :disabled="submitting"
                    >
                        {{ submitting ? creditText.submitting : creditText.submit }}
                    </button>

                    <button
                        type="button"
                        class="secondary"
                        @click="goHistory"
                    >
                        {{ creditText.myLoan }}
                    </button>
                </div>
            </form>
        </section>

        <div
            v-if="agreementOpen"
            class="shop-credit-agreement-modal"
            @click.self="agreementOpen = false"
        >
            <section class="shop-credit-agreement-dialog" role="dialog" aria-modal="true" aria-labelledby="creditAgreementTitle">
                <button
                    type="button"
                    class="shop-credit-agreement-close"
                    aria-label="Tutup perjanjian"
                    @click="agreementOpen = false"
                >
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>

                <p>{{ creditText.kicker }}</p>
                <h2 id="creditAgreementTitle">{{ creditText.agreementTitle }}</h2>

                <div class="shop-credit-agreement-content">
                    <p v-for="paragraph in creditAgreementParagraphs" :key="paragraph">
                        {{ paragraph }}
                    </p>
                </div>
            </section>
        </div>
    </main>
</template>

<script>
import {
    getLoanRequest,
    submitLoanRequest,
} from '@/api/shop.js'

export default {
    name: 'ShopCreditApplication',

    data() {
        return {
            loading: false,
            submitting: false,
            agreementOpen: false,
            dayOptions: [],
            returnMessages: [],
            loanInfo: {
                minimumLoan: '',
                maximumLoan: '',
                dailyRate: '',
                violationRate: '',
            },
            form: {
                loan_method: '',
                icpass: '',
                name: '',
                phone_prefix: '60',
                phone_mobile: '',
                country_id: '',
                address: '',
                amount: '',
                days: '',
                ic_front: '',
                ic_back: '',
                personal: '',
                checked: false,
            },
            files: {
                ic_front: '',
                ic_back: '',
                personal: '',
            },
            fileNames: {
                ic_front: '',
                ic_back: '',
                personal: '',
            },
            uploadList: [
                {
                    key: 'ic_front',
                    labelKey: 'frontId',
                },
                {
                    key: 'ic_back',
                    labelKey: 'backId',
                },
                {
                    key: 'personal',
                    labelKey: 'personalPhoto',
                },
            ],
        }
    },

    computed: {
        languageKey() {
            const locale = this.currentLanguage

            if (locale === 'cn' || locale === 'zh') return 'cn'
            if (locale === 'en') return 'en'

            return 'bm'
        },

        creditText() {
            const dictionary = {
                en: {
                    kicker: 'Credit Services',
                    title: 'Business Loan Application',
                    subtitle: 'Complete the application information and upload the required documents.',
                    applicant: 'Applicant',
                    applicantPlaceholder: 'Enter your real name',
                    loanTerm: 'Loan Term',
                    loanTermPlaceholder: 'Select loan term',
                    dayUnit: 'Days',
                    amount: 'Application Amount',
                    interestRate: 'Loan Interest Rate',
                    loanMethod: 'Loan Method',
                    idNumber: 'ID/Passport Number',
                    idNumberPlaceholder: 'Enter your ID/passport number',
                    phone: 'Phone Number',
                    phonePlaceholder: 'Enter your mobile phone number',
                    address: 'Address',
                    addressPlaceholder: 'Enter your address',
                    uploadTitle: 'Upload ID/passport photos',
                    uploadSubtitle: 'Upload front ID, back ID, and personal photo.',
                    frontId: 'Front ID',
                    backId: 'Back ID',
                    personalPhoto: 'Personal Photo',
                    agree: 'I have read and agree',
                    agreementTitle: 'Commercial Loan Agreement',
                    submitting: 'Submitting...',
                    submit: 'Submit Application',
                    myLoan: 'My Loan',
                    accountBalance: 'Account Balance',
                    loadFailed: 'Failed to load loan form',
                    agreeFirst: 'Please agree to the agreement first',
                    submitFailed: 'Failed to submit application',
                    submitFailedDetail: 'Application submission failed. Please check your information.',
                    submitRetry: 'Application submission failed. Please try again.',
                    submitSuccess: 'Application submitted successfully',
                },
                cn: {
                    kicker: '信贷服务',
                    title: '填写创业贷款申请',
                    subtitle: '请完成申请资料并上传所需文件。',
                    applicant: '申请人',
                    applicantPlaceholder: '请输入真实姓名',
                    loanTerm: '贷款期限',
                    loanTermPlaceholder: '请选择贷款期限',
                    dayUnit: '天',
                    amount: '申请金额',
                    interestRate: '贷款利率',
                    loanMethod: '贷款方式',
                    idNumber: '身份证/护照号码',
                    idNumberPlaceholder: '请输入身份证/护照号码',
                    phone: '电话号码',
                    phonePlaceholder: '请输入手机号码',
                    address: '地址',
                    addressPlaceholder: '请输入地址',
                    uploadTitle: '上传身份证/护照照片',
                    uploadSubtitle: '请上传正面、背面及个人照片。',
                    frontId: '身份证正面',
                    backId: '身份证背面',
                    personalPhoto: '个人照片',
                    agree: '我已阅读并同意',
                    agreementTitle: '商业贷款协议',
                    submitting: '提交中...',
                    submit: '提交申请',
                    myLoan: '我的贷款',
                    accountBalance: '账户余额',
                    loadFailed: '贷款表单加载失败',
                    agreeFirst: '请先同意协议',
                    submitFailed: '申请提交失败',
                    submitFailedDetail: '申请提交失败，请检查您的资料。',
                    submitRetry: '申请提交失败，请重试。',
                    submitSuccess: '申请提交成功',
                },
                bm: {
                    kicker: 'Perkhidmatan Kredit',
                    title: 'Isi permohonan pinjaman keusahawanan',
                    subtitle: 'Lengkapkan maklumat permohonan dan muat naik dokumen yang diperlukan.',
                    applicant: 'Pemohon',
                    applicantPlaceholder: 'Sila masukkan nama sebenar anda',
                    loanTerm: 'Tempoh Pinjaman',
                    loanTermPlaceholder: 'Sila pilih tempoh pinjaman',
                    dayUnit: 'Hari',
                    amount: 'Jumlah permohonan',
                    interestRate: 'Kadar faedah pinjaman',
                    loanMethod: 'Kaedah pinjaman',
                    idNumber: 'Nombor ID/nombor pasport',
                    idNumberPlaceholder: 'Sila masukkan nombor ID/nombor pasport anda',
                    phone: 'Nombor telefon',
                    phonePlaceholder: 'Sila masukkan nombor telefon bimbit anda',
                    address: 'Alamat',
                    addressPlaceholder: 'Sila masukkan alamat anda',
                    uploadTitle: 'Muat naik foto/pasport ID',
                    uploadSubtitle: 'Muat naik gambar hadapan, belakang dan gambar peribadi.',
                    frontId: 'Hadapan ID',
                    backId: 'Belakang ID',
                    personalPhoto: 'Foto peribadi',
                    agree: 'Saya telah membaca dan bersetuju',
                    agreementTitle: 'Perjanjian Pinjaman Komersial',
                    submitting: 'Menghantar...',
                    submit: 'Hantar permohonan',
                    myLoan: 'Pinjaman saya',
                    accountBalance: 'Baki akaun',
                    loadFailed: 'Gagal memuatkan borang pinjaman',
                    agreeFirst: 'Sila setuju dengan perjanjian terlebih dahulu',
                    submitFailed: 'Permohonan gagal dihantar',
                    submitFailedDetail: 'Permohonan gagal dihantar. Sila semak maklumat anda.',
                    submitRetry: 'Permohonan gagal dihantar. Sila cuba lagi.',
                    submitSuccess: 'Permohonan berjaya dihantar',
                },
            }

            return dictionary[this.languageKey] || dictionary.bm
        },

        creditAgreementParagraphs() {
            const dictionary = {
                en: [
                    'This agreement explains the basic rules of the commercial loan application service. Please confirm that all information submitted is true, complete, and valid.',
                    'The platform may review your application information, contact details, identity documents, and loan amount before deciding whether to approve the application.',
                    'The final loan amount, repayment term, interest, and release method are subject to the review result and platform notice.',
                    'Applicants must use the loan for lawful purposes and repay according to the confirmed agreement. False information or incomplete documents may cause rejection.',
                    'By ticking the agreement and submitting the form, you confirm that you have read, understood, and accepted this commercial loan agreement.',
                ],
                cn: [
                    '本协议用于说明商业贷款申请服务的基本规则。提交申请前，请确认所有资料真实、完整、有效。',
                    '平台可能会根据您的申请资料、联系方式、身份证明文件和贷款金额进行审核，并决定是否批准申请。',
                    '最终贷款金额、还款期限、利息和放款方式以审核结果及平台通知为准。',
                    '申请人必须将贷款用于合法用途，并按确认后的协议还款。虚假资料或文件不完整可能导致申请被拒。',
                    '勾选协议并提交表单，即表示您已阅读、理解并接受本商业贷款协议。',
                ],
                bm: [
                    'Perjanjian ini menerangkan peraturan asas perkhidmatan permohonan pinjaman komersial. Sila pastikan semua maklumat yang dihantar adalah benar, lengkap dan sah.',
                    'Platform boleh menyemak maklumat permohonan, butiran hubungan, dokumen pengenalan dan jumlah pinjaman sebelum membuat keputusan kelulusan.',
                    'Jumlah pinjaman akhir, tempoh bayaran balik, faedah dan kaedah pelepasan dana tertakluk kepada keputusan semakan dan notis platform.',
                    'Pemohon mesti menggunakan pinjaman untuk tujuan yang sah dan membuat bayaran balik mengikut perjanjian yang disahkan. Maklumat palsu atau dokumen tidak lengkap boleh menyebabkan permohonan ditolak.',
                    'Dengan menanda persetujuan dan menghantar borang, anda mengesahkan bahawa anda telah membaca, memahami dan menerima perjanjian pinjaman komersial ini.',
                ],
            }

            return dictionary[this.languageKey] || dictionary.bm
        },

        currentLanguage() {
            if (this.$i18n && this.$i18n.locale) {
                return this.$i18n.locale
            }

            return 'ms'
        },

        loanMethodLabel() {
            return this.creditText.accountBalance
        },

        amountPlaceholder() {
            const min = this.loanInfo.minimumLoan || '5000'
            const max = this.loanInfo.maximumLoan || '50000'

            return `${min}-${max}`
        },
    },

    mounted() {
        this.loadLoanRequest()
    },

    watch: {
        currentLanguage() {
            this.form.loan_method = this.loanMethodLabel
        },
    },

    methods: {
        async loadLoanRequest() {
            this.loading = true
            this.form.loan_method = this.loanMethodLabel

            try {
                const value = await getLoanRequest({
                    loan_method: this.loanMethodLabel,
                }, this.currentLanguage)

                if (!value || value.valid === false || value.error) {
                    this.showMessage(this.creditText.loadFailed, 'warning')
                    return
                }

                this.applyLoanInfo(value.data)
            } catch (error) {
                this.showMessage(this.creditText.loadFailed, 'warning')
            } finally {
                this.loading = false
            }
        },

        applyLoanInfo(data = {}) {
            const detail = data.thisDetail || data.this_detail || data.detail || data

            this.loanInfo.minimumLoan = detail.minimum_loan || '5000'
            this.loanInfo.maximumLoan = detail.maximum_loan || '50000'
            this.loanInfo.dailyRate = detail.daily_rate || '0.5'
            this.loanInfo.violationRate = detail.violation_rate || '1'

            if (Array.isArray(detail.days_option) && detail.days_option.length) {
                this.dayOptions = detail.days_option
            } else {
                this.dayOptions = ['10', '20', '30', '60', '90', '120']
            }

            if (!this.form.days) {
                this.form.days = this.dayOptions[0] || ''
            }

            if (!this.form.amount) {
                this.form.amount = this.loanInfo.minimumLoan
            }
        },

        handleFileChange(key, event) {
            const inputFiles = event.target.files
            const file = inputFiles && inputFiles.length ? inputFiles[0] : ''

            this.files[key] = file
            this.fileNames[key] = file && file.name ? file.name : ''
        },

        async submitApplication() {
            this.returnMessages = []

            if (!this.form.checked) {
                this.showMessage(this.creditText.agreeFirst, 'warning')
                return
            }

            this.submitting = true

            try {
                const value = await submitLoanRequest({
                    ...this.form,
                    loan_method: this.loanMethodLabel,
                }, this.files, this.currentLanguage)

                if (!value || value.valid === false || value.error) {
                    this.returnMessages = this.extractReturnMessages(value)
                    if (!this.returnMessages.length) {
                        this.returnMessages = [this.creditText.submitFailedDetail]
                    }
                    this.showMessage(this.creditText.submitFailed, 'warning')
                    return
                }

                this.showMessage(this.creditText.submitSuccess)
                this.$router.push({
                    name: 'ShopCreditHistory',
                })
            } catch (error) {
                this.returnMessages = [this.creditText.submitRetry]
                this.showMessage(this.creditText.submitFailed, 'warning')
            } finally {
                this.submitting = false
            }
        },

        extractReturnMessages(value) {
            const data = value && value.data ? value.data : {}
            const messages = data.returnMsg || value.returnMsg || []

            if (Array.isArray(messages)) {
                return messages
            }

            if (typeof messages === 'string' && messages) {
                return [messages]
            }

            return []
        },

        goHistory() {
            this.$router.push({
                name: 'ShopCreditHistory',
            })
        },

        showMessage(message, type = 'success') {
            if (this.$message) {
                this.$message({
                    message,
                    type,
                    duration: 1400,
                })
            }
        },
    },
}
</script>
