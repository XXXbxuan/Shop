<template>
    <main class="shop-profile-page">
        <button type="button" class="shop-profile-back" @click="$router.push('/shop')">
            <i class="fa-solid fa-chevron-left"></i>
            Kembali ke kedai
        </button>

        <section class="shop-profile-topbar">
            <article class="shop-profile-member">
                <span class="shop-profile-avatar">
                    <i class="fa-regular fa-circle-user"></i>
                </span>

                <div>
                    <p>SHOP DEMO MEMBER</p>
                    <h1>{{ profileName }}</h1>
                    <span>ID: {{ profileId }}</span>
                </div>
            </article>

            <article class="shop-profile-stat">
                <strong>{{ currency(profile.balance) }}</strong>
                <span>Baki akaun (USD)</span>
            </article>

            <article class="shop-profile-stat">
                <strong>{{ favoriteCards.length }}</strong>
                <span>Koleksi Produk</span>
            </article>

            <article class="shop-profile-stat">
                <strong>{{ followCards.length }}</strong>
                <span>Ikuti kedai</span>
            </article>
        </section>

        <section class="shop-profile-shell" :class="{ 'section-open': activeSection !== 'overview' }">
            <aside class="shop-profile-sidebar" :class="{ collapsed: mobileProfileMenuCollapsed }">
                <div class="shop-profile-menu-list">
                    <button
                        v-for="item in sections"
                        :key="item.key"
                        type="button"
                        :class="{ active: activeSection === item.key }"
                        @click="selectSection(item.key)"
                    >
                        <i :class="item.icon"></i>
                        <span>{{ item.label }}</span>
                    </button>
                </div>

                <button type="button" class="shop-profile-logout" @click="confirmLogout">
                    <i class="fa-solid fa-arrow-right-from-bracket"></i>
                    <span>Log out</span>
                </button>
            </aside>

            <section class="shop-profile-content">
                <div class="shop-profile-title">
                    <p>{{ activeMeta.kicker }}</p>
                    <h2>{{ activeMeta.title }}</h2>
                    <span>{{ activeMeta.desc }}</span>
                </div>

                <template v-if="activeSection === 'overview'">
                    <div class="shop-profile-quick-panel">
                        <div class="shop-profile-panel-head">
                            <p>RINGKASAN AKAUN</p>
                            <button type="button" @click="refreshOverview">
                                Refresh
                            </button>
                        </div>

                        <div class="shop-profile-quick-grid overview">
                            <button
                                v-for="item in quickCards"
                                :key="item.key"
                                type="button"
                                class="shop-profile-quick-card"
                                :class="{ active: overviewMode === item.key }"
                                @click="handleQuickCard(item)"
                            >
                                <span><i :class="item.icon"></i></span>
                                <small>{{ item.label }}</small>
                                <strong>{{ item.value }}</strong>
                            </button>
                        </div>
                    </div>

                    <div class="shop-profile-activity-panel">
                        <div class="shop-profile-panel-head">
                            <p>AKTIVITI TERKINI</p>

                            <div class="shop-profile-panel-actions">
                                <button
                                    v-if="overviewMode === 'address'"
                                    type="button"
                                    class="shop-profile-mini-action"
                                    @click="startAddAddress"
                                >
                                    <i class="fa-solid fa-plus"></i>
                                </button>

                                <button
                                    v-else-if="overviewMode === 'deposit'"
                                    type="button"
                                    class="shop-profile-mini-action"
                                    @click="openWalletForm('deposit')"
                                >
                                    <i class="fa-solid fa-plus"></i>
                                </button>

                                <button
                                    v-else-if="overviewMode === 'withdraw'"
                                    type="button"
                                    class="shop-profile-mini-action"
                                    @click="openWalletForm('withdraw')"
                                >
                                    <i class="fa-solid fa-minus"></i>
                                </button>

                                <button type="button" @click="openActivityAll">
                                    Lihat semua <i class="fa-solid fa-arrow-right"></i>
                                </button>
                            </div>
                        </div>

                        <div v-if="overviewMode === 'address'" class="shop-profile-overview-address">
                            <article
                                v-for="address in addresses"
                                :key="address.id || address.code"
                                class="shop-profile-address-mini"
                            >
                                <div>
                                    <strong>{{ address.name || '-' }}</strong>
                                    <small>{{ address.country || address.country_name || '' }} {{ address.address || '' }}</small>
                                    <em v-if="address.is_default || address.isDefault">Default</em>
                                </div>

                                <div>
                                    <button type="button" @click="startEditAddress(address)">
                                        <i class="fa-solid fa-pen"></i>
                                    </button>

                                    <button type="button" @click="confirmDeleteAddress(address)">
                                        <i class="fa-solid fa-minus"></i>
                                    </button>
                                </div>
                            </article>

                            <empty-state
                                v-if="!addresses.length"
                                title="Tiada alamat"
                                desc="Tekan tambah untuk menambah alamat penghantaran."
                            />
                        </div>

                        <div v-else-if="activityList.length" class="shop-profile-activity-list">
                            <article
                                v-for="(item, index) in activityList"
                                :key="index"
                                class="shop-profile-activity-row"
                                @click="openActivityItem(item)"
                            >
                                <span><i :class="item.icon"></i></span>

                                <div>
                                    <strong>{{ item.title }}</strong>
                                    <small>{{ item.desc }}</small>
                                </div>

                                <em v-if="item.status">{{ item.status }}</em>
                                <i v-else class="fa-solid fa-chevron-right"></i>
                            </article>
                        </div>

                        <empty-state
                            v-else
                            title="Tiada aktiviti lagi"
                            desc="Pilih kotak di atas untuk melihat rekod ringkas akaun anda."
                        />
                    </div>
                </template>

                <template v-else-if="activeSection === 'wallet'">
                    <div class="shop-profile-wallet-card">
                        <p>BAKI AKAUN (USD)</p>
                        <strong>{{ currency(profile.balance) }}</strong>

                        <div class="shop-profile-wallet-actions">
                            <div class="shop-profile-wallet-action">
                                <button
                                    type="button"
                                    class="shop-profile-wallet-main"
                                    :class="{ active: walletMode === 'deposit' }"
                                    @click="showWalletHistory('deposit')"
                                >
                                    Teratas
                                </button>

                                <button
                                    type="button"
                                    class="shop-profile-wallet-icon"
                                    @click="openWalletForm('deposit')"
                                >
                                    <i class="fa-solid fa-plus"></i>
                                </button>
                            </div>

                            <div class="shop-profile-wallet-action">
                                <button
                                    type="button"
                                    class="shop-profile-wallet-main"
                                    :class="{ active: walletMode === 'withdraw' }"
                                    @click="showWalletHistory('withdraw')"
                                >
                                    Pengeluaran
                                </button>

                                <button
                                    type="button"
                                    class="shop-profile-wallet-icon"
                                    @click="openWalletForm('withdraw')"
                                >
                                    <i class="fa-solid fa-minus"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="shop-profile-history-head">
                        <div>
                            <p>{{ walletMode === 'deposit' ? 'TERATAS HISTORY' : 'PENGELUARAN HISTORY' }}</p>
                            <h3>{{ walletMode === 'deposit' ? 'Rekod Teratas' : 'Rekod Pengeluaran' }}</h3>
                        </div>

                        <button type="button" @click="showWalletHistory(walletMode)">
                            Refresh
                        </button>
                    </div>

                    <records-table :records="records" :columns="activeWalletColumns" />
                </template>

                <template v-else-if="activeSection === 'orders'">
                    <div class="shop-profile-list-panel">
                        <div class="shop-profile-panel-head">
                            <p>ORDER API</p>
                            <button type="button" @click="loadOrders(orderTab)">
                                Refresh
                            </button>
                        </div>

                        <div class="shop-profile-order-tabs">
                            <button
                                v-for="tab in orderTabs"
                                :key="tab.key"
                                type="button"
                                :class="{ active: orderTab === tab.key }"
                                @click="loadOrders(tab.key)"
                            >
                                <i :class="tab.icon"></i>
                                {{ tab.label }}
                            </button>
                        </div>

                        <div v-if="orderCards.length" class="shop-profile-order-list">
                            <article
                                v-for="item in orderCards"
                                :key="item.id || item.code"
                                class="shop-profile-order-card"
                            >
                                <div class="shop-profile-order-image">
                                    <img v-if="item.image" :src="item.image" :alt="item.name">
                                    <i v-else class="fa-solid fa-box"></i>
                                </div>

                                <div>
                                    <strong>{{ item.name }}</strong>
                                    <small>{{ item.code || item.date || '-' }}</small>
                                </div>

                                <em>{{ item.status }}</em>
                            </article>
                        </div>

                        <empty-state
                            v-else
                            title="Tiada rekod"
                            desc="Pesanan anda akan dipaparkan di sini selepas API mengembalikan data."
                        />
                    </div>
                </template>

                <template v-else-if="activeSection === 'favorites'">
                    <div class="shop-profile-list-panel">
                        <div class="shop-profile-panel-head">
                            <p>PRODUCT COLLECTION</p>
                            <button type="button" @click="loadFavorites">Refresh</button>
                        </div>

                        <div v-if="favoriteCards.length" class="shop-profile-product-grid">
                            <article
                                v-for="item in favoriteCards"
                                :key="item.id || item.code"
                                class="shop-profile-product-card"
                            >
                                <button
                                    type="button"
                                    class="shop-profile-card-heart active"
                                    @click="removeFavorite(item)"
                                >
                                    <i class="fa-solid fa-heart"></i>
                                </button>

                                <div class="shop-profile-product-image" @click="openProduct(item.code)">
                                    <img
                                        v-if="item.image"
                                        :src="item.image"
                                        :alt="item.name"
                                    >
                                    <span v-else><i class="fa-solid fa-image"></i></span>
                                </div>

                                <div class="shop-profile-product-body">
                                    <strong>${{ currency(item.price) }}</strong>
                                    <h3>{{ item.name }}</h3>

                                    <div class="shop-profile-product-actions">
                                        <button type="button" @click="openProduct(item.code)">
                                            Beli sekarang
                                        </button>

                                        <button
                                            type="button"
                                            :disabled="item.cartLoading"
                                            @click="addProductToCart(item)"
                                        >
                                            <i v-if="!item.cartLoading" class="fa-solid fa-cart-plus"></i>
                                            <i v-else class="fa-solid fa-spinner fa-spin"></i>
                                        </button>
                                    </div>
                                </div>
                            </article>
                        </div>

                        <empty-state
                            v-else
                            title="Tiada produk disimpan"
                            desc="Produk yang anda like akan muncul di sini."
                        />
                    </div>
                </template>

                <template v-else-if="activeSection === 'follows'">
                    <div class="shop-profile-list-panel">
                        <div class="shop-profile-panel-head">
                            <p>FOLLOWED MERCHANTS</p>
                            <button type="button" @click="loadFollows">Refresh</button>
                        </div>

                        <div v-if="followCards.length" class="shop-profile-store-grid">
                            <article
                                v-for="item in followCards"
                                :key="item.id || item.code"
                                class="shop-profile-store-card"
                            >
                                <div class="shop-profile-store-logo">
                                    <img
                                        v-if="item.logo"
                                        :src="item.logo"
                                        :alt="item.name"
                                    >
                                    <span v-else>{{ firstLetter(item.name) }}</span>
                                </div>

                                <div class="shop-profile-store-body">
                                    <p>SHOP DEMO SELLER</p>
                                    <h3>{{ item.name }}</h3>

                                    <div class="shop-profile-store-stats">
                                        <span><strong>{{ item.totalProduct }}</strong> Produk</span>
                                        <span><strong>{{ item.sales }}</strong> Jualan</span>
                                        <span><strong>{{ item.rate }}</strong> Positif</span>
                                    </div>
                                </div>

                                <div class="shop-profile-store-actions">
                                    <button type="button" @click="removeFollow(item)">
                                        已关注
                                    </button>

                                    <button type="button" @click="openStore(item.code)">
                                        Lawati kedai <i class="fa-solid fa-arrow-right"></i>
                                    </button>
                                </div>
                            </article>
                        </div>

                        <empty-state
                            v-else
                            title="Tiada kedai diikuti"
                            desc="Kedai yang anda ikuti akan dipaparkan di sini."
                        />
                    </div>
                </template>

                <template v-else>
                    <div class="shop-profile-settings-grid">
                        <button type="button" class="shop-profile-setting-card" @click="openPasswordModal('loginPassword')">
                            <span><i class="fa-solid fa-lock"></i></span>

                            <div>
                                <strong>Kata laluan masuk</strong>
                                <small>Ubah kata laluan akaun anda</small>
                            </div>

                            <i class="fa-solid fa-chevron-right"></i>
                        </button>

                        <button type="button" class="shop-profile-setting-card" @click="openPasswordModal('securityPassword')">
                            <span><i class="fa-solid fa-key"></i></span>

                            <div>
                                <strong>Kata laluan transaksi</strong>
                                <small>Tetapkan PIN keselamatan</small>
                            </div>

                            <i class="fa-solid fa-chevron-right"></i>
                        </button>

                        <button type="button" class="shop-profile-setting-card" @click="openSetting('address')">
                            <span><i class="fa-solid fa-location-dot"></i></span>

                            <div>
                                <strong>Alamat yang diterima</strong>
                                <small>Urus alamat penghantaran</small>
                            </div>

                            <i class="fa-solid fa-chevron-right"></i>
                        </button>

                        <button type="button" class="shop-profile-setting-card danger" @click="confirmLogout">
                            <span><i class="fa-solid fa-arrow-right-from-bracket"></i></span>

                            <div>
                                <strong>Log out</strong>
                                <small>Log keluar daripada akaun</small>
                            </div>

                            <i class="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>

                    <div v-if="settingMode === 'address'" class="shop-profile-setting-detail">
                        <div class="shop-profile-setting-head">
                            <div>
                                <p>ACCOUNT SETTING</p>
                                <h3>Alamat yang diterima</h3>
                            </div>

                            <button type="button" @click="closeSetting">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>

                        <div class="shop-profile-address-area">
                            <div class="shop-profile-address-toolbar">
                                <div>
                                    <strong>Alamat yang diterima</strong>
                                    <small>{{ addresses.length }} alamat disambung melalui API</small>
                                </div>

                                <button type="button" @click="startAddAddress">
                                    <i class="fa-solid fa-plus"></i>
                                    Alamat tambahan
                                </button>
                            </div>

                            <div v-if="addresses.length" class="shop-profile-address-list">
                                <article
                                    v-for="address in addresses"
                                    :key="address.id || address.code"
                                    class="shop-profile-address-card"
                                    :class="{ default: address.is_default || address.isDefault }"
                                >
                                    <div class="shop-profile-address-main">
                                        <div>
                                            <strong>{{ address.name || '-' }}</strong>
                                            <span>+{{ address.phone_prefix || '' }} {{ address.phone_mobile || '' }}</span>
                                        </div>

                                        <em v-if="address.is_default || address.isDefault">Default</em>
                                    </div>

                                    <p>{{ address.country_name || address.country || '' }} {{ address.address || '' }}</p>
                                    <small v-if="address.email">{{ address.email }}</small>

                                    <div class="shop-profile-address-actions">
                                        <button type="button" @click="startEditAddress(address)">
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            @click="setDefaultAddressAction(address)"
                                            :disabled="address.is_default || address.isDefault"
                                        >
                                            Set default
                                        </button>

                                        <button type="button" class="danger" @click="confirmDeleteAddress(address)">
                                            Delete
                                        </button>
                                    </div>
                                </article>
                            </div>

                            <empty-state
                                v-else
                                title="Tiada alamat"
                                desc="Alamat penghantaran anda akan dipaparkan di sini."
                            />
                        </div>
                    </div>
                </template>
            </section>
        </section>

        <div
            v-if="modalMode"
            class="shop-profile-modal-overlay"
            @click.self="closeModal"
        >
            <section class="shop-profile-modal-card">
                <button type="button" class="shop-profile-modal-close" @click="closeModal">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <template v-if="modalMode === 'depositForm'">
                    <div class="shop-profile-modal-head">
                        <p>WALLET TOP UP</p>
                        <h3>Dompet saya / Teratas</h3>
                        <span>Isi maklumat tambah nilai dan muat naik sijil pembayaran.</span>
                    </div>

                    <div class="shop-profile-form-grid">
                        <label>
                            Mata Wang Mata Wang
                            <select v-model="depositForm.currency">
                                <option value="USDT">USDT</option>
                            </select>
                        </label>

                        <label>
                            Rangkaian Blockchain
                            <select v-model="depositForm.chain">
                                <option value="TRC20">TRC20</option>
                                <option value="ERC20">ERC20</option>
                            </select>
                        </label>

                        <div class="shop-profile-qr-box">
                            <img v-if="depositForm.qrImage" :src="depositForm.qrImage" alt="QR Code">
                            <span v-else><i class="fa-solid fa-qrcode"></i></span>
                            <button type="button">Simpan kod QR</button>
                        </div>

                        <label>
                            Alamat semula
                            <input v-model="depositForm.address" readonly>
                        </label>

                        <label>
                            Mengisi semula kuantiti
                            <input
                                v-model="depositForm.amount"
                                placeholder="Mengisi semula kuantiti"
                                @input="updateDepositExpected"
                            >
                        </label>

                        <label>
                            Ketibaan yang dijangkakan (Kadar pertukaran semasa)
                            <input v-model="depositForm.expectedAmount" readonly>
                        </label>

                        <label class="span-2">
                            Sijil pembayaran
                            <input type="file" accept="image/*" @change="handleDepositReceipt">
                        </label>

                        <button type="button" class="shop-profile-submit" @click="submitDepositForm">Hantar</button>
                    </div>
                </template>

                <template v-else-if="modalMode === 'withdrawForm'">
                    <div class="shop-profile-modal-head">
                        <p>WALLET WITHDRAW</p>
                        <h3>Pengeluaran</h3>
                        <span>Isi maklumat pengeluaran. Bahagian ini hanya frontend form mengikut layout asal.</span>
                    </div>

                    <div class="shop-profile-form-grid compact">
                        <label>Kaedah pengeluaran<input v-model="withdrawForm.method" placeholder="Cryptocurrency"></label>
                        <label>Mata wang pengeluaran<input v-model="withdrawForm.currency" placeholder="USDT"></label>
                        <label>Alamat pengeluaran<input v-model="withdrawForm.address" placeholder="Alamat pengeluaran"></label>
                        <label>Kuantiti pengeluaran tunai<input v-model="withdrawForm.amount" placeholder="Kuantiti pengeluaran tunai"></label>
                        <label>Kata laluan transaksi<input v-model="withdrawForm.password" type="password" placeholder="Kata laluan transaksi"></label>

                        <div class="shop-profile-form-note">
                            <span>Baki semasa: {{ currency(profile.balance) }} USDT</span>
                            <span>Yuran pemprosesan: 0%</span>
                            <span>Resit sebenar: 0 USDT</span>
                        </div>

                        <button type="button" class="shop-profile-submit" @click="submitWithdrawForm">Hantar</button>
                    </div>
                </template>

                <template v-else-if="modalMode === 'loginPassword'">
                    <div class="shop-profile-modal-head">
                        <p>ACCOUNT SECURITY</p>
                        <h3>Kata laluan masuk</h3>
                        <span>Masukkan kata laluan lama dan kata laluan baru anda.</span>
                    </div>

                    <div class="shop-profile-password-intro">
                        <span><i class="fa-solid fa-shield-halved"></i></span>
                        <div>
                            <strong>Kemas kini kata laluan masuk</strong>
                            <small>Gunakan kata laluan yang mudah anda ingat tetapi sukar diteka.</small>
                        </div>
                    </div>

                    <div class="shop-profile-form-grid compact">
                        <label>Kata laluan lama<input v-model="passwordForm.current_password" type="password" placeholder="Sila masukkan kata laluan lama"></label>
                        <label>Kata laluan baru<input v-model="passwordForm.new_password" type="password" placeholder="Sila masukkan kata laluan baru"></label>
                        <label>Sahkan kata laluan baru<input v-model="passwordForm.confirm_new_password" type="password" placeholder="Sila masukkan kata laluan baru untuk mengesahkan"></label>
                        <button type="button" class="shop-profile-submit" @click="submitLoginPassword">Hantar</button>
                    </div>
                </template>

                <template v-else-if="modalMode === 'securityPassword'">
                    <div class="shop-profile-modal-head">
                        <p>TRANSACTION SECURITY</p>
                        <h3>Kata laluan transaksi</h3>
                        <span>Kata laluan ini digunakan untuk tindakan pembayaran atau transaksi.</span>
                    </div>

                    <div class="shop-profile-password-intro">
                        <span><i class="fa-solid fa-key"></i></span>
                        <div>
                            <strong>Kemas kini kata laluan transaksi</strong>
                            <small>Pastikan kata laluan transaksi tidak sama dengan kata laluan masuk.</small>
                        </div>
                    </div>

                    <div class="shop-profile-form-grid compact">
                        <label>Kata laluan lama<input v-model="securityForm.security" type="password" placeholder="Sila masukkan kata laluan lama"></label>
                        <label>Kata laluan baru<input v-model="securityForm.new_security_password" type="password" placeholder="Sila masukkan kata laluan baru"></label>
                        <label>Sahkan kata laluan baru<input v-model="securityForm.confirm_new_security_password" type="password" placeholder="Sila masukkan kata laluan baru untuk mengesahkan"></label>
                        <button type="button" class="shop-profile-submit" @click="submitSecurityPassword">Hantar</button>
                    </div>
                </template>

                <template v-else-if="modalMode === 'addressForm'">
                    <div class="shop-profile-modal-head">
                        <p>RECEIVER ADDRESS</p>
                        <h3>{{ editingAddress ? 'Edit alamat' : 'Alamat tambahan' }}</h3>
                        <span>Lengkapkan maklumat penerima untuk penghantaran.</span>
                    </div>

                    <div class="shop-profile-form-grid">
                        <label>Nama penerima<input v-model="addressForm.name" placeholder="Nama penerima"></label>
                        <label>E-mel<input v-model="addressForm.email" placeholder="E-mel"></label>
                        <label>Prefix telefon
                            <select v-model="addressForm.phone_prefix">
                                <option
                                    v-for="country in phonePrefixOptions"
                                    :key="country.value"
                                    :value="country.value"
                                >
                                    {{ country.label }}
                                </option>
                            </select>
                        </label>
                        <label>Nombor telefon<input v-model="addressForm.phone_mobile" placeholder="Nombor telefon"></label>

                        <label>Negara
                            <select v-model="addressForm.country_id">
                                <option value="">Pilih negara</option>
                                <option
                                    v-for="country in countryList"
                                    :key="country.id"
                                    :value="country.id"
                                >
                                    {{ country.name }}
                                </option>
                            </select>
                        </label>

                        <label class="span-2">Alamat terperinci<textarea v-model="addressForm.address" placeholder="Alamat terperinci"></textarea></label>

                        <label class="shop-profile-switch">
                            <input v-model="addressForm.is_default" type="checkbox">
                            <span>Tetapkan sebagai alamat lalai</span>
                        </label>

                        <button type="button" class="shop-profile-submit" @click="submitAddress">
                            Hantar
                        </button>
                    </div>
                </template>

                <template v-else-if="modalMode === 'deleteAddress'">
                    <div class="shop-profile-modal-head center">
                        <p>DELETE ADDRESS</p>
                        <h3>Padam alamat ini?</h3>
                        <span>Alamat ini akan dikeluarkan daripada senarai penghantaran anda.</span>
                    </div>

                    <div class="shop-profile-confirm-box" v-if="pendingAddress">
                        <strong>{{ pendingAddress.name || '-' }}</strong>
                        <span>{{ pendingAddress.country_name || pendingAddress.country || '' }} {{ pendingAddress.address || '' }}</span>
                    </div>

                    <div class="shop-profile-confirm-actions">
                        <button type="button" @click="closeModal">Batal</button>
                        <button type="button" class="danger" @click="deleteAddressAction">Padam</button>
                    </div>
                </template>

                <template v-else-if="modalMode === 'logout'">
                    <div class="shop-profile-modal-head center">
                        <p>LOGOUT</p>
                        <h3>Betul mahu log out?</h3>
                        <span>Anda perlu log masuk semula untuk menggunakan akaun ini.</span>
                    </div>

                    <div class="shop-profile-confirm-actions">
                        <button type="button" @click="closeModal">Batal</button>
                        <button type="button" class="danger" @click="doLogout">Log out</button>
                    </div>
                </template>
            </section>
        </div>
    </main>
