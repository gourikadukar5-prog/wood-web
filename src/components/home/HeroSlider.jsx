import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi'

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    title: "Premium Wooden Furniture",
    subtitle: "Crafted With Perfection",
    description: "Transform your living space with our handcrafted, luxury wooden furniture designed for modern aesthetics and timeless durability.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    title: "Designer Wooden Sofas",
    subtitle: "Comfort Meets Elegance",
    description: "Experience unparalleled comfort with our meticulously carved wooden sofas, blending ergonomic design with majestic wood finishes.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80",
    title: "Luxurious Dining Sets",
    subtitle: "For Memorable Gatherings",
    description: "Gather around our solid oak and teak wood dining tables, crafted to be the stunning centerpiece of your family moments.",
  }
]

const HeroSlider = () => {
  const [current, setCurrent] = useState(0)

  // Auto-slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1)
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1)

  return (
    <div className="relative h-[85vh] w-full overflow-hidden bg-wood-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          {/* Dark Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/50" />
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 md:px-12">
              <div className="max-w-2xl">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="inline-block text-wood-200 uppercase tracking-[0.2em] font-semibold text-sm mb-4"
                >
                  {slides[current].subtitle}
                </motion.span>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight"
                >
                  {slides[current].title}
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-lg md:text-xl text-wood-100 mb-10 max-w-xl leading-relaxed"
                >
                  {slides[current].description}
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Link 
                    to="/products" 
                    className="px-8 py-4 bg-wood-600 hover:bg-wood-500 text-white font-medium rounded-sm transition-colors duration-300 text-center"
                  >
                    Explore Collection
                  </Link>
                  <Link 
                    to="/contact" 
                    className="px-8 py-4 bg-transparent border border-white hover:bg-white hover:text-wood-900 text-white font-medium rounded-sm transition-colors duration-300 text-center"
                  >
                    Request Custom Order
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/50 text-white border border-white/30 backdrop-blur-sm transition-all z-10 hidden md:flex"
      >
        <FiChevronLeft size={24} />
      </button>
      
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/50 text-white border border-white/30 backdrop-blur-sm transition-all z-10 hidden md:flex"
      >
        <FiChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${current === idx ? 'bg-white w-8' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroSlider
