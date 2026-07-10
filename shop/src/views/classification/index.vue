<template>
    <main class="shop-classification-page">
        <section
            class="shop-classification-cover"
            :style="{ backgroundImage: `url(${featuredCategory.image})` }"
        >
            <div class="shop-classification-cover-shade"></div>

            <div class="shop-classification-container shop-classification-cover-inner">
                <div class="shop-classification-cover-content">
                    <div class="shop-classification-breadcrumb">
                        <span>Rumah</span>
                        <i class="fa-light fa-angle-right"></i>
                        <span>Klasifikasi</span>
                    </div>

                    <p>{{ featuredCategory.englishTitle }}</p>

                    <h1>Klasifikasi produk pilihan untuk pembelian harian anda</h1>

                    <span>
                        Terokai kategori utama, sub-kategori popular dan pilihan produk
                        dengan susunan yang lebih kemas seperti halaman editorial.
                    </span>
                </div>
            </div>
        </section>

        <section class="shop-classification-top">
            <div class="shop-classification-container">
                <div class="shop-classification-top-grid">
                    <article
                        v-for="group in majorGroups"
                        :key="group.title"
                        class="shop-classification-top-card"
                    >
                        <p>MAIN CATEGORY</p>
                        <h3>{{ group.title }}</h3>
                        <span>{{ group.summary }}</span>
                    </article>
                </div>
            </div>
        </section>

        <section class="shop-classification-directory">
            <div class="shop-classification-container">
                <div
                    v-for="section in sectionList"
                    :key="section.title"
                    class="shop-classification-section-row"
                >
                    <div class="shop-classification-section-title">
                        <h2>{{ section.title }}</h2>

                        <button type="button" @click="goCommodity(section.code)">
                            See all
                            <i class="fa-light fa-arrow-right"></i>
                        </button>
                    </div>

                    <div class="shop-classification-section-content">
                        <article
                            v-for="item in section.items"
                            :key="item.title"
                            class="shop-classification-article-card"
                        >
                            <div class="shop-classification-article-copy">
                                <p>{{ item.englishTitle }}</p>
                                <h3>{{ item.title }}</h3>
                                <span>{{ item.summary }}</span>

                                <div class="shop-classification-tags">
                                    <button
                                        v-for="tag in visibleTags(item)"
                                        :key="tag.code || tag.name || tag"
                                        type="button"
                                        class="shop-classification-tag"
                                        @click="goCommodity(item.code, tag.code)"
                                    >
                                        {{ tag.name || tag }}
                                    </button>

                                    <button
                                        v-if="item.tags.length > 4 && expandedCategoryCode !== item.code"
                                        type="button"
                                        class="shop-classification-more"
                                        @click="toggleTags(item.code)"
                                    >
                                        +{{ item.tags.length - 4 }}
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    class="shop-classification-read"
                                    @click="goCommodity(item.code)"
                                >
                                    Read category
                                    <i class="fa-light fa-arrow-right"></i>
                                </button>
                            </div>

                            <div class="shop-classification-article-image">
                                <ImagePlaceholder
                                    :label="item.title"
                                    :src="item.image"
                                />
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    </main>
</template>

<script>
import ImagePlaceholder from '@/components/shop/ImagePlaceholder.vue'
import { getDashboard } from '@/api/shop.js'

