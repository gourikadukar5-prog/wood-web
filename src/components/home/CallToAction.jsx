import { Link } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'

const CallToAction = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="lg:w-1/2">
            <div className="relative rounded-md overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Wooden Furniture Workshop" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-wood-900/20"></div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <span className="text-wood-500 font-semibold tracking-wider uppercase text-sm mb-2 block">Why Choose WoodCraft</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-wood-900 mb-6">Crafting Memories in Solid Wood</h2>
            <p className="text-wood-600 text-lg mb-8 leading-relaxed">
              We don't just build furniture; we create timeless pieces that become a part of your family's story. Our artisans combine traditional woodworking techniques with modern design sensibilities to deliver perfection.
            </p>

            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3 text-wood-800 font-medium">
                <FiCheckCircle className="text-wood-600 w-6 h-6" />
                100% Solid Premium Wood
              </li>
              <li className="flex items-center gap-3 text-wood-800 font-medium">
                <FiCheckCircle className="text-wood-600 w-6 h-6" />
                Handcrafted by Master Artisans
              </li>
              <li className="flex items-center gap-3 text-wood-800 font-medium">
                <FiCheckCircle className="text-wood-600 w-6 h-6" />
                Customizable Designs & Finishes
              </li>
              <li className="flex items-center gap-3 text-wood-800 font-medium">
                <FiCheckCircle className="text-wood-600 w-6 h-6" />
                Lifetime Structural Warranty
              </li>
            </ul>

            <div className="flex gap-4">
              <Link to="/about" className="px-8 py-4 bg-wood-800 hover:bg-wood-700 text-white font-medium rounded-sm transition-colors duration-300">
                Learn More About Us
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default CallToAction
