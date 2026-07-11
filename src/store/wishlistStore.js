import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import toast from 'react-hot-toast'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      wishlist: [],
      
      toggleWishlist: (product) => {
        const wishlist = get().wishlist
        const exists = wishlist.find(item => item.id === product.id)
        
        if (exists) {
          set({ wishlist: wishlist.filter(item => item.id !== product.id) })
          toast.success('Removed from wishlist')
        } else {
          set({ wishlist: [...wishlist, product] })
          toast.success('Added to wishlist')
        }
      },
      
      isInWishlist: (productId) => {
        return get().wishlist.some(item => item.id === productId)
      }
    }),
    {
      name: 'woodcraft-wishlist-storage',
    }
  )
)
