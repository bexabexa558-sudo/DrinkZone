// store/user.js
import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null, // { uid, email, displayName }
    isLoggedIn: false,
  }),
  actions: {
    setUser(userData) {
      if (userData) {
        this.user = {
          uid: userData.uid,
          email: userData.email,
          displayName: userData.displayName,
        };
        this.isLoggedIn = true;
      } else {
        this.user = null;
        this.isLoggedIn = false;
      }
    },
  },
});