<template>
  <div>
    <h1>Kirish</h1>
    <form @submit.prevent="handleLogin">
      <input type="email" v-model="email" placeholder="Email" />
      <input type="password" v-model="password" placeholder="Parol" />
      <button type="submit">Kirish</button>
      <p v-if="error">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
const email = ref('');
const password = ref('');
const error = ref(null);
const { signIn } = useAuth();
const router = useRouter();

const handleLogin = async () => {
  try {
    await signIn(email.value, password.value);
    router.push('/profile');
  } catch (e) {
    error.value = e.message;
  }
};
</script>