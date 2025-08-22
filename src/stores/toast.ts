import { ref } from 'vue';
import { defineStore } from 'pinia';

type ToastStateType = {
	id: number;
	message: string;
	type: (typeof ToastType)[keyof typeof ToastType];
};

const ToastType = {
	SUCCESS: 'success',
	ERROR: 'error',
};

const useToastStore = defineStore('toast', () => {
	const toastState = ref<ToastStateType[]>([]);
	let count = 0;

	const showAction = ({ message, type = ToastType.SUCCESS }: Omit<ToastStateType, 'id'>) => {
		const id = count++;
		toastState.value.push({ id, message, type });

		setTimeout(() => {
			toastState.value = toastState.value.filter((toast) => toast.id !== id);
		}, 3000);
	};

	const cancelAction = (id: number) => {
		const restToasts = toastState.value.filter((toast) => toast.id !== id);
		toastState.value = restToasts;
	};

	return { toastState, showAction, cancelAction };
});

export { ToastType, useToastStore };
