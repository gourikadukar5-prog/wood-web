import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useWishlistStore } from '../store/wishlistStore'
import { FiHeart, FiShoppingBag, FiStar, FiTruck, FiShield, FiCornerUpLeft } from 'react-icons/fi'

// We will use the same mock data for now
const mockProducts = [
  { id: '1', title: 'Majestic Royal Sofa', description: 'Designer wooden sofa with premium velvet upholstery. Crafted from solid mahogany wood, this sofa brings timeless elegance and supreme comfort to your living room. Features hand-carved detailing and high-density foam cushions.', price: 1299.99, discount: 10, rating: 4.9, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Designer Wooden Sofas', images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3', 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3'], material: 'Mahogany Wood', size: 'L 84" x W 36" x H 34"' },
  { id: '2', title: 'Heritage Teak Door', description: 'Solid teak wood designer main door. Perfect for a grand entrance.', price: 899.00, discount: 0, rating: 4.8, image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Designer Wooden Doors', images: ['https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3'], material: 'Teak Wood', size: 'W 40" x H 84"' }
]

const ProductDetails = () => {
  const { id } = useParams()
  const product = mockProducts.find(p => p.id === id) || mockProducts[0] // Fallback for mock
  
  const [activeImage, setActiveImage] = useState(product.image)
  const [quantity, setQuantity] = useState(1)
  
  const addToCart = useCartStore(state => state.addToCart)
  const { toggleWishlist, isInWishlist } = useWishlistStore()
  
  const isWishlisted = isInWishlist(product.id)
  const discountedPrice = product.discount > 0 ? product.price * (1 - product.discount / 100) : product.price

  if (!product) return <div className="text-center py-20">Product not found.</div>

  return (
    <div className="bg-wood-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-wood-500 mb-8">
          <Link to="/" className="hover:text-wood-800">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-wood-800">Products</Link>
          <span>/</span>
          <span className="text-wood-800 font-medium">{product.title}</span>
        </div>

        <div className="bg-white rounded-md shadow-sm border border-wood-100 overflow-hidden">
          <div className="flex flex-col md:flex-row">
            
            {/* Image Gallery */}
            <div className="w-full md:w-1/2 p-6 md:p-12 border-r border-wood-100">
              <div className="aspect-square rounded-md overflow-hidden bg-wood-50 mb-4">
                <img src={activeImage} alt={product.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-4">
                {(product.images || [product.image]).map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-20 rounded-md overflow-hidden border-2 ${activeImage === img ? 'border-wood-800' : 'border-transparent'}`}
                  >
                    <img src={img} className="w-full h-full object-cover" alt="Thumbnail" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col">
              <span className="text-sm text-wood-500 tracking-wider uppercase mb-2">{product.category}</span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mb-4">{product.title}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-yellow-500">
                  <FiStar className="fill-current" />
                  <span className="text-wood-700 ml-1 font-medium">{product.rating} (128 Reviews)</span>
                </div>
                <span className="text-green-600 font-medium text-sm bg-green-50 px-2 py-1 rounded-sm">In Stock</span>
              </div>

              <div className="mb-6">
                {product.discount > 0 ? (
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-bold text-wood-900">${discountedPrice.toFixed(2)}</span>
                    <span className="text-xl text-wood-400 line-through mb-1">${product.price.toFixed(2)}</span>
                    <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-1 rounded-sm mb-1">{product.discount}% OFF</span>
                  </div>
                ) : (
                  <span className="text-4xl font-bold text-wood-900">${product.price.toFixed(2)}</span>
                )}
              </div>

              <p className="text-wood-600 mb-8 leading-relaxed">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {product.material && (
                  <div className="p-3 bg-wood-50 rounded-sm">
                    <span className="block text-xs text-wood-500 uppercase tracking-wider mb-1">Material</span>
                    <span className="font-medium text-wood-800">{product.material}</span>
                  </div>
                )}
                {product.size && (
                  <div className="p-3 bg-wood-50 rounded-sm">
                    <span className="block text-xs text-wood-500 uppercase tracking-wider mb-1">Dimensions</span>
                    <span className="font-medium text-wood-800">{product.size}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border border-wood-200 rounded-sm">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-wood-600 hover:bg-wood-50 transition-colors">-</button>
                  <span className="px-4 py-3 font-medium text-wood-900 border-x border-wood-200 min-w-[50px] text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 text-wood-600 hover:bg-wood-50 transition-colors">+</button>
                </div>
                
                <button 
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 bg-wood-800 hover:bg-wood-700 text-white py-3.5 px-6 rounded-sm font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <FiShoppingBag /> Add to Cart
                </button>
                
                <button 
                  onClick={() => toggleWishlist(product)}
                  className={`p-3.5 rounded-sm border transition-colors ${isWishlisted ? 'border-red-500 text-red-500 bg-red-50' : 'border-wood-200 text-wood-600 hover:bg-wood-50'}`}
                  title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                  <FiHeart className={isWishlisted ? 'fill-current' : ''} size={20} />
                </button>
              </div>

              {/* Badges */}
              <div className="border-t border-wood-100 pt-6 mt-auto space-y-3">
                <div className="flex items-center gap-3 text-wood-600">
                  <FiTruck className="text-wood-800" size={20} />
                  <span>Free shipping on orders over $500</span>
                </div>
                <div className="flex items-center gap-3 text-wood-600">
                  <FiShield className="text-wood-800" size={20} />
                  <span>5-Year structural warranty</span>
                </div>
                <div className="flex items-center gap-3 text-wood-600">
                  <FiCornerUpLeft className="text-wood-800" size={20} />
                  <span>30-Day easy returns</span>
                </div>
              </div>
              
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default ProductDetails
