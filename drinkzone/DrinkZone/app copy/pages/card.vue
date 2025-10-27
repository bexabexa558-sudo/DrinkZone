<!-- pages/cart.vue -->
<template>
  <div class="max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">Mening savatcham</h1>
    
    <div v-if="cartStore.items.length === 0" class="text-center text-gray-500">
      <p>Savatchangiz bo'sh.</p>
      <NuxtLink to="/catalog" class="text-green-600 hover:underline">Katalogga o'tish</NuxtLink>
    </div>

    <div v-else>
      <!-- Savatchadagi mahsulotlar ro'yxati... -->
      <div v-for="item in cartStore.items" :key="item.id" class="flex justify-between items-center border-b py-4">
        <span>{{ item.name }} (x{{ item.quantity }})</span>
        <span>{{ item.price * item.quantity }} so'm</span>
      </div>

      <div class="mt-6 text-right">
        <p class="text-xl font-bold">Jami: {{ cartStore.totalPrice }} so'm</p>
        
        <button 
          @click="handlePlaceOrder" 
          :disabled="isLoading"
          class="mt-4 bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400">
          {{ isLoading ? 'Yuborilmoqda...' : 'Buyurtmani tasdiqlash' }}
        </button>
        <p v-if="error" class="text-red-500 mt-2">{{ error }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '~/store/cart';
import { useOrders } from '~/composables/useOrders';

const cartStore = useCartStore();
const { placeOrder } = useOrders();
const router = useRouter();
const isLoading = ref(false);
const error = ref(null);

const handlePlaceOrder = async () => {
    isLoading.value = true;
    error.value = null;
    try {
        await placeOrder();
        alert("Rahmat! Buyurtmangiz muvaffaqiyatli qabul qilindi.");
        router.push('/profile');
    } catch (e) {
        error.value = e.message;
    } finally {
        isLoading.value = false;
    }
};

// Agar foydalanuvchi tizimga kirmagan bo'lsa, uni login sahifasiga yo'naltirish
definePageMeta({
    middleware: 'auth' // Savatcha uchun ham auth middleware'ni yoqish yaxshi g'oya
});
</script>