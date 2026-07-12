import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { FiFilter } from 'react-icons/fi'
import { supabase } from '../supabase/client'

const Products = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchData()
  }, [activeCategory, sortBy])

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Fetch Categories
      const { data: catData, error: catError } = await supabase
        .from('categories')
        .select('name')
        .eq('is_active', true)
      
      if (catError) throw catError
      setCategories(['All', ...catData.map(c => c.name)])

      // Fetch Products
      let query = supabase
        .from('products')
        .select(`
          *,
          categories(name)
        `)
        .eq('is_active', true)

      // Apply Category Filter
      if (activeCategory !== 'All') {
        // Need to join category or filter by category name. 
        // For simplicity, we fetch all active and filter in JS if category isn't a direct column, 
        // OR we can filter via foreign table:
        // .eq('categories.name', activeCategory) - Supabase doesn't support this easily without inner joins.
        // We will fetch all and filter in JS for now to handle sorting and filtering seamlessly.
      }

      const { data: prodData, error: prodError } = await query
      if (prodError) throw prodError

      let filtered = prodData

      if (activeCategory !== 'All') {
        filtered = filtered.filter(p => p.categories?.name === activeCategory)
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
    } catch (err) {
      console.error("Error fetching data:", err)
      setError("Failed to load products. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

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

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="bg-white rounded-md border border-wood-100 p-4 animate-pulse">
                    <div className="bg-wood-100 aspect-square rounded-sm mb-4"></div>
                    <div className="h-4 bg-wood-100 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-wood-100 rounded w-full mb-4"></div>
                    <div className="flex justify-between items-center">
                      <div className="h-5 bg-wood-100 rounded w-1/3"></div>
                      <div className="w-8 h-8 bg-wood-100 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="bg-red-50 text-red-600 p-6 rounded-md border border-red-100 text-center">
                {error}
              </div>
            ) : products.length > 0 ? (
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
