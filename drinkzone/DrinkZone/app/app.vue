<!-- app.vue -->
<template>
  <div>
    <!-- Header (kelajakda komponentga olinadi) -->
    <header class="bg-white shadow-md p-4 flex justify-between items-center">
      <NuxtLink to="/" class="text-2xl font-bold text-green-600">DrinkZone</NuxtLink>
      <nav class="flex gap-4 items-center">
        <NuxtLink to="/catalog">{{ $t('catalog') }}</NuxtLink>
        <NuxtLink to="/partners">{{ $t('partners') }}</NuxtLink>
        <NuxtLink to="/contact">{{ $t('contact') }}</NuxtLink>
        <NuxtLink to="/cart" class="relative">
          🛒 <span class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{{ cartStore.itemCount }}</span>
        </NuxtLink>
        <LanguageSwitcher />
        <NuxtLink to="/profile">👤</NuxtLink>
      </nav>
    </header>

    <!-- Sahifalar kontenti -->
    <main class="p-6">
      <NuxtPage />
    </main>

    <!-- Footer -->
    <footer class="text-center p-4 bg-gray-100 mt-8">
      <p>DrinkZone &copy; {{ new Date().getFullYear() }}</p>
    </footer>
  </div>
</template>

<script setup>
import { useCartStore } from '~/store/cart';
const cartStore = useCartStore();
</script>