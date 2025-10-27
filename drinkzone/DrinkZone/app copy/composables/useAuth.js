// composables/useAuth.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth';

export const useAuth = () => {
  const { $auth } = useNuxtApp();
  const userStore = useUserStore();

  // Foydalanuvchi holatini tekshirib turish
  onAuthStateChanged($auth, (user) => {
    userStore.setUser(user);
  });

  const signUp = async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword($auth, email, password);
      return userCredential.user;
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const signIn = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword($auth, email, password);
      return userCredential.user;
    } catch (error) {
      throw new Error(error.message);
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut($auth);
    } catch (error) {
      throw new Error(error.message);
    }
  };

  return { signUp, signIn, signOut };
};