</template>

<script>
import {
    postShopApi,
    getAccountProfile,
    getWalletRecords,
    getDepositRequest,
    getWithdrawRequest,
    getOrderRecords,
    getFavoriteRecords,
    getFollowMerchantRecords,
    submitProductFavorite,
    submitMerchantFollow,
    addOrIncreaseCartItem,
    getProductDetail,
    getSecurityInfo,
    updateLoginPassword,
    updateSecurityPassword,
    getAddressInfo,
    addAddress,
    getCommonProgress,
    getFallbackPhonePrefixOptions,
    extractPhonePrefixOptions,
} from '@/api/shop.js'
import { getItem, removeItem } from '@/system/store/localstorage.js'

function emptyAddressForm() {
    return {
        id: '',
        code: '',
        name: '',
        phone_prefix: '60',
        phone_mobile: '',
        email: '',
        country_id: '',
        country: '',
        address: '',
        is_default: false,
    }
}

const EmptyState = {
    name: 'EmptyState',

    props: {
        title: {
            type: String,
            default: 'Tiada rekod',
        },
        desc: {
            type: String,
            default: 'Data akan dipaparkan di sini selepas API mengembalikan rekod.',
        },
    },

    template: `
        <div class="shop-profile-empty">
            <span><i class="fa-solid fa-box-open"></i></span>
            <strong>{{ title }}</strong>
            <small>{{ desc }}</small>
        </div>
    `,
}

