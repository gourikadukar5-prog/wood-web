import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className="bg-wood-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-wood-900 mb-8 text-center">About WoodCraft</h1>
        <div className="bg-white p-8 rounded-md shadow-sm border border-wood-100">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Workshop" className="w-full h-64 object-cover rounded-sm mb-8" />
          <h2 className="text-2xl font-bold text-wood-800 mb-4">Our Heritage</h2>
          <p className="text-wood-600 mb-6 leading-relaxed">
            Founded in 1995, WoodCraft Furniture has been the premier destination for high-quality, handcrafted wooden furniture. What started as a small workshop has grown into a renowned brand known for its dedication to craftsmanship, sustainability, and timeless design.
          </p>
          <h2 className="text-2xl font-bold text-wood-800 mb-4">Our Craftsmanship</h2>
          <p className="text-wood-600 mb-6 leading-relaxed">
            We source only the finest sustainable woods—including mahogany, teak, and oak. Every piece of furniture that leaves our workshop has been meticulously crafted by master artisans who have spent decades perfecting their skills.
          </p>
          <div className="text-center mt-10">
            <Link to="/products" className="inline-block bg-wood-800 text-white px-8 py-3 rounded-sm font-medium hover:bg-wood-700 transition-colors">
              Explore Our Collection
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
export default About
