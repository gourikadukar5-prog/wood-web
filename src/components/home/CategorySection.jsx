import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const categories = [
  {
    name: 'Living Room',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    itemCount: 45
  },
  {
    name: 'Dining & Kitchen',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1c1228eb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    itemCount: 32
  },
  {
    name: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    itemCount: 28
  },
  {
    name: 'Office & Study',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    itemCount: 15
  }
]

const CategorySection = () => {
  return (
    <section className="py-20 bg-wood-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-wood-500 font-semibold tracking-wider uppercase text-sm mb-2 block">Shop by Space</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-wood-900 mb-4">Featured Categories</h2>
          <div className="w-24 h-1 bg-wood-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link 
              key={index} 
              to={`/category/${category.name.toLowerCase().replace(/ /g, '-')}`}
              className="group relative h-80 overflow-hidden rounded-md block cursor-pointer"
            >
              <img 
                src={category.image} 
                alt={category.name} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 flex items-end justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white mb-1 group-hover:text-wood-200 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-wood-300 text-sm">{category.itemCount} Items</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-wood-600 transition-colors">
                  <FiArrowRight />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategorySection
