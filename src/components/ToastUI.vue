<script setup lang="ts">
import { ref } from 'vue';

const showToast = ref(false);
</script>

<template>
  <div class="fixed top-0 end-0 p-4 z-1050">
      <div v-show="showToast" class="toast items-center text-white bg-green-700">
        <div class="flex">
          <div class="toast-body">這是通知訊息</div>
          <button type="button" class="btn border-none me-2 ms-auto text-lg">&#9932;</button>
        </div>
      </div>
    </div>
</template>
