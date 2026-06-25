<template>
    <article class="shop-product-card">
        <div class="shop-product-visual">
            <ImagePlaceholder :label="product.name" :src="product.image" />
            <button
                type="button"
                class="shop-favourite"
                :class="{ active: liked }"
                :aria-label="liked ? 'Buang daripada kegemaran' : 'Tambah ke kegemaran'"
                @click="liked = !liked"
            >
                <i :class="liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'" aria-hidden="true"></i>
            </button>
        </div>

        <div class="shop-product-info">
            <h3>{{ product.name }}</h3>
            <div class="shop-price-row">
                <strong>${{ product.price }}</strong>
                <button type="button" aria-label="Tambah ke troli">
                    <i class="fa-solid fa-cart-plus" aria-hidden="true"></i>
                </button>
            </div>
        </div>
    </article>
</template>

<script>
import ImagePlaceholder from './ImagePlaceholder.vue'

export default {
    name: 'ShopProductCard',

    components: {
        ImagePlaceholder,
    },

    props: {
        product: {
            type: Object,
            required: true,
        },
    },

    data() {
        return {
            liked: false,
        }
    },
}
</script>