const RecordsTable = {
    name: 'RecordsTable',

    props: {
        records: {
            type: Array,
            default: function () {
                return []
            },
        },
        columns: {
            type: Array,
            default: function () {
                return []
            },
        },
    },

    methods: {
        value(item, column) {
            const keys = column.keys || []

            for (let i = 0; i < keys.length; i += 1) {
                const value = item[keys[i]]

                if (value !== undefined && value !== null && value !== '') {
                    return value
                }
            }

            return '-'
        },
    },

    template: `
        <div class="shop-profile-table">
            <div class="shop-profile-record-cards">
                <article v-if="!records.length" class="shop-profile-record-empty">
                    Tiada rekod
                </article>

                <article
                    v-for="(item, index) in records"
                    :key="item.id || index"
                    class="shop-profile-record-card"
                >
                    <div
                        v-for="column in columns"
                        :key="column.label"
                        class="shop-profile-record-line"
                    >
                        <span>{{ column.label }}</span>
                        <strong>{{ value(item, column) }}</strong>
                    </div>
                </article>
            </div>

            <table>
                <thead>
                    <tr>
                        <th v-for="column in columns" :key="column.label">{{ column.label }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-if="!records.length">
                        <td :colspan="columns.length">Tiada rekod</td>
                    </tr>
                    <tr v-for="(item, index) in records" :key="item.id || index">
                        <td v-for="column in columns" :key="column.label">{{ value(item, column) }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    `,
}

