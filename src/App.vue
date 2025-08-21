<script setup lang="ts">
import { ref, onMounted } from 'vue';

import ToastUI from './components/ToastUI.vue';
import ProductCard, { type Product } from './components/ProductCard.vue';
import CartUI from './components/CartUI.vue';

const products = ref<Product[]>([])
const cartItems = ref([
  {
    id: 1,
    name: "時尚藍牙耳機",
    price: 7990,
    quantity: 1
  }
]);

onMounted(() => {
  products.value = [
    {
      id: 1,
      name: "耳罩式藍牙耳機",
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&amp;w=2065&amp;auto=format&amp;fit=crop&amp;ixlib=rb-4.1.0&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      features: "舒適配戴，支援降噪技術",
      price: 2400
    },
    {
      id: 2,
      name: "耳罩式彩虹耳機",
      image: "https://images.unsplash.com/photo-1723924995430-b74c76bbcdfd?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      features: "舒適配戴，支援降噪技術",
      price: 1380
    },
    {
      id: 3,
      name: "時尚藍牙耳機",
      image: "https://images.unsplash.com/photo-1636100007422-4d77bdd15a6b?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      features: "舒適配戴，支援降噪技術",
      price: 7990
    },
    {
      id: 4,
      name: "機械式鍵盤",
      image: "https://images.unsplash.com/photo-1626958390898-162d3577f293?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      features: "紅軸機械鍵盤，打字手感極佳",
      price: 1890
    },
    {
      id: 5,
      name: "無線滑鼠",
      image: "https://images.unsplash.com/photo-1707592691247-5c3a1c7ba0e3?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      features: "靜音按鍵設計，長效電池",
      price: 890
    }
  ]
})
</script>

<template>
  <div id="app" class="container py-6 mx-auto px-3">
    <div class="grid md:grid-cols-[2fr_1fr] gap-6">
      <div>
        <h2 class="mb-4">商品列表</h2>
        <div class="grid md:grid-cols-3 mb-4 gap-4 justify-between">
          <div v-for="product in products" :key="product.id">
            <ProductCard
              :id="product.id"
              :name="product.name"
              :image="product.image"
              :features="product.features"
              :price="product.price"
            />
          </div>
        </div>
      </div>

      <div>
        <h2 class="mb-4">購物車</h2>
        <CartUI :cart-items="cartItems" />
      </div>
    </div>

    <ToastUI />
  </div>
</template>

<style scoped></style>
