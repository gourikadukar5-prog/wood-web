import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { FiFilter } from 'react-icons/fi'

// We will use the same mock data for now, in a real app this comes from Supabase
const mockProducts = [
  {
    id: '1', title: 'Majestic Royal Sofa', description: 'Designer wooden sofa with premium velvet upholstery.', price: 1299.99, discount: 10, rating: 4.9, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Designer Wooden Sofas'
  },
  {
    id: '2', title: 'Heritage Teak Door', description: 'Solid teak wood designer main door.', price: 899.00, discount: 0, rating: 4.8, image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Designer Wooden Doors'
  },
  {
    id: '3', title: 'Ergonomic Study Chair', description: 'Comfortable wooden chair with perfect lumbar support.', price: 149.50, discount: 15, rating: 4.7, image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Wooden Chairs'
  },
  {
    id: '4', title: 'Classic Oak Dining Table', description: 'Spacious 6-seater oak wood dining table.', price: 799.00, discount: 5, rating: 4.9, image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Dining Tables'
  },
  {
    id: '5', title: 'Minimalist TV Unit', description: 'Sleek walnut finish TV unit.', price: 349.99, discount: 0, rating: 4.6, image: 'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'TV Units'
  },
  {
    id: '6', title: 'King Size Platform Bed', description: 'Sturdy solid wood platform bed.', price: 999.00, discount: 20, rating: 4.8, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Wooden Beds'
  },
  {
    id: '7', title: 'Vintage Pooja Mandir', description: 'Beautifully crafted wooden temple.', price: 450.00, discount: 0, rating: 5.0, image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Wooden Temple'
  },
  {
    id: '8', title: 'Rustic Wooden Bench', description: 'Handcrafted rustic bench made from reclaimed wood.', price: 199.00, discount: 10, rating: 4.7, image: 'https://images.unsplash.com/photo-1590211993433-8a30f14dce11?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Wooden Benches'
  },
  {
    id: '9', title: 'Modern Coffee Table', description: 'Glass and wood center table for living room.', price: 250.00, discount: 0, rating: 4.5, image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Center Tables'
  },
  {
    id: '10', title: 'Spacious Wardrobe', description: '3-door solid wood wardrobe with mirror.', price: 1100.00, discount: 5, rating: 4.9, image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Wardrobes'
  },
  {
    id: '11', title: 'School Desk Bench', description: 'Durable wooden desk and bench for classrooms.', price: 85.00, discount: 0, rating: 4.4, image: 'https://images.unsplash.com/photo-1577985043696-8bd54d9f093f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'School Desk Benches'
  },
  {
    id: '12', title: 'Bar Stool', description: 'Tall wooden stool for kitchen islands.', price: 75.00, discount: 10, rating: 4.6, image: 'https://images.unsplash.com/photo-1503602642458-232111445657?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'Wooden Stools'
  }
]

const categories = ["All", "Designer Wooden Sofas", "Designer Wooden Doors", "Wooden Chairs", "Dining Tables", "TV Units", "Wooden Beds", "Wooden Temple", "Wooden Benches", "Center Tables", "Wardrobes", "School Desk Benches", "Wooden Stools"]

const Products = () => {
  const [products, setProducts] = useState(mockProducts)
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')

  useEffect(() => {
    let filtered = [...mockProducts]
    
    // Filter by category
    if (activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category === activeCategory)
    }
    
    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating)
    }
    
    setProducts(filtered)
  }, [activeCategory, sortBy])

  return (
    <div className="bg-wood-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-wood-900 mb-4">Our Collection</h1>
          <p className="text-wood-600 max-w-2xl mx-auto">Explore our extensive range of premium handcrafted wooden furniture designed to bring warmth and elegance to your spaces.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-md shadow-sm border border-wood-100 sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-wood-900 font-bold text-lg border-b border-wood-100 pb-4">
                <FiFilter /> Filters
              </div>
              
              <div className="mb-6">
                <h3 className="font-semibold text-wood-800 mb-3">Categories</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`block w-full text-left px-3 py-2 rounded-sm text-sm transition-colors ${activeCategory === cat ? 'bg-wood-800 text-white' : 'text-wood-600 hover:bg-wood-100'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-md shadow-sm border border-wood-100">
              <p className="text-wood-600 font-medium">Showing {products.length} products</p>
              <div className="flex items-center gap-3">
                <label className="text-sm text-wood-500">Sort by:</label>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-wood-200 rounded-sm px-3 py-1.5 text-sm focus:outline-none focus:border-wood-500 text-wood-700 bg-white"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 text-center rounded-md border border-wood-100">
                <h3 className="text-xl font-bold text-wood-800 mb-2">No products found</h3>
                <p className="text-wood-500">Try selecting a different category.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Products
