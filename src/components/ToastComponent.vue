<script setup lang="ts">
import { useToastStore } from '../stores/toast';

const toastStore = useToastStore();
const { cancelAction } = toastStore;
</script>

<template>
	<div class="fixed top-0 end-0 p-4 z-1050">
		<div
			class="toast items-center text-white bg-green-700 mb-4"
			v-for="{ id, message } in toastStore.toastState"
			:key="id"
		>
			<div class="flex">
				<div class="toast-body">{{ message }}</div>
				<button
					type="button"
					class="btn border-none me-2 ms-auto text-lg"
					@click="cancelAction(id)"
				>
					×
				</button>
			</div>
		</div>
	</div>
</template>
