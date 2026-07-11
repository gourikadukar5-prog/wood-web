import { FiStar } from 'react-icons/fi'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Interior Designer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    content: 'The craftsmanship of WoodCraft furniture is simply outstanding. I constantly recommend their pieces to my clients who are looking for premium, long-lasting wooden furniture.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Homeowner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    content: 'We ordered a custom dining table and it exceeded all our expectations. The attention to detail and the beautiful finish on the oak wood is just breathtaking.',
    rating: 5
  },
  {
    name: 'Emily Davis',
    role: 'Architect',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    content: 'Their designer wooden doors have completely transformed the entryway of our new architectural project. The quality and durability are unmatched.',
    rating: 5
  }
]

const Testimonials = () => {
  return (
    <section className="py-20 bg-wood-900 text-white">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <span className="text-wood-400 font-semibold tracking-wider uppercase text-sm mb-2 block">Customer Stories</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">What Our Clients Say</h2>
          <div className="w-24 h-1 bg-wood-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-wood-800 p-8 rounded-md border border-wood-700 relative">
              <div className="text-wood-500 mb-6 flex">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="fill-current text-yellow-500 w-5 h-5" />
                ))}
              </div>
              <p className="text-wood-200 mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-wood-600"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-wood-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Testimonials
