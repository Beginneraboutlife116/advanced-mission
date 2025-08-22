<script setup lang="ts">
import { ref } from 'vue';
import { useToastStore, ToastType } from '../stores/toast';

export type ProductCardType = {
	id: number;
	name: string;
	image: string;
	features: string;
	price: number;
};

const { id, name, image, features, price } = defineProps<ProductCardType>();
const emit = defineEmits(['add-to-cart']);

const { showAction } = useToastStore();

const isAdding = ref(false);

const addToCart = () => {
	isAdding.value = true;

	setTimeout(() => {
		emit('add-to-cart', { id, name, price });
		isAdding.value = false;
		showAction({
			message: `${name} 已加入購物車`,
			type: ToastType.SUCCESS,
		});
	}, 250);
};
</script>

<template>
	<div class="card h-full">
		<img :src="image" class="card-img-top" />
		<div class="card-body">
			<h5 class="mb-2">{{ name }}</h5>
			<p class="mb-4">{{ features }}</p>
			<p class="font-bold text-blue-600 mb-4">${{ price }}</p>
			<button
				class="btn w-full text-white bg-green-700 border-green-700"
				:disabled="isAdding"
				@click="addToCart"
			>
				加入購物車
			</button>
		</div>
	</div>
</template>
