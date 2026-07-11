import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi'

const Contact = () => {
  return (
    <div className="bg-wood-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-wood-900 mb-4 text-center">Contact Us</h1>
        <p className="text-wood-600 text-center mb-12 max-w-2xl mx-auto">Have a question about a product, or want to discuss a custom order? Reach out to us and our team will get back to you shortly.</p>
        
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/3 space-y-6">
            <div className="bg-white p-6 rounded-md shadow-sm border border-wood-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-wood-100 rounded-full flex items-center justify-center text-wood-800"><FiMapPin size={24} /></div>
                <div>
                  <h3 className="font-bold text-wood-900">Visit Us</h3>
                  <p className="text-wood-600 text-sm">123 WoodCraft Lane, NY 10001</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-md shadow-sm border border-wood-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-wood-100 rounded-full flex items-center justify-center text-wood-800"><FiPhone size={24} /></div>
                <div>
                  <h3 className="font-bold text-wood-900">Call Us</h3>
                  <p className="text-wood-600 text-sm">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-md shadow-sm border border-wood-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-wood-100 rounded-full flex items-center justify-center text-wood-800"><FiMail size={24} /></div>
                <div>
                  <h3 className="font-bold text-wood-900">Email Us</h3>
                  <p className="text-wood-600 text-sm">hello@woodcraft.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 bg-white p-8 rounded-md shadow-sm border border-wood-100">
            <h2 className="text-2xl font-bold text-wood-900 mb-6">Send a Message</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-wood-700 mb-1">Full Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-wood-200 rounded-sm focus:outline-none focus:border-wood-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-wood-700 mb-1">Email Address</label>
                  <input type="email" className="w-full px-4 py-2 border border-wood-200 rounded-sm focus:outline-none focus:border-wood-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-wood-700 mb-1">Subject</label>
                <input type="text" className="w-full px-4 py-2 border border-wood-200 rounded-sm focus:outline-none focus:border-wood-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-wood-700 mb-1">Message</label>
                <textarea rows="5" className="w-full px-4 py-2 border border-wood-200 rounded-sm focus:outline-none focus:border-wood-500"></textarea>
              </div>
              <button type="submit" className="bg-wood-800 text-white px-8 py-3 rounded-sm font-medium hover:bg-wood-700 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Contact
