<template>
    <main class="shop-page-view">
        <section class="shop-page-hero">
            <button type="button" class="shop-page-back" @click="$router.back()">
                <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                Back
            </button>
            <p>{{ pageCodeLabel }}</p>
            <h1>{{ pageTitle }}</h1>
        </section>

        <section class="shop-page-card">
            <div v-if="loading" class="shop-page-loading">Loading...</div>
            <div v-else-if="pageContent" class="shop-page-rich-layout">
                <article class="shop-page-content">
                    <div
                        v-for="(section, index) in pageSections"
                        :key="`${section.title}-${index}`"
                        class="shop-page-accordion-item"
                        :class="{ active: activeSectionIndex === index }"
                    >
                        <button type="button" @click="toggleSection(index)">
                            <span>{{ String(index + 1).padStart(2, '0') }}</span>
                            <strong>{{ section.title }}</strong>
                            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                        </button>
                        <div v-if="activeSectionIndex === index" class="shop-page-accordion-detail" v-html="section.content"></div>
                    </div>
                </article>

                <aside class="shop-page-photo-stack" aria-label="Image placeholders">
                    <div
                        v-for="(item, index) in photoSlots"
                        :key="item.title"
                        class="shop-page-photo-slot"
                        :style="{ backgroundImage: `linear-gradient(180deg, rgba(17, 17, 17, 0) 0%, rgba(17, 17, 17, .78) 100%), url(${item.image})` }"
                    >
                        <span>{{ index + 1 }}</span>
                        <strong>{{ item.title }}</strong>
                        <p>{{ item.text }}</p>
                    </div>
                </aside>
            </div>
            <div v-else class="shop-page-empty">No content available.</div>
        </section>
    </main>
</template>

<script>
import { getCommonPage } from '@/api/shop.js'
import deliveryImage from '@/assets/img/policy/delivery.jpg'
import pickupImage from '@/assets/img/policy/pickup.jpeg'
import privacyImage from '@/assets/img/policy/privacy.jpg'
import repairImage from '@/assets/img/policy/repair.jpg'
import returnImage from '@/assets/img/policy/return.jpg'
import sellerImage from '@/assets/img/policy/seller.jpg'
import serviceImage from '@/assets/img/policy/service.jpg'
import storeImage from '@/assets/img/policy/store.jpg'

const PAGE_LABELS = {
    security: 'Dasar Privasi',
    return: 'Dasar Pulangan',
    exchange: 'Penghantaran dan pickup',
    seller: 'Dasar Penjual',
}

const PAGE_GUIDES = {
    security: [
        { title: 'Data selamat', text: 'Maklumat pelanggan disusun supaya mudah dibaca dan jelas.' },
        { title: 'Hak pelanggan', text: 'Bahagian penting dipisahkan supaya polisi tidak terlalu padat.' },
        { title: 'Penggunaan data', text: 'Sesuai untuk letak gambar privasi atau ilustrasi akaun nanti.' },
    ],
    return: [
        { title: 'Semak barang', text: 'Terangkan syarat pulangan dengan blok ringkas.' },
        { title: 'Hantar permohonan', text: 'Boleh tambah gambar proses packing atau label return.' },
        { title: 'Tunggu keputusan', text: 'Ruang ini bantu user scan flow dengan cepat.' },
    ],
    exchange: [
        { title: 'Pilih penghantaran', text: 'Pisahkan info delivery dan collection supaya lebih senang faham.' },
        { title: 'Jejak pesanan', text: 'Boleh letak gambar kurier, pickup point atau map.' },
        { title: 'Ambil barang', text: 'Bahagian FAQ tetap kekal dari API di sebelah.' },
    ],
    seller: [
        { title: 'Daftar kedai', text: 'Policy penjual dibaca bersama langkah permulaan.' },
        { title: 'Urus produk', text: 'Sesuai letak gambar seller dashboard atau packing.' },
        { title: 'Ikut peraturan', text: 'Nombor bantu user nampak urutan polisi.' },
    ],
}

