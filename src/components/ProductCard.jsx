import { Link } from 'react-router-dom'
import { FiHeart, FiShoppingBag, FiStar } from 'react-icons/fi'
import { useCartStore } from '../store/cartStore'
import { useWishlistStore } from '../store/wishlistStore'

const ProductCard = ({ product }) => {
  const addToCart = useCartStore(state => state.addToCart)
  const { toggleWishlist, isInWishlist } = useWishlistStore()
  
  const isWishlisted = isInWishlist(product.id)
  
  // Safe fallbacks for new schema vs old schema
  const displayImage = product.images?.[0] || product.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  const hasDiscount = product.original_price && product.original_price > product.price
  const discountPercent = hasDiscount ? Math.round(((product.original_price - product.price) / product.original_price) * 100) : 0

  return (
    <div className="group bg-white rounded-md overflow-hidden border border-wood-100 hover:shadow-xl transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-wood-50">
        <Link to={`/product/${product.id}`}>
          <img 
            src={displayImage} 
            alt={product.name || product.title}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        
        {/* Badges */}
        {hasDiscount && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-sm">
            -{discountPercent}%
          </div>
        )}
        
        {/* Action Buttons (Hover) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
          <button 
            onClick={() => toggleWishlist(product)}
            className={`w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm transition-colors ${isWishlisted ? 'text-red-500 hover:bg-red-50' : 'text-wood-700 hover:bg-wood-600 hover:text-white'}`} 
            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <FiHeart size={18} className={isWishlisted ? 'fill-current' : ''} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`}>
            <h3 className="font-serif font-bold text-lg text-wood-900 line-clamp-1 hover:text-wood-600 transition-colors">
              {product.name || product.title}
            </h3>
          </Link>
          <div className="flex items-center gap-1 text-yellow-500 text-sm">
            <FiStar className="fill-current" />
            <span className="text-wood-600 font-medium">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-wood-500 line-clamp-2 mb-4 h-10">
          {product.short_description || product.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            {hasDiscount ? (
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-lg text-wood-900">${product.price.toFixed(2)}</span>
                <span className="text-sm text-wood-400 line-through">${product.original_price.toFixed(2)}</span>
              </div>
            ) : (
              <span className="font-bold text-lg text-wood-900">${product.price.toFixed(2)}</span>
            )}
          </div>
          
          <button 
            onClick={() => addToCart(product)}
            className="w-10 h-10 bg-wood-100 text-wood-800 rounded-full flex items-center justify-center hover:bg-wood-800 hover:text-white transition-colors" 
            title="Add to Cart"
          >
            <FiShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
