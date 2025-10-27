<!-- components/LanguageSwitcher.vue -->
<template>
  <select v-model="locale" class="border rounded px-2 py-1">
    <option v-for="loc in availableLocales" :key="loc.code" :value="loc.code">
      {{ loc.name }}
    </option>
  </select>
</template>

<script setup>
const { locale, locales } = useI18n();
const availableLocales = computed(() => {
  return locales.value;
});
</script>