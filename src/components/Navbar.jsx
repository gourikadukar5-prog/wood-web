import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCartStore } from '../store/cartStore'
import { useWishlistStore } from '../store/wishlistStore'
import { FiShoppingBag, FiHeart, FiUser, FiSearch, FiMenu, FiX, FiLogOut } from 'react-icons/fi'
import { useState } from 'react'

const Navbar = () => {
  const { user, profile, signOut } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  const cart = useCartStore(state => state.cart)
  const wishlist = useWishlistStore(state => state.wishlist)
  
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const wishlistCount = wishlist.length

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="text-2xl font-serif font-bold text-wood-800 tracking-tight flex items-center gap-2">
            <span className="w-8 h-8 bg-wood-600 rounded-sm inline-block"></span>
            WoodCraft
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 text-wood-700 font-medium">
            <Link to="/" className="hover:text-wood-500 transition-colors">Home</Link>
            <Link to="/products" className="hover:text-wood-500 transition-colors">Products</Link>
            <Link to="/categories" className="hover:text-wood-500 transition-colors">Categories</Link>
            <Link to="/about" className="hover:text-wood-500 transition-colors">About</Link>
            <Link to="/contact" className="hover:text-wood-500 transition-colors">Contact</Link>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6 text-wood-700">
            <button className="hover:text-wood-500 transition-colors"><FiSearch size={20} /></button>
            <Link to="/wishlist" className="hover:text-wood-500 transition-colors relative">
              <FiHeart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-wood-800 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" className="hover:text-wood-500 transition-colors relative">
              <FiShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-wood-800 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard" className="flex items-center gap-2 hover:text-wood-500">
                  <FiUser size={20} />
                  <span className="text-sm">{profile?.full_name || 'Dashboard'}</span>
                </Link>
                <button onClick={signOut} className="hover:text-red-500" title="Logout"><FiLogOut size={20}/></button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="text-wood-700 hover:text-wood-500 font-medium">Login</Link>
                <Link to="/signup" className="bg-wood-800 text-white px-4 py-2 rounded-md hover:bg-wood-700 transition-colors text-sm font-medium">Sign Up</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-wood-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-wood-100 p-4 space-y-4">
          <Link to="/" className="block text-wood-700">Home</Link>
          <Link to="/products" className="block text-wood-700">Products</Link>
          <Link to="/categories" className="block text-wood-700">Categories</Link>
          <Link to="/about" className="block text-wood-700">About</Link>
          <Link to="/contact" className="block text-wood-700">Contact</Link>
          
          <div className="border-t border-wood-100 pt-4 flex justify-around">
            <Link to="/wishlist" className="text-wood-700 relative">
              <FiHeart size={24} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-wood-800 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" className="text-wood-700 relative">
              <FiShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-wood-800 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
               <Link to="/dashboard" className="text-wood-700"><FiUser size={24} /></Link>
            ) : (
               <Link to="/login" className="text-wood-700"><FiUser size={24} /></Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
