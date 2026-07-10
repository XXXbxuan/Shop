import { postMethod } from '@/system/store/global.js'

export function createPostData(data = {}, language = 'ms', extra = {}) {
    return {
        data: JSON.stringify(data),
        language,
        ...extra,
    }
}

export function postShopApi(path, data = {}, language = 'ms', extra = {}) {
    return postMethod(path, createPostData(data, language, extra))
}

export function postShopFormApi(path, formData) {
    return postMethod(path, formData)
}

export function getDashboard(language = 'ms') {
    return postShopApi('common/dashboard', {}, language)
}

export function getShopCenter(language = 'ms') {
    return postShopApi('shopping/center', {}, language)
}

export function getCommodityTable(params = {}, language = 'ms') {
    return postShopApi('shopping/center/ajaxTable', params, language)
}

export function getDiscountProducts(params = {}, language = 'ms') {
    return postShopApi('shopping/center/ajaxTable', params, language)
}

export function getCommodityMore(params = {}, language = 'ms') {
    return postShopApi('shopping/center/loadMore', params, language)
}

export function getProductDetail(code, language = 'ms') {
    return postShopApi('shopping/center/info', { code }, language)
}

export function getMerchantRegister(form = {}, language = 'ms') {
    return postShopApi('merchant/register', form, language)
}

export function submitMerchantRegister(formData) {
    return postShopFormApi('merchant/register/DBadd', formData)
}

export function getCommonProgress(language = 'ms') {
    return postShopApi('common/progress', {
        type: 'email',
        email: '',
        phone_prefix: '',
        phone_mobile: '',
        password: '',
    }, language)
}

const fallbackPhonePrefixOptions = [
    { value: '60', label: 'MY +60' },
    { value: '65', label: 'SG +65' },
    { value: '86', label: 'CN +86' },
    { value: '62', label: 'ID +62' },
    { value: '66', label: 'TH +66' },
    { value: '1', label: 'US +1' },
]

export function getFallbackPhonePrefixOptions() {
    return fallbackPhonePrefixOptions.map((item) => ({ ...item }))
}

function normalizePhonePrefix(value) {
    const text = String(value || '').trim()
    const match = text.match(/\+?\d{1,4}/)

    if (!match) return ''

    return match[0].replace(/^\+/, '')
}

function findPhonePrefixLists(source = {}, depth = 0) {
    if (!source || depth > 5) return []
    if (Array.isArray(source)) return [source]
    if (typeof source !== 'object') return []

    const directKeys = [
        'countryList',
        'country_list',
        'phonePrefixList',
        'phone_prefix_list',
        'mobileCodeList',
        'mobile_code_list',
        'countryCodeList',
        'country_code_list',
        'countries',
    ]
    const lists = []

    directKeys.forEach((key) => {
        if (Array.isArray(source[key])) {
            lists.push(source[key])
        }
    })

    Object.values(source).forEach((value) => {
        lists.push(...findPhonePrefixLists(value, depth + 1))
    })

    return lists
}

function getPhonePrefixLabel(item = {}, prefix = '') {
    const name = item.short_name
        || item.shortName
        || item.country_code
        || item.countryCode
        || item.iso
        || item.iso2
        || item.code
        || item.name
        || item.country_name
        || item.label
        || ''

    if (!name) return `+${prefix}`

    return `${String(name).trim()} +${prefix}`
}

export function extractPhonePrefixOptions(source = {}) {
    const data = source.data || source
    const lists = findPhonePrefixLists(data)
    const used = new Set()
    const options = []

    lists.forEach((list) => {
        list.forEach((item) => {
            if (!item || typeof item !== 'object') return

            const prefix = normalizePhonePrefix(
                item.phone_prefix
                || item.phonePrefix
                || item.calling_code
                || item.callingCode
                || item.dial_code
                || item.dialCode
                || item.mobile_code
                || item.mobileCode
                || item.prefix
            )

            if (!prefix || used.has(prefix)) return

            used.add(prefix)
            options.push({
                value: prefix,
                label: getPhonePrefixLabel(item, prefix),
            })
        })
    })

    return options.length ? options : getFallbackPhonePrefixOptions()
}

export function getCommonPage(code, language = 'ms') {
    return postShopApi('common/page', { code }, language)
}