const PAGE_PHOTOS = {
    security: [
        { title: 'Privacy', text: 'Data pelanggan dan keselamatan akaun.', image: privacyImage },
        { title: 'Support', text: 'Sokongan pelanggan untuk pertanyaan data.', image: serviceImage },
    ],
    return: [
        { title: 'Return', text: 'Proses pemulangan barang dengan jelas.', image: returnImage },
        { title: 'Repair', text: 'Sokongan produk dan pemeriksaan barang.', image: repairImage },
    ],
    exchange: [
        { title: 'Delivery', text: 'Penghantaran terus ke alamat pelanggan.', image: deliveryImage },
        { title: 'Pickup', text: 'Pilihan ambil barang di lokasi terdekat.', image: pickupImage },
    ],
    seller: [
        { title: 'Seller', text: 'Panduan dan polisi untuk pedagang.', image: sellerImage },
        { title: 'Store', text: 'Operasi kedai dan pengurusan produk.', image: storeImage },
    ],
}

export default {
    name: 'ShopCommonPage',

    data() {
        return {
            loading: false,
            pageTitle: '',
            pageContent: '',
            pageSections: [],
            activeSectionIndex: 0,
        }
    },

    computed: {
        pageCode() {
            return this.$route.params.code || this.$route.query.code || ''
        },

        pageCodeLabel() {
            return PAGE_LABELS[this.pageCode] || 'Shop Demo'
        },

        photoSlots() {
            return PAGE_PHOTOS[this.pageCode] || PAGE_PHOTOS.return
        },
    },

    watch: {
        pageCode: {
            immediate: true,
            handler() {
                this.loadPage()
            },
        },
    },

    methods: {
        async loadPage() {
            if (!this.pageCode) return

            this.loading = true

            try {
                const value = await getCommonPage(this.pageCode, (this.$i18n && this.$i18n.locale) || 'ms')
                const data = value && value.data ? value.data : {}
                const page = data.data || data

                this.pageTitle = page.title || this.pageCodeLabel
                this.pageContent = page.content || ''
                this.pageSections = this.buildSections(this.pageContent)
                this.activeSectionIndex = 0
            } catch (error) {
                this.pageTitle = this.pageCodeLabel
                this.pageContent = ''
                this.pageSections = this.buildSections('')
                this.activeSectionIndex = 0
            } finally {
                this.loading = false
            }
        },

        toggleSection(index) {
            this.activeSectionIndex = this.activeSectionIndex === index ? -1 : index
        },

        buildSections(content) {
            if (typeof DOMParser === 'undefined' || !content) {
                return this.fallbackSections()
            }

            const parser = new DOMParser()
            const documentNode = parser.parseFromString(`<div>${content}</div>`, 'text/html')
            const wrapper = documentNode.body.firstElementChild
            const headings = Array.from(wrapper.querySelectorAll('h1, h2, h3, .title'))
            const sections = []
            const used = new Set()

            headings.forEach((heading) => {
                if (sections.length >= 7) return

                const title = heading.textContent.trim()
                const parent = heading.parentElement || heading

                if (!title || used.has(parent)) return

                used.add(parent)
                sections.push({
                    title,
                    content: parent.innerHTML,
                })
            })

            if (sections.length) {
                return sections
            }

            const blocks = Array.from(wrapper.children).filter((child) => child.textContent.trim())

            blocks.slice(0, 7).forEach((block, index) => {
                sections.push({
                    title: `${this.pageCodeLabel} ${index + 1}`,
                    content: block.outerHTML,
                })
            })

            return sections.length ? sections : this.fallbackSections()
        },

        fallbackSections() {
            return (PAGE_GUIDES[this.pageCode] || PAGE_GUIDES.return).map((item) => ({
                title: item.title,
                content: `<p>${item.text}</p>`,
            }))
        },
    },
}
</script>
