import { Link } from 'react-router-dom'
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className="bg-wood-900 text-wood-100 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-white mb-6">WoodCraft</h3>
            <p className="text-wood-300">Premium wooden furniture crafted with perfection for your modern home.</p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="text-wood-300 hover:text-white transition-colors"><FiFacebook size={24} /></a>
              <a href="#" className="text-wood-300 hover:text-white transition-colors"><FiTwitter size={24} /></a>
              <a href="#" className="text-wood-300 hover:text-white transition-colors"><FiInstagram size={24} /></a>
              <a href="#" className="text-wood-300 hover:text-white transition-colors"><FiYoutube size={24} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-wood-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-wood-300 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="text-wood-300 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="text-wood-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Categories</h4>
            <ul className="space-y-3">
              <li><Link to="/products" className="text-wood-300 hover:text-white transition-colors">Designer Sofas</Link></li>
              <li><Link to="/products" className="text-wood-300 hover:text-white transition-colors">Wooden Beds</Link></li>
              <li><Link to="/products" className="text-wood-300 hover:text-white transition-colors">Dining Tables</Link></li>
              <li><Link to="/products" className="text-wood-300 hover:text-white transition-colors">Wardrobes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-3 text-wood-300">
              <li>123 WoodCraft Lane</li>
              <li>New York, NY 10001</li>
              <li>+1 (555) 123-4567</li>
              <li>hello@woodcraft.com</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-wood-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-wood-400">
          <p>&copy; {new Date().getFullYear()} WoodCraft Furniture. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
