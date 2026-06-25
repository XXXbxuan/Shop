<template>
    <div class="shop-section-heading">
        <h2>{{ title }}</h2>
        <a v-if="link" href="#" @click.prevent>
            {{ link }}
            <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
        </a>
    </div>
</template>

<script>
export default {
    name: 'ShopSectionHeading',

    props: {
        title: {
            type: String,
            required: true,
        },
        link: {
            type: String,
            default: '',
        },
    },
}
</script>
