<!-- pages/profile.vue -->
<template>
  <div>
    <h2>Mening profilim</h2>
    <p>Email: {{ userStore.user?.email }}</p>
    <button @click="handleLogout" class="bg-red-500 text-white py-2 px-4 rounded">Chiqish</button>

    <h3 class="text-2xl font-bold mt-8 mb-4">Buyurtmalarim tarixi</h3>
    <div v-if="orders.length > 0" class="space-y-4">
      <div v-for="order in orders" :key="order.id" class="p-4 border rounded-lg shadow-sm">
        <div class="flex justify-between items-center">
          <div>
            <p class="font-bold">Buyurtma #{{ order.id.substring(0, 8) }}</p>
            <p class="text-sm text-gray-600">Sana: {{ order.createdAt }}</p>
          </div>
          <div class="text-right">
            <p class="font-semibold">{{ order.totalAmount }} so'm</p>
            <span :class="getStatusClass(order.status)" class="text-sm font-medium px-2 py-1 rounded-full">
              {{ order.status }}
            </span>
          </div>
        </div>
      </div>
    </div>
    <div v-else>
      <p>Siz hali buyurtma bermagansiz.</p>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '~/store/user';
import { useOrders } from '~/composables/useOrders';
import { useAuth } from '~/composables/useAuth';

definePageMeta({ middleware: 'auth' });

const userStore = useUserStore();
const { fetchUserOrders } = useOrders();
const { signOut } = useAuth();
const router = useRouter();

const orders = ref([]);

onMounted(async () => {
    orders.value = await fetchUserOrders();
});

const handleLogout = async () => {
    await signOut();
    router.push('/');
};

// Statusga qarab class berish uchun funksiya
const getStatusClass = (status) => {
    if (status === 'Qabul qilindi') return 'bg-blue-100 text-blue-800';
    if (status === 'Yetkazilmoqda') return 'bg-yellow-100 text-yellow-800';
    if (status === 'Yakunlandi') return 'bg-green-100 text-green-800';
    if (status === 'Bekor qilindi') return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
};
</script>