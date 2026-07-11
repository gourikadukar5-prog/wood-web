import { Link } from 'react-router-dom'
import { useWishlistStore } from '../store/wishlistStore'
import ProductCard from '../components/ProductCard'
import { FiHeart } from 'react-icons/fi'

const Wishlist = () => {
  const { wishlist } = useWishlistStore()

  return (
    <div className="bg-wood-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mb-2">My Wishlist</h1>
            <p className="text-wood-600">You have {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved</p>
          </div>
        </div>

        {wishlist.length === 0 ? (
          <div className="min-h-[50vh] flex flex-col items-center justify-center bg-white rounded-md shadow-sm border border-wood-100 p-8 text-center">
            <div className="w-20 h-20 bg-wood-50 rounded-full flex items-center justify-center text-wood-300 mb-4">
              <FiHeart size={32} />
            </div>
            <h3 className="text-2xl font-bold text-wood-800 mb-2">Your wishlist is empty</h3>
            <p className="text-wood-500 mb-6 max-w-md">Browse our collection and tap the heart icon to save your favorite pieces for later.</p>
            <Link to="/products" className="px-6 py-3 bg-wood-800 text-white rounded-sm hover:bg-wood-700 transition-colors font-medium">
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default Wishlist
