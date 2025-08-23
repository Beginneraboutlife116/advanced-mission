<script setup lang="ts">
import { ref, inject } from 'vue';

export type CartItemType = {
	id: number;
	name: string;
	price: number;
	quantity: number;
};

const { id, name, price, quantity } = defineProps<CartItemType>();
const emit = defineEmits(['remove-from-cart']);

const addToToasts = inject<(message: string) => void>('addToToasts');

const isRemoving = ref(false);

const removeFromCart = (id: number) => {
	isRemoving.value = true;

	setTimeout(() => {
		emit('remove-from-cart', id);
		isRemoving.value = false;

		if (addToToasts) {
			addToToasts(`${name} 已從購物車移除`);
		}
	}, 250);
};
</script>

<template>
	<li class="list-group-item flex justify-between items-center">
		<div>
			<h6>{{ name }}</h6>
			<small class="text-stone-500">數量：{{ quantity }}</small>
		</div>
		<div>
			<span class="text-stone-500">${{ price * quantity }}</span>
			<button
				class="btn btn-sm bg-transparent text-red-600 border-red-600 ms-2"
				:disabled="isRemoving"
				@click="removeFromCart(id)"
			>
				移除
			</button>
		</div>
	</li>
</template>
