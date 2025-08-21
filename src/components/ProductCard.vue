<script setup lang="ts">
export type Product = {
  id: number;
  name: string;
  image: string;
  features: string;
  price: number;
}

const { name, image, features, price } = defineProps<Product>();
</script>

<template>
  <div class="card h-full">
    <img :src="image" class="card-img-top">
    <div class="card-body">
      <h5 class="mb-2">{{ name }}</h5>
      <p class="mb-4">{{ features }}</p>
      <p class="font-bold text-blue-600 mb-4">${{ price }}</p>
      <button class="btn w-full text-white bg-green-700 border-green-700"> 加入購物車 </button>
    </div>
  </div>
</template>