export default {
    name: 'ShopProfile',

    components: {
        EmptyState,
        RecordsTable,
    },

    data() {
        return {
            activeSection: 'overview',
            overviewMode: 'orders',
            orderTab: 'all',
            walletMode: 'deposit',
            mobileProfileMenuCollapsed: false,
            loading: false,
            modalMode: '',
            profile: {},
            records: [],
            orderCards: [],
            favoriteCards: [],
            followCards: [],
            activityList: [],
            addresses: [],
            countryList: [],
            phonePrefixOptions: getFallbackPhonePrefixOptions(),
            settingMode: '',
            editingAddress: null,
            pendingAddress: null,

            depositForm: {
                currency: 'USDT',
                chain: 'TRC20',
                address: '',
                amount: '',
                expectedAmount: '',
                rate: '1',
                qrImage: '',
                receipt: null,
            },

            withdrawForm: {
                method: 'Cryptocurrency',
                currency: 'USDT',
                address: '',
                amount: '',
                password: '',
            },

            passwordForm: {
                current_password: '',
                new_password: '',
                confirm_new_password: '',
            },

            securityForm: {
                security: '',
                new_security_password: '',
                confirm_new_security_password: '',
            },

            addressForm: emptyAddressForm(),

            sections: [
                { key: 'wallet', label: 'Dompet saya', icon: 'fa-regular fa-credit-card' },
                { key: 'orders', label: 'Pesanan saya', icon: 'fa-regular fa-clipboard' },
                { key: 'favorites', label: 'Koleksi Produk', icon: 'fa-regular fa-heart' },
                { key: 'follows', label: 'Ikuti kedai', icon: 'fa-solid fa-store' },
                { key: 'merchant', label: 'Pedagang menetap di', icon: 'fa-solid fa-store' },
                { key: 'credit', label: 'Permohonan pinjaman', icon: 'fa-regular fa-credit-card' },
                { key: 'settings', label: 'Sediakan', icon: 'fa-solid fa-gear' },
            ],

            orderTabs: [
                { key: 'all', label: 'Semua', action: '', code: '', icon: 'fa-regular fa-clock' },
                { key: 'pay', label: 'Untuk dibayar', action: 'pay', code: 'pay', icon: 'fa-regular fa-circle-dot' },
                { key: 'ship', label: 'Menunggu penghantaran', action: 'ship', code: 'ship', icon: 'fa-solid fa-truck' },
                { key: 'receive', label: 'Barang yang akan diterima', action: 'receive', code: 'receive', icon: 'fa-regular fa-circle-check' },
                { key: 'refund', label: 'Bayaran balik', action: 'refund', code: 'refund', icon: 'fa-regular fa-circle-xmark' },
            ],

            depositColumns: [
                { label: 'Tarikh', keys: ['created_at', 'date'] },
                { label: 'Nombor pesanan', keys: ['order_no', 'code', 'sn'] },
                { label: 'Mengisi semula kuantiti', keys: ['amount', 'quantity', 'total'] },
                { label: 'Resit sebenar', keys: ['actual_amount', 'real_amount', 'receipt', 'receive_amount'] },
                { label: 'Mata Wang Mata Wang', keys: ['currency', 'coin', 'coin_name'] },
                { label: 'Perjanjian Mata Wang', keys: ['protocol', 'chain', 'blockchain', 'network'] },
                { label: 'Kadar pertukaran', keys: ['rate', 'exchange_rate'] },
                { label: 'Status pesanan', keys: ['status_name', 'status', 'status_label'] },
                { label: 'Catatan', keys: ['remark', 'note', 'comment', 'reason'] },
            ],

            withdrawColumns: [
                { label: 'Tarikh', keys: ['created_at', 'date'] },
                { label: 'Nombor pesanan', keys: ['order_no', 'code', 'sn'] },
                { label: 'Kuantiti pengeluaran', keys: ['amount', 'quantity', 'total'] },
                { label: 'Resit sebenar', keys: ['actual_amount', 'real_amount', 'receipt', 'receive_amount'] },
                { label: 'Mata Wang', keys: ['currency', 'coin', 'coin_name'] },
                { label: 'Rangkaian', keys: ['protocol', 'chain', 'blockchain', 'network'] },
                { label: 'Kadar pertukaran', keys: ['rate', 'exchange_rate'] },
                { label: 'Status pesanan', keys: ['status_name', 'status', 'status_label'] },
                { label: 'Catatan', keys: ['remark', 'note', 'comment', 'reason'] },
            ],
        }
    },

    computed: {
        localUser() {
            return getItem('shopUserInfo') || {}
        },

        profileName() {
            return this.profile.login
                || this.profile.username
                || this.profile.email
                || this.localUser.login
                || this.localUser.username
                || this.localUser.email
                || 'Shop Demo Member'
        },

        profileId() {
            return this.profile.affiliate_id
                || this.profile.affiliateID
                || this.localUser.affiliate_id
                || this.localUser.affiliateID
                || '-'
        },

        activeMeta() {
            const map = {
                overview: ['MEMBER AREA', 'Papan pemuka', 'Ringkasan akaun dan aktiviti penting Shop Demo.'],
                wallet: ['WALLET', 'Dompet saya', 'Lihat sejarah wallet. Tekan icon tambah atau tolak untuk membuka form.'],
                orders: ['ORDER HISTORY', 'Pesanan saya', 'Semak status pesanan anda yang terdapat di sini.'],
                favorites: ['COLLECTION', 'Koleksi Produk', 'Produk yang anda simpan akan dipaparkan di sini.'],
                follows: ['MERCHANTS', 'Ikuti kedai', 'Kedai yang anda ikuti akan dipaparkan di sini.'],
                settings: ['ACCOUNT', 'Sediakan', 'Tetapkan kata laluan, alamat dan tindakan keluar.'],
            }
            const active = map[this.activeSection] || map.overview

            return {
                kicker: active[0],
                title: active[1],
                desc: active[2],
            }
        },

        quickCards() {
            return [
                { key: 'deposit', label: 'Teratas', value: 'History', icon: 'fa-solid fa-plus' },
                { key: 'withdraw', label: 'Pengeluaran', value: 'History', icon: 'fa-solid fa-minus' },
                { key: 'orders', label: 'Pesanan saya', value: this.orderCards.length ? this.orderCards.length : 'API', icon: 'fa-solid fa-truck-fast' },
                { key: 'favorites', label: 'Koleksi Produk', value: this.favoriteCards.length, icon: 'fa-regular fa-heart' },
                { key: 'follows', label: 'Ikuti kedai', value: this.followCards.length, icon: 'fa-solid fa-store' },
                { key: 'address', label: 'Alamat', value: this.addresses.length, icon: 'fa-solid fa-location-dot' },
            ]
        },

        activeWalletColumns() {
            if (this.walletMode === 'withdraw') {
                return this.withdrawColumns
            }

            return this.depositColumns
        },
    },

    watch: {
        '$route.path': {
            immediate: true,
            handler() {
                this.activeSection = this.sectionFromRoute()
                this.mobileProfileMenuCollapsed = this.activeSection !== 'overview'
                this.hydrateLocalProfile()
                this.loadPhonePrefixOptions()
                this.loadProfile()
                this.loadActiveSection()
                this.refreshOverview()
            },
        },
    },

    methods: {
        sectionFromRoute() {
            const path = this.$route.path

            if (path.includes('my_wallet')) return 'wallet'
            if (path.includes('my_order')) return 'orders'
            if (path.includes('my_product_collection')) return 'favorites'
            if (path.includes('my_follow_merchant')) return 'follows'
            if (path.includes('setting')) return 'settings'

            return 'overview'
        },

        routeForSection(section) {
            const map = {
                overview: '/profile',
                wallet: '/my_wallet',
                orders: '/my_order',
                favorites: '/my_product_collection',
                follows: '/my_follow_merchant',
                merchant: '/shop/merchant',
                credit: '/shop/credit',
                settings: '/setting',
            }

            return map[section] || '/profile'
        },

        loadPhonePrefixOptions() {
            getCommonProgress(this.language())
                .then((value) => {
                    const options = extractPhonePrefixOptions(value || {})

                    this.phonePrefixOptions = options

                    if (!options.some((item) => item.value === this.addressForm.phone_prefix)) {
                        this.addressForm.phone_prefix = options[0] ? options[0].value : '60'
                    }
                })
                .catch(() => {})
        },

        selectSection(section) {
            if (this.mobileProfileMenuCollapsed && section === this.activeSection) {
                this.mobileProfileMenuCollapsed = false
                return
            }

            const path = this.routeForSection(section)

            if (this.$route.path !== path) {
                this.mobileProfileMenuCollapsed = section !== 'overview'
                this.$router.push(path)
                return
            }

            this.activeSection = section
            this.mobileProfileMenuCollapsed = section !== 'overview'
            this.records = []
            this.loadActiveSection()
        },

        handleQuickCard(item) {
            if (!item) return

            this.overviewMode = item.key

            if (item.key === 'deposit' || item.key === 'withdraw') {
                this.loadWalletActivity(item.key)
                return
            }

            if (item.key === 'orders') {
                this.loadOrderActivity()
                return
            }

            if (item.key === 'favorites' || item.key === 'follows') {
                this.refreshActivity()
                return
            }

            if (item.key === 'address') {
                this.loadAddresses()
            }
        },

        hydrateLocalProfile() {
            if (!this.localUser) return

            this.profile = {
                ...this.profile,
                ...this.localUser,
                login: this.localUser.login || this.localUser.username || this.localUser.email || this.profile.login,
                affiliate_id: this.localUser.affiliate_id || this.localUser.affiliateID || this.profile.affiliate_id,
            }
        },

        loadProfile() {
            getAccountProfile({ action: '' }, this.language())
                .then((value) => {
                    if (!value || !value.valid || value.error) return

                    const data = value.data || {}
                    const detail = data.thisDetail || data.profile || data.user || data

                    this.profile = {
                        ...this.profile,
                        ...detail,
                    }
                })
                .catch(() => {})
        },

        loadActiveSection() {
            this.records = []

            if (this.activeSection === 'wallet') {
                this.showWalletHistory(this.walletMode)
            } else if (this.activeSection === 'orders') {
                this.loadOrders(this.orderTab)
            } else if (this.activeSection === 'favorites') {
                this.loadFavorites()
            } else if (this.activeSection === 'follows') {
                this.loadFollows()
            } else if (this.activeSection === 'settings') {
                getSecurityInfo({ action: '' }, this.language()).catch(() => {})
            }
        },

        refreshOverview() {
            Promise.all([
                getFavoriteRecords({ action: '' }, this.language()).catch(() => null),
                getFollowMerchantRecords({ action: '' }, this.language()).catch(() => null),
                getAddressInfo(this.emptyAddressPayload(), this.language()).catch(() => null),
                getOrderRecords({ action: '', code: '' }, this.language()).catch(() => null),
            ]).then((values) => {
                const favoriteValue = values[0]
                const followValue = values[1]
                const addressValue = values[2]
                const orderValue = values[3]

                if (favoriteValue && favoriteValue.valid && !favoriteValue.error) {
                    this.favoriteCards = this.extractList(favoriteValue.data).map((item) => this.normalizeFavorite(item))
                }

                if (followValue && followValue.valid && !followValue.error) {
                    this.followCards = this.extractList(followValue.data).map((item) => this.normalizeFollow(item))
                }

                if (addressValue && addressValue.valid && !addressValue.error) {
                    const data = addressValue.data || {}
                    this.addresses = data.addressList || data.address_list || this.extractList(data)
                    this.countryList = data.countryList || data.country_list || this.countryList
                }

                if (orderValue && orderValue.valid && !orderValue.error) {
                    this.orderCards = this.extractList(orderValue.data).map((item) => this.normalizeOrder(item))
                }

                this.refreshActivity()
            })
        },

        showWalletHistory(mode) {
            this.walletMode = mode
            this.loadWalletHistory(mode)
        },

        walletHistoryRequest(mode) {
            if (mode === 'withdraw') {
                return postShopApi('app/transaction/withdraw/ajaxTable', {
                    action: '',
                    loadMore: false,
                    lastID: '',
                    totalPage: '1',
                    limitPage: '1',
                    pagination: '1',
                }, this.language())
            }

            return getWalletRecords({
                action: '',
                loadMore: false,
                lastID: '',
                totalPage: '1',
                limitPage: '1',
                pagination: '1',
            }, this.language())
        },

        loadWalletHistory(mode) {
            this.loading = true

            this.walletHistoryRequest(mode)
                .then((value) => {
                    if (!value || !value.valid || value.error) {
                        this.records = []
                        return
                    }

                    this.records = this.extractList(value.data)
                })
                .catch(() => {
                    this.records = []
                })
                .finally(() => {
                    this.loading = false
                })
        },

        loadWalletActivity(mode) {
            this.loading = true

            this.walletHistoryRequest(mode)
                .then((value) => {
                    if (!value || !value.valid || value.error) {
                        this.activityList = []
                        return
                    }

                    const list = this.extractList(value.data)
                    this.activityList = list.slice(0, 6).map((item) => {
                        return {
                            icon: mode === 'deposit' ? 'fa-solid fa-plus' : 'fa-solid fa-minus',
                            title: item.order_no || item.code || item.created_at || 'Wallet record',
                            desc: 'Amount: ' + (item.amount || item.quantity || item.total || '0'),
                            status: item.status || item.status_name || '',
                            section: 'wallet',
                        }
                    })
                })
                .catch(() => {
                    this.activityList = []
                })
                .finally(() => {
                    this.loading = false
                })
        },

        loadOrders(tabKey) {
            this.orderTab = tabKey || 'all'

            const tab = this.orderTabs.find((item) => item.key === this.orderTab) || this.orderTabs[0]

            this.loading = true

            getOrderRecords({
                action: tab.action || '',
                code: tab.code || '',
            }, this.language())
                .then((value) => {
                    if (!value || !value.valid || value.error) {
                        this.records = []
                        this.orderCards = []
                        return
                    }

                    const list = this.extractList(value.data)
                    this.records = list
                    this.orderCards = list.map((item) => this.normalizeOrder(item))
                })
                .catch(() => {
                    this.records = []
                    this.orderCards = []
                })
                .finally(() => {
                    this.loading = false
                })
        },

        loadOrderActivity() {
            getOrderRecords({ action: '', code: '' }, this.language())
                .then((value) => {
                    if (!value || !value.valid || value.error) {
                        this.activityList = []
                        return
                    }

                    const list = this.extractList(value.data).map((item) => this.normalizeOrder(item))
                    this.orderCards = list
                    this.activityList = list.slice(0, 6).map((item) => {
                        return {
                            icon: 'fa-solid fa-box',
                            title: item.name,
                            desc: item.code || item.date || 'Pesanan saya',
                            status: item.status,
                            section: 'orders',
                        }
                    })
                })
                .catch(() => {
                    this.activityList = []
                })
        },

        loadFavorites() {
            this.loading = true

            getFavoriteRecords({ action: '' }, this.language())
                .then((value) => {
                    if (!value || !value.valid || value.error) {
                        this.favoriteCards = []
                        return
                    }

                    const list = this.extractList(value.data)
                    this.favoriteCards = list.map((item) => this.normalizeFavorite(item))
                    this.records = list
                    this.refreshActivity()
                })
                .catch(() => {
                    this.favoriteCards = []
                })
                .finally(() => {
                    this.loading = false
                })
        },

        loadFollows() {
            this.loading = true

            getFollowMerchantRecords({ action: '' }, this.language())
                .then((value) => {
                    if (!value || !value.valid || value.error) {
                        this.followCards = []
                        return
                    }

                    const list = this.extractList(value.data)
                    this.followCards = list.map((item) => this.normalizeFollow(item))
                    this.records = list
                    this.refreshActivity()
                })
                .catch(() => {
                    this.followCards = []
                })
                .finally(() => {
                    this.loading = false
                })
        },

        refreshActivity() {
            const list = []

            if (this.overviewMode === 'favorites') {
                for (let i = 0; i < this.favoriteCards.length && i < 6; i += 1) {
                    list.push({
                        icon: 'fa-solid fa-heart',
                        title: this.favoriteCards[i].name,
                        desc: 'Produk disimpan',
                        section: 'favorites',
                    })
                }
            } else if (this.overviewMode === 'follows') {
                for (let i = 0; i < this.followCards.length && i < 6; i += 1) {
                    list.push({
                        icon: 'fa-solid fa-store',
                        title: this.followCards[i].name,
                        desc: 'Kedai diikuti',
                        section: 'follows',
                    })
                }
            } else if (this.overviewMode === 'orders') {
                for (let i = 0; i < this.orderCards.length && i < 6; i += 1) {
                    list.push({
                        icon: 'fa-solid fa-box',
                        title: this.orderCards[i].name,
                        desc: this.orderCards[i].code || this.orderCards[i].date || 'Pesanan saya',
                        status: this.orderCards[i].status,
                        section: 'orders',
                    })
                }
            } else {
                if (this.orderCards.length) {
                    list.push({
                        icon: 'fa-solid fa-box',
                        title: this.orderCards[0].name,
                        desc: this.orderCards[0].status,
                        section: 'orders',
                    })
                }

                if (this.favoriteCards.length) {
                    list.push({
                        icon: 'fa-solid fa-heart',
                        title: 'Produk disimpan',
                        desc: this.favoriteCards[0].name,
                        section: 'favorites',
                    })
                }

                if (this.followCards.length) {
                    list.push({
                        icon: 'fa-solid fa-store',
                        title: 'Kedai diikuti',
                        desc: this.followCards[0].name,
                        section: 'follows',
                    })
                }
            }

            this.activityList = list
        },

        openActivityAll() {
            if (this.overviewMode === 'favorites') {
                this.selectSection('favorites')
                return
            }

            if (this.overviewMode === 'follows') {
                this.selectSection('follows')
                return
            }

            if (this.overviewMode === 'orders') {
                this.selectSection('orders')
                return
            }

            if (this.overviewMode === 'address') {
                this.selectSection('settings')
                this.openSetting('address')
                return
            }

            this.selectSection('wallet')
        },

        openActivityItem(item) {
            if (item && item.section) {
                this.selectSection(item.section)
            }
        },

        extractList(data = {}) {
            const nestedData = data.data || {}
            const current = data.current || {}
            const candidates = [
                data.dataList,
                data.list,
                data.records,
                data.rows,
                data.tableData,
                data.aaData,
                data.orderList,
                data.productList,
                data.merchantList,
                nestedData.dataList,
                nestedData.list,
                nestedData.records,
                nestedData.rows,
                current.data,
                current.dataList,
                current.list,
            ]

            for (let i = 0; i < candidates.length; i += 1) {
                if (Array.isArray(candidates[i])) {
                    return candidates[i]
                }
            }

            return this.findArray(data)
        },

        findArray(source, depth = 0) {
            if (!source || depth > 5) return []

            if (Array.isArray(source)) {
                return source
            }

            if (typeof source !== 'object') return []

            const values = Object.values(source)

            for (let i = 0; i < values.length; i += 1) {
                const list = this.findArray(values[i], depth + 1)

                if (list.length) return list
            }

            return []
        },

        normalizeFavorite(item = {}) {
            return {
                id: item.id || '',
                code: item.code || item.product_code || item.productCode || '',
                cartCode: item.cart_code || item.cartCode || item.default_code || '',
                name: item.name || item.product_name || item.productName || 'Produk',
                price: item.price || item.selling_price || item.product_price || '0.00',
                image: this.fullImage(item.cover_image || item.img_url || item.image_url || item.product_image || item.image || ''),
                cartLoading: false,
            }
        },

        normalizeFollow(item = {}) {
            return {
                id: item.id || '',
                code: item.code || item.shop_code || item.merchant_code || item.store_code || '',
                name: item.shop_name || item.name || item.merchant_name || 'Shop Demo Store',
                logo: this.fullImage(item.logo_img_url || item.logo_url || item.logo || item.img_url || ''),
                totalProduct: item.total_product || item.totalProduct || item.product_count || 0,
                sales: item.sales || item.total_sales || 0,
                rate: item.rate || item.positive_rate || 0,
            }
        },

        normalizeOrder(item = {}) {
            return {
                id: item.id || '',
                code: item.code || item.order_no || item.order_code || item.sn || '',
                name: item.product_name || item.name || item.title || item.order_name || 'Pesanan Shop Demo',
                date: item.created_at || item.date || '',
                status: item.status_name || item.status || item.order_status || 'Processing',
                image: this.fullImage(item.cover_image || item.img_url || item.image_url || item.product_image || item.image || ''),
            }
        },

        fullImage(url) {
            if (!url || typeof url !== 'string') return ''

            if (url.startsWith('http')) return url
            if (url.startsWith('/')) return `https://gallery.shopdemoai.xyz${url}`

            return `https://gallery.shopdemoai.xyz/${url}`
        },

        firstLetter(value) {
            const text = value || 'S'
            return text.slice(0, 1)
        },

        openProduct(code) {
            if (!code) return

            this.$router.push({
                name: 'ShopProductDetail',
                params: {
                    code,
                },
            })
        },

        openStore(code) {
            if (!code) return

            this.$router.push({
                name: 'ShopStore',
                params: {
                    code,
                },
            })
        },

        addProductToCart(item) {
            if (!this.requireLogin()) return

            if (!item || !item.code) {
                this.notify('Kod produk tidak tersedia', 'warning')
                return
            }

            item.cartLoading = true

            this.resolveCartProductCode(item)
                .then((cartCode) => {
                    if (!cartCode) {
                        this.notify('Kod cart produk tidak tersedia', 'warning')
                        return null
                    }

                    return addOrIncreaseCartItem({ code: cartCode, quantity: 1 }, this.language())
                })
                .then((value) => {
                    if (!value) return

                    if (value.valid === false || value.error) {
                        this.notify(this.extractMessage(value, 'Gagal tambah ke cart'), 'warning')
                        return
                    }

                    this.notify('Berjaya tambah ke cart')
                    window.dispatchEvent(new CustomEvent('shop-cart-refresh'))
                })
                .catch(() => {
                    this.notify('Gagal tambah ke cart', 'warning')
                })
                .finally(() => {
                    item.cartLoading = false
                })
        },

        resolveCartProductCode(item) {
            if (item.cartCode && item.cartCode.indexOf('MP') === 0) {
                return Promise.resolve(item.cartCode)
            }

            return getProductDetail(item.code, this.language())
                .then((value) => {
                    const code = this.extractCartCode(value)

                    if (code) {
                        item.cartCode = code
                    }

                    return code
                })
        },

        extractCartCode(value) {
            if (!value || !value.valid || value.error) {
                return ''
            }

            const data = value.data || {}
            const detail = data.thisDetail || data.shop_detail || data.product || data
            const direct = [
                detail.default,
                detail.variation,
                detail.variation_detail,
                detail.product,
                detail,
            ]

            for (let i = 0; i < direct.length; i += 1) {
                const item = direct[i]

                if (item && item.code && typeof item.code === 'string' && item.code.indexOf('MP') === 0) {
                    return item.code
                }
            }

            return this.findMPCode(detail)
        },

        findMPCode(source, depth = 0) {
            if (!source || depth > 6) return ''

            if (typeof source === 'string') {
                return source.indexOf('MP') === 0 ? source : ''
            }

            if (Array.isArray(source)) {
                for (let i = 0; i < source.length; i += 1) {
                    const code = this.findMPCode(source[i], depth + 1)

                    if (code) return code
                }

                return ''
            }

            if (typeof source !== 'object') return ''

            if (source.code && typeof source.code === 'string' && source.code.indexOf('MP') === 0) {
                return source.code
            }

            const values = Object.values(source)

            for (let i = 0; i < values.length; i += 1) {
                const code = this.findMPCode(values[i], depth + 1)

                if (code) return code
            }

            return ''
        },

        removeFavorite(item) {
            if (!this.requireLogin()) return

            if (!item || !item.code) return

            submitProductFavorite({ code: item.code }, this.language())
                .then((value) => {
                    if (!value || value.valid === false || value.error) {
                        this.notify(this.extractMessage(value, 'Gagal kemas kini koleksi'), 'warning')
                        return
                    }

                    this.notify('Koleksi produk dikemas kini')
                    this.loadFavorites()
                    this.refreshOverview()
                })
                .catch(() => {
                    this.notify('Gagal kemas kini koleksi', 'warning')
                })
        },

        removeFollow(item) {
            if (!item || !item.code) return

            submitMerchantFollow({ code: item.code }, this.language())
                .then((value) => {
                    if (!value || value.valid === false || value.error) {
                        this.notify(this.extractMessage(value, 'Gagal kemas kini kedai'), 'warning')
                        return
                    }

                    this.notify('Ikuti kedai dikemas kini')
                    this.loadFollows()
                    this.refreshOverview()
                })
                .catch(() => {
                    this.notify('Gagal kemas kini kedai', 'warning')
                })
        },

        requireLogin() {
            if (getItem('authSignToken')) return true

            if (typeof localStorage !== 'undefined' && localStorage.getItem('template_authSignToken')) {
                return true
            }

            window.dispatchEvent(new CustomEvent('shop-login-required'))
            return false
        },

        openWalletForm(mode) {
            this.walletMode = mode

            if (mode === 'withdraw') {
                this.modalMode = 'withdrawForm'
                getWithdrawRequest({ action: '' }, this.language()).catch(() => {})
                return
            }

            this.modalMode = 'depositForm'
            getDepositRequest({ qrcode: '1' }, this.language())
                .then((value) => {
                    this.applyDepositDetail(value)
                })
                .catch(() => {})
        },

        applyDepositDetail(value) {
            if (!value || !value.valid || value.error) return

            const data = value.data || {}
            const detail = data.thisDetail || data.detail || data

            this.depositForm.currency = detail.currency || detail.coin || detail.currency_name || this.depositForm.currency
            this.depositForm.chain = detail.protocol || detail.chain || detail.blockchain || detail.network || this.depositForm.chain
            this.depositForm.address = detail.address || detail.wallet_address || detail.deposit_address || detail.recharge_address || this.depositForm.address
            this.depositForm.rate = detail.rate || detail.exchange_rate || this.depositForm.rate
            this.depositForm.qrImage = detail.qrcode || detail.qr_code || detail.qr_img || detail.qr_image || this.depositForm.qrImage

            this.updateDepositExpected()
        },

        updateDepositExpected() {
            const amount = Number(this.depositForm.amount || 0)
            const rate = Number(this.depositForm.rate || 1)

            if (!amount) {
                this.depositForm.expectedAmount = ''
                return
            }

            this.depositForm.expectedAmount = (amount * rate).toFixed(8)
        },

        handleDepositReceipt(event) {
            const files = event.target.files || []
            this.depositForm.receipt = files[0] || null
        },

        submitDepositForm() {
            this.notify('Teratas form sudah siap. Submit API belum diberikan.')
            this.closeModal()
        },

        submitWithdrawForm() {
            this.notify('Pengeluaran form sudah siap. Submit API belum diberikan.')
            this.closeModal()
        },

        openSetting(mode) {
            this.settingMode = mode

            if (mode === 'address') {
                this.loadAddresses()
            }
        },

        closeSetting() {
            this.settingMode = ''
        },

        openPasswordModal(mode) {
            this.modalMode = mode
            getSecurityInfo({ action: '' }, this.language()).catch(() => {})
        },

        closeModal() {
            this.modalMode = ''
            this.editingAddress = null
            this.pendingAddress = null
        },

        emptyAddressPayload() {
            return {
                name: '',
                phone_prefix: '',
                phone_mobile: '',
                email: '',
                country_id: '',
                address: '',
                is_default: false,
            }
        },

        loadAddresses() {
            getAddressInfo(this.emptyAddressPayload(), this.language())
                .then((value) => {
                    if (!value || !value.valid || value.error) return

                    const data = value.data || {}
                    this.addresses = data.addressList || data.address_list || this.extractList(data)
                    this.countryList = data.countryList || data.country_list || []
                })
                .catch(() => {})
        },

        startAddAddress() {
            this.editingAddress = null
            this.addressForm = emptyAddressForm()
            this.modalMode = 'addressForm'

            if (!this.countryList.length) {
                this.loadAddresses()
            }
        },

        startEditAddress(address) {
            this.editingAddress = address
            this.addressForm = {
                id: address.id || '',
                code: address.code || '',
                name: address.name || '',
                phone_prefix: address.phone_prefix || '60',
                phone_mobile: address.phone_mobile || '',
                email: address.email || '',
                country_id: address.country_id || '',
                country: address.country || '',
                address: address.address || '',
                is_default: !!address.is_default,
            }
            this.modalMode = 'addressForm'
        },

        confirmDeleteAddress(address) {
            this.pendingAddress = address
            this.modalMode = 'deleteAddress'
        },

        submitAddress() {
            const payload = this.cleanAddressPayload()

            if (this.editingAddress) {
                postShopApi('app/account/address/DBedit', payload, this.language(), { deposit_img: '' })
                    .then(this.afterAddressSubmit)
                    .catch(() => {
                        this.notify('Alamat gagal dihantar', 'warning')
                    })
                return
            }

            addAddress(payload, this.language())
                .then(this.afterAddressSubmit)
                .catch(() => {
                    this.notify('Alamat gagal dihantar', 'warning')
                })
        },

        afterAddressSubmit(value) {
            if (!value || value.valid === false || value.error) {
                this.notify(this.extractMessage(value, 'Alamat gagal dihantar'), 'warning')
                return
            }

            this.notify(this.extractMessage(value, 'Alamat dihantar'))
            this.closeModal()
            this.loadAddresses()
            this.refreshOverview()
        },

        setDefaultAddressAction(address) {
            if (!address) return

            postShopApi('app/account/address/DBdefault', this.addressActionPayload(address), this.language(), { deposit_img: '' })
                .then((value) => {
                    if (!value || value.valid === false || value.error) {
                        this.notify(this.extractMessage(value, 'Gagal tetapkan default'), 'warning')
                        return
                    }

                    this.notify(this.extractMessage(value, 'Berjaya dikemaskini'))
                    this.loadAddresses()
                    this.refreshOverview()
                })
                .catch(() => {
                    this.notify('Gagal tetapkan default', 'warning')
                })
        },

        deleteAddressAction() {
            if (!this.pendingAddress) return

            postShopApi('app/account/address/DBdelete', this.addressActionPayload(this.pendingAddress), this.language(), { deposit_img: '' })
                .then((value) => {
                    if (!value || value.valid === false || value.error) {
                        this.notify(this.extractMessage(value, 'Gagal padam alamat'), 'warning')
                        return
                    }

                    this.notify(this.extractMessage(value, 'Alamat dipadam'))
                    this.closeModal()
                    this.loadAddresses()
                    this.refreshOverview()
                })
                .catch(() => {
                    this.notify('Gagal padam alamat', 'warning')
                })
        },

        addressActionPayload(address) {
            return {
                id: address.id || '',
                code: address.code || '',
                name: '',
                phone_prefix: '',
                phone_mobile: '',
                country_id: '',
                address: '',
                email: '',
                is_default: false,
                country: address.country || '',
            }
        },

        cleanAddressPayload() {
            return {
                id: this.addressForm.id || '',
                code: this.addressForm.code || '',
                name: this.addressForm.name || '',
                phone_prefix: this.addressForm.phone_prefix || '',
                phone_mobile: this.addressForm.phone_mobile || '',
                email: this.addressForm.email || '',
                country_id: this.addressForm.country_id || '',
                country: this.addressForm.country || '',
                address: this.addressForm.address || '',
                is_default: !!this.addressForm.is_default,
            }
        },

        submitLoginPassword() {
            updateLoginPassword(this.passwordForm, this.language())
                .then((value) => {
                    if (!value || value.valid === false || value.error) {
                        this.notify(this.extractMessage(value, 'Kata laluan gagal dikemas kini'), 'warning')
                        return
                    }

                    this.notify(this.extractMessage(value, 'Berjaya dikemaskini'))
                    this.passwordForm = {
                        current_password: '',
                        new_password: '',
                        confirm_new_password: '',
                    }
                    this.closeModal()
                })
                .catch(() => {
                    this.notify('Kata laluan gagal dikemas kini', 'warning')
                })
        },

        submitSecurityPassword() {
            updateSecurityPassword(this.securityForm, this.language())
                .then((value) => {
                    if (!value || value.valid === false || value.error) {
                        this.notify(this.extractMessage(value, 'Kata laluan transaksi gagal dikemas kini'), 'warning')
                        return
                    }

                    this.notify(this.extractMessage(value, 'Berjaya dikemaskini'))
                    this.securityForm = {
                        security: '',
                        new_security_password: '',
                        confirm_new_security_password: '',
                    }
                    this.closeModal()
                })
                .catch(() => {
                    this.notify('Kata laluan transaksi gagal dikemas kini', 'warning')
                })
        },

        confirmLogout() {
            this.modalMode = 'logout'
        },

        doLogout() {
            removeItem('authSignToken')
            removeItem('shopUserInfo')
            removeItem('tokenExpire')
            this.$router.push('/shop?refresh=yes')
        },

        extractMessage(value, fallback) {
            if (!value) return fallback

            const data = value.data || {}
            const returnMsg = data.returnMsg || value.returnMsg

            if (Array.isArray(returnMsg) && returnMsg.length) {
                return returnMsg[0]
            }

            if (typeof returnMsg === 'string' && returnMsg) {
                return returnMsg
            }

            if (data.returnMsg) return data.returnMsg
            if (data.message) return data.message
            if (data.error) return data.error
            if (value.message) return value.message
            if (value.error) return value.error

            return fallback
        },

        currency(value) {
            const number = Number(value || 0)

            return Number.isNaN(number) ? '0.00' : number.toFixed(2)
        },

        language() {
            if (this.$i18n && this.$i18n.locale) {
                return this.$i18n.locale
            }

            return 'ms'
        },

        notify(message, type = 'success') {
            if (this.$message) {
                this.$message({
                    message,
                    type,
                    duration: 1500,
                })
            }
        },
    },
}
</script>
