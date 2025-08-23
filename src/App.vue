<script setup lang="ts">
import { ref, provide, onMounted } from 'vue';

import ToastComponent from './components/ToastComponent.vue';
import ProductCard, { type ProductCardType } from './components/ProductCard.vue';
import CartItem, { type CartItemType } from './components/CartItem.vue';

type Toast = {
	id: number;
	message: string;
};

const products = ref<ProductCardType[]>([]);
const cartItems = ref<CartItemType[]>([]);
const toasts = ref<Toast[]>([]);

const addToCart = (item: CartItemType) => {
	const existingItem = cartItems.value.find((i) => i.id === item.id);

	if (existingItem) {
		existingItem.quantity += 1;
	} else {
		cartItems.value.push({
			...item,
			quantity: 1,
		});
	}
};

const removeFromCart = (id: number) => {
	cartItems.value = cartItems.value.filter((item) => item.id !== id);
};

const addToToasts = (message: string): void => {
	const id = Date.now();
	toasts.value.push({ id, message });

	setTimeout(() => {
		toasts.value = toasts.value.filter((toast) => toast.id !== id);
	}, 10000);
};

const cancelToast = (id: number): void => {
	toasts.value = toasts.value.filter((toast) => toast.id !== id);
};

provide('toasts', toasts);
provide('addToToasts', addToToasts);
provide('cancelToast', cancelToast);

onMounted(() => {
	products.value = [
		{
			id: 1,
			name: '耳罩式藍牙耳機',
			image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&amp;w=2065&amp;auto=format&amp;fit=crop&amp;ixlib=rb-4.1.0&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
			features: '舒適配戴，支援降噪技術',
			price: 2400,
		},
		{
			id: 2,
			name: '耳罩式彩虹耳機',
			image: 'https://images.unsplash.com/photo-1723924995430-b74c76bbcdfd?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
			features: '舒適配戴，支援降噪技術',
			price: 1380,
		},
		{
			id: 3,
			name: '時尚藍牙耳機',
			image: 'https://images.unsplash.com/photo-1636100007422-4d77bdd15a6b?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
			features: '舒適配戴，支援降噪技術',
			price: 7990,
		},
		{
			id: 4,
			name: '機械式鍵盤',
			image: 'https://images.unsplash.com/photo-1626958390898-162d3577f293?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
			features: '紅軸機械鍵盤，打字手感極佳',
			price: 1890,
		},
		{
			id: 5,
			name: '無線滑鼠',
			image: 'https://images.unsplash.com/photo-1707592691247-5c3a1c7ba0e3?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
			features: '靜音按鍵設計，長效電池',
			price: 890,
		},
	];
});
</script>

<template>
	<div id="app" class="container py-6 mx-auto px-3">
		<div class="grid md:grid-cols-[2fr_1fr] gap-6">
			<div>
				<h2 class="mb-4">商品列表</h2>
				<div class="grid md:grid-cols-3 mb-4 gap-4 justify-between">
					<template v-for="{ id, name, image, features, price } in products" :key="id">
						<ProductCard
							:id="id"
							:name="name"
							:image="image"
							:features="features"
							:price="price"
							@add-to-cart="addToCart"
						/>
					</template>
				</div>
			</div>

			<div>
				<h2 class="mb-4">購物車</h2>
				<ul
					class="list-group mb-4"
					v-for="{ id, name, price, quantity } in cartItems"
					:key="id"
				>
					<CartItem
						:id="id"
						:name="name"
						:price="price"
						:quantity="quantity"
						@remove-from-cart="removeFromCart"
					/>
				</ul>
			</div>
		</div>

		<ToastComponent />
	</div>
</template>

<style scoped></style>
