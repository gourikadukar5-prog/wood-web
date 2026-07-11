import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const categories = [
  { name: 'Living Room', slug: 'living-room', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', count: 45 },
  { name: 'Dining & Kitchen', slug: 'dining-kitchen', image: 'https://images.unsplash.com/photo-1617806118233-18e1c1228eb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', count: 32 },
  { name: 'Bedroom', slug: 'bedroom', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', count: 28 },
  { name: 'Office & Study', slug: 'office-study', image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', count: 15 },
  { name: 'Outdoor', slug: 'outdoor', image: 'https://images.unsplash.com/photo-1590211993433-8a30f14dce11?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', count: 12 },
  { name: 'Decor & Accents', slug: 'decor', image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', count: 50 }
]

const Categories = () => {
  return (
    <div className="bg-wood-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-wood-900 mb-4 text-center">All Categories</h1>
        <p className="text-wood-600 text-center mb-12 max-w-2xl mx-auto">Browse our complete collection of furniture categories.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link key={cat.slug} to={`/category/${cat.slug}`} className="group relative h-80 overflow-hidden rounded-md block cursor-pointer shadow-sm">
              <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-6 flex items-end justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white mb-1 group-hover:text-wood-200 transition-colors">{cat.name}</h3>
                  <p className="text-wood-300 text-sm">{cat.count} Items</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-wood-600 transition-colors">
                  <FiArrowRight />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
export default Categories
