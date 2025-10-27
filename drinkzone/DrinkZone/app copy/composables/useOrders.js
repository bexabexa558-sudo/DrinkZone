// composables/useOrders.js
import { collection, addDoc, serverTimestamp, query, where, getDocs, orderBy } from 'firebase/firestore';
import { useUserStore } from '~/store/user';
import { useCartStore } from '~/store/cart';

export const useOrders = () => {
    const { $firestore } = useNuxtApp();
    const userStore = useUserStore();
    const cartStore = useCartStore();

    /**
     * Yangi buyurtmani Firestore'ga saqlash
     */
    const placeOrder = async () => {
        if (!userStore.isLoggedIn) {
            alert("Buyurtma berish uchun tizimga kiring!");
            throw new Error("Foydalanuvchi avtorizatsiyadan o'tmagan.");
        }

        if (cartStore.items.length === 0) {
            throw new Error("Savatcha bo'sh!");
        }

        try {
            const docRef = await addDoc(collection($firestore, 'orders'), {
                userId: userStore.user.uid,
                customerEmail: userStore.user.email,
                items: cartStore.items,
                totalAmount: cartStore.totalPrice,
                status: 'Qabul qilindi', // Boshlang'ich status
                paymentMethod: 'Yetkazib berishda to\'lov', // To'lov turi
                createdAt: serverTimestamp() // Buyurtma vaqti
            });
            
            // Buyurtma muvaffaqiyatli yaratilgach, savatchani tozalash
            cartStore.clearCart();

            return docRef.id; // Yaratilgan buyurtma ID'sini qaytarish
        } catch (e) {
            console.error("Buyurtma yaratishda xatolik: ", e);
            throw e;
        }
    };

    /**
     * Foydalanuvchining barcha buyurtmalarini olish
     */
    const fetchUserOrders = async () => {
        if (!userStore.isLoggedIn) return [];

        const q = query(
            collection($firestore, "orders"), 
            where("userId", "==", userStore.user.uid),
            orderBy("createdAt", "desc") // Eng yangilari birinchi
        );
            
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ 
            id: doc.id, 
            ...doc.data(),
            // Vaqtni o'qiladigan formatga o'tkazish
            createdAt: doc.data().createdAt?.toDate().toLocaleDateString() 
        }));
    };

    return {
        placeOrder,
        fetchUserOrders
    };
};