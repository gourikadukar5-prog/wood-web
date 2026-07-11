import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { FiTrash2, FiArrowRight } from 'react-icons/fi'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCartStore()

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-wood-50 px-4">
        <div className="w-24 h-24 bg-wood-100 rounded-full flex items-center justify-center text-wood-400 mb-6">
          <FiShoppingCart size={40} />
        </div>
        <h2 className="text-3xl font-serif font-bold text-wood-900 mb-4">Your Cart is Empty</h2>
        <p className="text-wood-500 mb-8 text-center">Looks like you haven't added any premium furniture to your cart yet.</p>
        <Link to="/products" className="bg-wood-800 hover:bg-wood-700 text-white px-8 py-3 rounded-sm font-medium transition-colors">
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-wood-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mb-8">Shopping Cart</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Cart Items */}
          <div className="flex-1">
            <div className="bg-white rounded-md shadow-sm border border-wood-100 overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-wood-100 bg-wood-50 text-wood-600 font-medium text-sm uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>
              
              <div className="divide-y divide-wood-100">
                {cart.map(item => {
                  const price = item.discount > 0 ? item.price * (1 - item.discount / 100) : item.price
                  
                  return (
                    <div key={item.id} className="p-4 flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                      <div className="col-span-6 flex items-center gap-4 w-full">
                        <Link to={`/product/${item.id}`} className="flex-shrink-0 w-24 h-24 bg-wood-50 rounded-sm overflow-hidden">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </Link>
                        <div className="flex-1">
                          <Link to={`/product/${item.id}`} className="font-bold text-wood-900 hover:text-wood-600 line-clamp-1">{item.title}</Link>
                          <p className="text-sm text-wood-500 mb-2">{item.category}</p>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 text-sm hover:text-red-700 flex items-center gap-1 transition-colors"
                          >
                            <FiTrash2 /> Remove
                          </button>
                        </div>
                      </div>
                      
                      <div className="col-span-2 text-center w-full md:w-auto flex justify-between md:block">
                        <span className="md:hidden text-wood-500">Price:</span>
                        <span className="font-medium text-wood-800">${price.toFixed(2)}</span>
                      </div>
                      
                      <div className="col-span-2 text-center w-full md:w-auto flex justify-between md:justify-center items-center">
                        <span className="md:hidden text-wood-500">Quantity:</span>
                        <div className="flex items-center border border-wood-200 rounded-sm">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-wood-600 hover:bg-wood-50">-</button>
                          <span className="px-3 py-1 font-medium text-wood-900 border-x border-wood-200 text-sm">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-wood-600 hover:bg-wood-50">+</button>
                        </div>
                      </div>
                      
                      <div className="col-span-2 text-right w-full md:w-auto flex justify-between md:block">
                        <span className="md:hidden text-wood-500">Total:</span>
                        <span className="font-bold text-wood-900">${(price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-md shadow-sm border border-wood-100 p-6 sticky top-24">
              <h3 className="text-xl font-bold text-wood-900 mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-wood-600">
                  <span>Subtotal</span>
                  <span className="font-medium">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-wood-600">
                  <span>Shipping</span>
                  <span className="font-medium">Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-wood-600">
                  <span>Tax</span>
                  <span className="font-medium">Calculated at checkout</span>
                </div>
              </div>
              
              <div className="border-t border-wood-100 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg text-wood-900">Total</span>
                  <span className="font-bold text-2xl text-wood-900">${getCartTotal().toFixed(2)}</span>
                </div>
              </div>
              
              <button className="w-full bg-wood-800 hover:bg-wood-700 text-white py-4 rounded-sm font-medium flex items-center justify-center gap-2 transition-colors mb-4">
                Proceed to Checkout <FiArrowRight />
              </button>
              
              <div className="text-center">
                <Link to="/products" className="text-sm text-wood-500 hover:text-wood-800 transition-colors">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

// Needed because we use FiShoppingCart in the empty state
import { FiShoppingCart } from 'react-icons/fi'

export default Cart
