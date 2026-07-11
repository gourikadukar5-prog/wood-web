import ProductCard from '../ProductCard'

// Mock Data for Homepage showcasing the required categories
const featuredProducts = [
  {
    id: '1',
    title: 'Majestic Royal Sofa',
    description: 'Designer wooden sofa with premium velvet upholstery and hand-carved mahogany frame.',
    price: 1299.99,
    discount: 10,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Designer Wooden Sofas'
  },
  {
    id: '2',
    title: 'Heritage Teak Door',
    description: 'Solid teak wood designer main door with intricate traditional carvings.',
    price: 899.00,
    discount: 0,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Designer Wooden Doors'
  },
  {
    id: '3',
    title: 'Ergonomic Study Chair',
    description: 'Comfortable wooden chair with perfect lumbar support for long working hours.',
    price: 149.50,
    discount: 15,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Wooden Chairs'
  },
  {
    id: '4',
    title: 'Classic Oak Dining Table',
    description: 'Spacious 6-seater oak wood dining table perfect for family dinners.',
    price: 799.00,
    discount: 5,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Dining Tables'
  },
  {
    id: '5',
    title: 'Minimalist TV Unit',
    description: 'Sleek walnut finish TV unit with ample storage and cable management.',
    price: 349.99,
    discount: 0,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'TV Units'
  },
  {
    id: '6',
    title: 'King Size Platform Bed',
    description: 'Sturdy solid wood platform bed with a modern slatted headboard design.',
    price: 999.00,
    discount: 20,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Wooden Beds'
  },
  {
    id: '7',
    title: 'Vintage Pooja Mandir',
    description: 'Beautifully crafted wooden temple (pooja mandir) with bells and storage drawer.',
    price: 450.00,
    discount: 0,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Wooden Temple'
  },
  {
    id: '8',
    title: 'Rustic Wooden Bench',
    description: 'Handcrafted rustic bench made from reclaimed wood, suitable for indoors or outdoors.',
    price: 199.00,
    discount: 10,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1590211993433-8a30f14dce11?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Wooden Benches'
  }
]

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <span className="text-wood-500 font-semibold tracking-wider uppercase text-sm mb-2 block">Our Masterpieces</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-wood-900 mb-4">Featured Collection</h2>
            <p className="text-wood-600 text-lg">Discover our handpicked selection of premium wooden furniture, crafted to elevate your living spaces with warmth and elegance.</p>
          </div>
          
          <button className="mt-6 md:mt-0 px-6 py-3 border-2 border-wood-800 text-wood-900 font-medium hover:bg-wood-800 hover:text-white transition-colors rounded-sm whitespace-nowrap">
            View All Products
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default FeaturedProducts