export function loginShop(form = {}, language = 'ms') {
    return postShopApi('common/progress/DBlogin', form, language)
}

export function registerShop(form = {}, language = 'ms') {
    return postShopApi('common/register/DBadd', form, language)
}

export function getAccountProfile(form = { action: '' }, language = 'ms') {
    return postShopApi('app/account/profile', form, language)
}

export function getWalletRecords(form = {}, language = 'ms') {
    return postShopApi('app/deposit/request/ajaxTable', form, language)
}

export function getDepositRequest(form = { qrcode: '1' }, language = 'ms') {
    return postShopApi('app/deposit/request', form, language, { image: '' })
}

export function getWithdrawRequest(form = { action: '' }, language = 'ms') {
    return postShopApi('app/transaction/withdraw', form, language, { deposit_img: '' })
}

export function getOrderRecords(form = { action: '', code: '' }, language = 'ms') {
    return postShopApi('app/shopping/history/ajaxTable', form, language)
}

export function getFavoriteRecords(form = {}, language = 'ms') {
    return postShopApi('app/shopping/favorite/ajaxTable', form, language)
}

export function getFollowMerchantRecords(form = {}, language = 'ms') {
    return postShopApi('app/shopping/follow/ajaxTable', form, language)
}

export function submitProductFavorite(form = {}, language = 'ms') {
    return postShopApi('app/shopping/favorite/DBsubmit', {
        id: '',
        keyword: '',
        ...form,
    }, language)
}

export function submitMerchantFollow(form = {}, language = 'ms') {
    return postShopApi('app/shopping/follow/DBsubmit', form, language)
}

export function addCartItem(form = {}, language = 'ms') {
    return postShopApi('app/shopping/cart/DBadd', {
        quantity: 1,
        product_option1_code: '',
        product_option1_name: '',
        product_option2_code: '',
        product_option2_name: '',
        ...form,
    }, language)
}

export function getCartInfo(form = { min: '1' }, language = 'ms') {
    return postShopApi('app/shopping/cart', form, language)
}

export function editCartItem(form = {}, language = 'ms') {
    return postShopApi('app/shopping/cart/DBedit', form, language)
}

export function deleteCartItem(form = {}, language = 'ms') {
    return postShopApi('app/shopping/cart/DBdelete', form, language)
}

function findArray(source, depth = 0) {
    if (!source || depth > 5) return []
    if (Array.isArray(source)) return source
    if (typeof source !== 'object') return []

    for (const value of Object.values(source)) {
        const list = findArray(value, depth + 1)
        if (list.length) return list
    }

    return []
}

function extractCartList(data = {}) {
    const nestedData = data.data || {}
    const candidates = [
        data.dataList,
        data.list,
        data.records,
        data.rows,
        data.cartList,
        data.product,
        data.products,
        data.data,
        nestedData.dataList,
        nestedData.list,
        nestedData.records,
        nestedData.rows,
    ]

    for (const candidate of candidates) {
        if (Array.isArray(candidate)) return candidate
    }

    return findArray(data)
}

function cartItemMatchesForm(item = {}, form = {}) {
    const product = item.product || {}
    const itemCodes = [
        item.code,
        item.product_code,
        item.cart_code,
        product.code,
        product.product_code,
    ].filter(Boolean).map(String)

    const sameProduct = itemCodes.includes(String(form.code || ''))
    const sameOption1 = String(item.product_option1_code || item.option1_code || item.product_option1_name || item.option1_name || '') === String(form.product_option1_code || form.product_option1_name || '')
    const sameOption2 = String(item.product_option2_code || item.option2_code || item.product_option2_name || item.option2_name || '') === String(form.product_option2_code || form.product_option2_name || '')

    return sameProduct && sameOption1 && sameOption2
}

export async function addOrIncreaseCartItem(form = {}, language = 'ms') {
    const quantity = Math.max(1, Number(form.quantity || 1))

    try {
        const cartValue = await getCartInfo({ min: '1' }, language)
        const cartItems = extractCartList((cartValue && cartValue.data) || {})
        const existing = cartItems.find((item) => cartItemMatchesForm(item, form))

        if (existing) {
            const id = existing.id || existing.cart_id || existing.record_id || ''
            const currentQuantity = Math.max(1, Number(existing.quantity || existing.qty || 1))

            if (id) {
                return editCartItem({
                    id,
                    quantity: currentQuantity + quantity,
                }, language)
            }
        }
    } catch (error) {}

    return addCartItem(form, language)
}
export function getCartOrder(form = {}, language = 'ms') {
    return postShopApi('app/shopping/cart/order', {
        phone_number: '',
        payment_method: '',
        code: '',
        quantity: '',
        address_code: '',
        product: '',
        ids: [],
        ...form,
    }, language)
}

export function submitCartOrder(form = {}, language = 'ms') {
    return postShopApi('app/shopping/cart/DBorder', {
        phone_number: '',
        payment_method: '',
        code: '',
        quantity: '',
        address_code: '',
        product: [],
        ids: [],
        ...form,
    }, language)
}

export function getSecurityInfo(form = { action: '' }, language = 'ms') {
    return postShopApi('app/account/security/security', form, language, { deposit_img: '' })
}

export function updateLoginPassword(form = {}, language = 'ms') {
    return postShopApi('app/account/security/DBpassword', form, language, { deposit_img: '' })
}

export function updateSecurityPassword(form = {}, language = 'ms') {
    return postShopApi('app/account/security/DBsecurity', form, language, { deposit_img: '' })
}

export function getAddressInfo(form = {}, language = 'ms') {
    return postShopApi('app/account/address', form, language, { deposit_img: '' })
}

export function addAddress(form = {}, language = 'ms') {
    return postShopApi('app/account/address/DBadd', form, language, { deposit_img: '' })
}
export function updateAddress(form = {}, language = 'ms') {
    return postShopApi('app/account/address/DBedit', form, language, { deposit_img: '' })
}

export function setDefaultAddress(form = {}, language = 'ms') {
    return postShopApi('app/account/address/DBdefault', form, language, { deposit_img: '' })
}

export function deleteAddress(form = {}, language = 'ms') {
    return postShopApi('app/account/address/DBdelete', form, language, { deposit_img: '' })
}



export function getCreditPage(language = 'ms') {
    return postShopApi('credit/index', {}, language)
}

export function getAccountSign(form = { code: '' }, language = 'ms') {
    return postShopApi('app/account/sign', {
        code: '',
        ...form,
    }, language)
}
export function getSignInfo(form = { code: '' }, language = 'ms') {
    return postShopApi('app/account/sign', form, language)
}

export function submitSignIn(form = { keyword: '' }, language = 'ms') {
    return postShopApi('app/account/sign/DBadd', form, language)
}


function getLoanMethod(language = 'ms') {
    if (language === 'en') {
        return 'Account Balance'
    }

    return 'Baki akaun'
}

export function getLoanRequest(form = {}, language = 'ms') {
    return postShopApi('app/loan/request', {
        loan_method: getLoanMethod(language),
        icpass: '',
        name: '',
        phone_prefix: '',
        phone_mobile: '',
        country_id: '',
        address: '',
        amount: '',
        days: '',
        ic_front: '',
        ic_back: '',
        personal: '',
        checked: false,
        ...form,
    }, language, {
        ic_front: '',
        ic_back: '',
        personal: '',
    })
}

export function getLoanRecords(form = {}, language = 'ms') {
    return postShopApi('app/loan/request/ajaxTable', {
        loan_method: getLoanMethod(language),
        icpass: '',
        name: '',
        phone_prefix: '',
        phone_mobile: '',
        country_id: '',
        address: '',
        amount: '',
        days: '',
        ic_front: '',
        ic_back: '',
        personal: '',
        checked: false,
        ...form,
    }, language, {
        ic_front: '',
        ic_back: '',
        personal: '',
    })
}

export function submitLoanRequest(form = {}, files = {}, language = 'ms') {
    const formData = new FormData()

    formData.append('data', JSON.stringify({
        loan_method: getLoanMethod(language),
        icpass: '',
        name: '',
        phone_prefix: '',
        phone_mobile: '',
        country_id: '',
        address: '',
        amount: '',
        days: '',
        ic_front: '',
        ic_back: '',
        personal: '',
        checked: false,
        ...form,
    }))

    formData.append('language', language)
    formData.append('ic_front', files.ic_front || '')
    formData.append('ic_back', files.ic_back || '')
    formData.append('personal', files.personal || '')

    return postShopFormApi('app/loan/request/DBadd', formData)
}
