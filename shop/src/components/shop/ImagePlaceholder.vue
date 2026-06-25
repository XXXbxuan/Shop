<template>
    <div class="shop-image-placeholder" role="img" :aria-label="label">
        <img
            v-if="src && !imageFailed"
            :src="src"
            :alt="label"
            loading="lazy"
            @error="imageFailed = true"
        >
        <span class="shop-placeholder-icon" aria-hidden="true"></span>
        <small>{{ label }}</small>
    </div>
</template>

<script>
export default {
    name: 'ShopImagePlaceholder',

    props: {
        src: {
            type: String,
            default: '',
        },
        label: {
            type: String,
            default: 'Gambar akan ditambah',
        },
    },

    data() {
        return {
            imageFailed: false,
        }
    },

    watch: {
        src() {
            this.imageFailed = false
        },
    },
}
</script>