export default {
    name: 'ShopClassification',

    components: {
        ImagePlaceholder,
    },

    data() {
        return {
            postData: {
                data: '',
                language: '',
            },
            expandedCategoryCode: '',
            categoryList: [
                {
                    title: '饮品饮料',
                    englishTitle: 'DAILY BEVERAGES',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/jkEDsoLNQUWeVndZK9rr6LVt2EFLGMORAHBjN2To.jpg',
                    summary: 'Minuman harian, jus, teh dan pilihan minuman ringan untuk keperluan rumah.',
                    tags: ['Juice', 'Tea', 'Mineral Water', 'Soft Drinks', 'Coffee', 'Milk Drink'],
                },
                {
                    title: '厨卫电器',
                    englishTitle: 'KITCHEN & HOME',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/bxrH0LfzHMmmXscfefHvw5HCg1epIWZuLu350Igb.jpg',
                    summary: 'Peralatan dapur dan rumah yang membantu kehidupan harian lebih mudah.',
                    tags: ['Large kitchen appliance', 'Household appliances'],
                },
                {
                    title: '男士服装',
                    englishTitle: "MEN'S FASHION",
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/m4jxFuOq2N1olcBupobm9c5yVhCOOoNlfxMIvabB.jpg',
                    summary: 'Pakaian lelaki, kasut dan aksesori asas untuk gaya harian.',
                    tags: ['Jacket', 'Suits', 'Shoes', 'Tie', 'Sportswear', 'Hat'],
                },
                {
                    title: '女士服装',
                    englishTitle: "WOMEN'S FASHION",
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/ikpgLk1e7pIUbVcQxaQxhOiU8Ep2bL6DBdsvT720.jpg',
                    summary: 'Pilihan pakaian wanita, skirt, jeans, coat dan aksesori fesyen.',
                    tags: ['Ladies Shoes', 'Skirt', 'Jeans', 'Coat', 'Suit', 'Gloves', 'Underwear'],
                },
                {
                    title: 'Hardware / Tools',
                    englishTitle: 'TOOLS & REPAIR',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/BiBaLBYUBDWwgfdPzXMnmqGaofjoLkvlZNjyLU4Z.jpg',
                    summary: 'Peralatan kerja, pembaikan rumah dan kelengkapan keselamatan.',
                    tags: ['Tools', 'Hand Tools', 'Power Tools', 'Safety Equipment', 'Measuring Tools'],
                },
                {
                    title: '手机配件',
                    englishTitle: 'MOBILE ACCESSORIES',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/fQRleG5OGf7vuCEaeRF3hlXjxlwjRIifPHtVGAIw.webp',
                    summary: 'Casing telefon, pelindung skrin, pengecas dan aksesori mudah alih.',
                    tags: ['Phone Cases', 'Screen Protector', 'Charger', 'Mobile Power'],
                },
                {
                    title: '电脑配件',
                    englishTitle: 'COMPUTER GEAR',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/G21GOOPTxbesbhODmw4mK0PDou7xl26Wu0UIh27d.jpg',
                    summary: 'Aksesori komputer, monitor, keyboard, mouse dan kelengkapan kerja.',
                    tags: ['Laptop', 'Tablet', 'Monitor', 'Keyboard', 'Mouse', 'Printer'],
                },
                {
                    title: '女士包包',
                    englishTitle: 'BAGS & LUGGAGE',
                    image: 'https://gallery.shopdemoai.xyz/images/category/2026-02-07/ySHAFn8sMQZ3O6Eu0fhTkVVu8ROH7Kklnrz0DXvZ.jpg',
                    summary: 'Beg harian, dompet, shoulder bag dan pilihan luggage wanita.',
                    tags: ['Backpack', 'Shoulder Bag', 'Wallet', 'Messenger Handbag', '行李箱'],
                },
            ],
        }
    },

    created() {
        this.initial()
    },

    computed: {
        featuredCategory() {
            return this.categoryList[0]
        },

        sectionList() {
            return [
                {
                    title: 'Fashion',
                    code: this.categoryList[2] && this.categoryList[2].code,
                    summary: 'Pakaian, kasut dan aksesori untuk lelaki dan wanita.',
                    items: [
                        this.categoryList[2],
                        this.categoryList[3],
                    ],
                },
                {
                    title: 'Electronics',
                    code: this.categoryList[1] && this.categoryList[1].code,
                    summary: 'Peralatan elektrik, aksesori telefon dan kelengkapan komputer.',
                    items: [
                        this.categoryList[1],
                        this.categoryList[5],
                        this.categoryList[6],
                    ],
                },
                {
                    title: 'Home & Lifestyle',
                    code: this.categoryList[4] && this.categoryList[4].code,
                    summary: 'Peralatan rumah, beg dan minuman harian.',
                    items: [
                        this.categoryList[4],
                        this.categoryList[7],
                        this.categoryList[0],
                    ],
                },
            ]
        },

        majorGroups() {
            return this.sectionList.map((item) => {
                return {
                    title: item.title,
                    summary: item.summary,
                }
            })
        },
    },

    methods: {
        initial() {
            var result = getDashboard(this.$i18n.locale || 'ms')

            result.then((value) => {
                var data = value.data || {}

                if (value.valid && data.categoryList && data.categoryList.length) {
                    this.categoryList = data.categoryList.map((item) => this.normalizeCategory(item))
                }
            })
        },

        normalizeCategory(item) {
            const tags = item.sub_category && item.sub_category.length
                ? item.sub_category.map((sub) => {
                    return {
                        code: sub.code || sub.id || '',
                        name: sub.name || sub.category_name || 'Kategori',
                    }
                })
                : []

            return {
                code: item.code || item.id || '',
                title: item.name || item.category_name || 'Kategori',
                englishTitle: item.englishTitle || item.name || 'MAIN CATEGORY',
                image: this.findImage(item),
                summary: item.description || item.desc || 'Kategori produk daripada data asal Shop Demo.',
                tags,
            }
        },

        visibleTags(item) {
            if (this.expandedCategoryCode === item.code) return item.tags

            return item.tags.slice(0, 4)
        },

        toggleTags(code) {
            this.expandedCategoryCode = this.expandedCategoryCode === code ? '' : code
        },

        goCommodity(code, subCode = '') {
            this.$router.push({
                name: 'ShopCommodity',
                query: {
                    ...(code ? { category: code } : {}),
                    ...(subCode ? { sub: subCode } : {}),
                },
            })
        },

        getFullImageUrl(url) {
            if (!url || typeof url !== 'string') return ''
            if (url.startsWith('http')) return url
            if (url.startsWith('/')) return `https://gallery.shopdemoai.xyz${url}`

            return `https://gallery.shopdemoai.xyz/${url}`
        },

        isImageString(value) {
            if (!value || typeof value !== 'string') return false

            return value.includes('gallery.shopdemoai.xyz')
                || value.includes('/images/')
                || /\.(jpg|jpeg|png|webp|gif|svg)(\?|$)/i.test(value)
        },

        findImage(source, depth = 0) {
            if (!source || depth > 5) return ''
            if (typeof source === 'string') return this.isImageString(source) ? this.getFullImageUrl(source) : ''
            if (Array.isArray(source)) {
                for (const item of source) {
                    const image = this.findImage(item, depth + 1)
                    if (image) return image
                }
                return ''
            }
            if (typeof source === 'object') {
                const imageKeys = ['img_url', 'image_url', 'cover_image', 'cover_img_url', 'image', 'src', 'url', 'path']
                for (const key of imageKeys) {
                    const image = this.findImage(source[key], depth + 1)
                    if (image) return image
                }
            }

            return ''
        },
    },
}
</script>
