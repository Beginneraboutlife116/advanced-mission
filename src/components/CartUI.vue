<script setup lang="ts">
export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const { cartItems } = defineProps<{
  cartItems: CartItem[];
}>();
</script>

<template>
  <ul class="list-group mb-4" v-for="item in cartItems" :key="item.id">
    <li class="list-group-item flex justify-between items-center">
      <div>
        <h6>{{ item.name }}</h6>
        <small class="text-stone-500">數量：{{ item.quantity }}</small>
      </div>
      <div>
        <span class="text-stone-500">${{ item.price }}</span>
        <button class="btn btn-sm bg-transparent text-red-600 border-red-600 ms-2"> 移除 </button>
      </div>
    </li>
  </ul>
</template>
