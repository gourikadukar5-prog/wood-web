import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import toast from 'react-hot-toast'

export const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      
      addToCart: (product, quantity = 1) => {
        const cart = get().cart
        const existingItem = cart.find(item => item.id === product.id)
        
        if (existingItem) {
          set({
            cart: cart.map(item => 
              item.id === product.id 
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          })
          toast.success(`Increased quantity of ${product.title}`)
        } else {
          set({ cart: [...cart, { ...product, quantity }] })
          toast.success(`${product.title} added to cart!`)
        }
      },
      
      removeFromCart: (productId) => {
        set({ cart: get().cart.filter(item => item.id !== productId) })
        toast.success('Item removed from cart')
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity < 1) return
        set({
          cart: get().cart.map(item => 
            item.id === productId ? { ...item, quantity } : item
          )
        })
      },
      
      clearCart: () => set({ cart: [] }),
      
      getCartTotal: () => {
        return get().cart.reduce((total, item) => {
          const price = item.discount > 0 ? item.price * (1 - item.discount / 100) : item.price
          return total + (price * item.quantity)
        }, 0)
      }
    }),
    {
      name: 'woodcraft-cart-storage',
    }
  )
)
