import { createRouter, createWebHistory } from 'vue-router'
import ShopLayout from '@/shoplayout/index.vue'
import * as NProgress from 'nprogress'

export const mainRoutes = [
    {
        path: '/',
        redirect: '/shop',
    },
    {
        path: '/shop',
        component: ShopLayout,
        meta: { title: 'Shop' },
        children: [
            {
                path: '',
                name: 'ShopHome',
                component: () => import('@/views/dashboard/index.vue'),
            },
        ],
    },
    {
        path: '/login',
        component: ShopLayout,
        meta: { title: 'Log masuk' },
        children: [
            {
                path: '',
                name: 'ShopLogin',
                component: () => import('@/views/auth/Login.vue'),
            },
        ],
    },
    {
        path: '/register',
        component: ShopLayout,
        meta: { title: 'Daftar' },
        children: [
            {
                path: '',
                name: 'ShopRegister',
                component: () => import('@/views/auth/Register.vue'),
            },
        ],
    },
    {
        path: '/shop/classification',
        component: ShopLayout,
        meta: { title: 'Classification' },
        children: [
            {
                path: '',
                name: 'ShopClassification',
                component: () => import('@/views/classification/index.vue'),
            },
        ],
    },
    {
        path: '/shop/commodity',
        component: ShopLayout,
        meta: { title: 'Commodity' },
        children: [
            {
                path: '',
                name: 'ShopCommodity',
                component: () => import('@/views/commodity/index.vue'),
            },
        ],
    },
    {
        path: '/product_search',
        component: ShopLayout,
        meta: { title: 'Product Search' },
        children: [
            {
                path: '',
                name: 'ShopProductSearch',
                component: () => import('@/views/commodity/index.vue'),
            },
        ],
    },
    {
        path: '/shop/discount',
        component: ShopLayout,
        meta: { title: 'Product Discount' },
        children: [
            {
                path: '',
                name: 'ShopDiscount',
                component: () => import('@/views/discount/index.vue'),
            },
        ],
    },
    {
        path: '/shop/product/:code',
        component: ShopLayout,
        meta: { title: 'Product Detail' },
        children: [
            {
                path: '',
                name: 'ShopProductDetail',
                component: () => import('@/views/productdetail/index.vue'),
            },
        ],
    },
    {
        path: '/shop/store/:code',
        component: ShopLayout,
        meta: { title: 'Store' },
        children: [
            {
                path: '',
                name: 'ShopStore',
                component: () => import('@/views/store/index.vue'),
            },
        ],
    },
    {
        path: '/profile',
        component: ShopLayout,
        meta: { title: 'Profile' },
        children: [
            {
                path: '',
                name: 'ShopProfile',
                component: () => import('@/views/profile/index.vue'),
            },
        ],
    },
    {
        path: '/my_wallet',
        component: ShopLayout,
        meta: { title: 'Dompet saya' },
        children: [
            {
                path: '',
                name: 'ShopWallet',
                component: () => import('@/views/profile/index.vue'),
            },
        ],
    },
    {
        path: '/my_order',
        component: ShopLayout,
        meta: { title: 'Pesanan saya' },
        children: [
            {
                path: '',
                name: 'ShopOrders',
                component: () => import('@/views/profile/index.vue'),
            },
        ],
    },
    {
        path: '/my_product_collection',
        component: ShopLayout,
        meta: { title: 'Koleksi Produk' },
        children: [
            {
                path: '',
                name: 'ShopProductCollection',
                component: () => import('@/views/profile/index.vue'),
            },
        ],
    },
    {
        path: '/my_follow_merchant',
        component: ShopLayout,
        meta: { title: 'Ikuti kedai' },
        children: [
            {
                path: '',
                name: 'ShopFollowMerchant',
                component: () => import('@/views/profile/index.vue'),
            },
        ],
    },
    {
    path: '/shop/cart',
    component: ShopLayout,
    meta: { title: 'Shopping Cart' },
    children: [
        {
            path: '',
            name: 'ShopCart',
            component: () => import('@/views/cart/index.vue'),
        },
    ],
},{
    path: '/shop/cart/order',
    component: ShopLayout,
    meta: { title: 'Place An Order' },
    children: [
        {
            path: '',
            name: 'ShopCartOrder',
            component: () => import('@/views/cartorder/index.vue'),
        },
    ],
},{
        path: '/setting',
        component: ShopLayout,
        meta: { title: 'Sediakan' },
        children: [
            {
                path: '',
                name: 'ShopSetting',
                component: () => import('@/views/profile/index.vue'),
            },
        ],
    },
    {
        path: '/shop/merchant',
        component: ShopLayout,
        meta: { title: 'Merchant' },
        children: [
            {
                path: '',
                name: 'ShopMerchant',
                component: () => import('@/views/merchant/index.vue'),
            },
        ],
    },{
        path: '/shop/credit',
        component: ShopLayout,
        meta: { title: 'Perkhidmatan Kredit' },
        children: [
            {
                path: '',
                name: 'ShopCredit',
                component: () => import('@/views/credit/index.vue'),
            },
        ],
    },
    {
        path: '/shop/page/:code',
        component: ShopLayout,
        meta: { title: 'Shop Page' },
        children: [
            {
                path: '',
                name: 'ShopCommonPage',
                component: () => import('@/views/page/index.vue'),
            },
        ],
    },
{
    path: '/shop/credit/application',
    component: ShopLayout,
    meta: { title: 'Credit Application' },
    children: [
        {
            path: '',
            name: 'ShopCreditApplication',
            component: () => import('@/views/credit/application.vue'),
        },
    ],
},
{
    path: '/shop/credit/history',
    component: ShopLayout,
    meta: { title: 'My Loan' },
    children: [
        {
            path: '',
            name: 'ShopCreditHistory',
            component: () => import('@/views/credit/history.vue'),
        },
    ],
},
    {
        path: '/:pathMatch(.*)*',
        redirect: '/shop',
    },

]

const router = createRouter({
    history: createWebHistory(),
    scrollBehavior() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ left: 0, top: 0 })
            }, 50)
        })
    },
    routes: mainRoutes,
})

router.beforeEach(() => {
    NProgress.start()
})

router.afterEach(() => {
    NProgress.done()
})

export default router
