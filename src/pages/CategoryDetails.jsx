import { useParams, Link } from 'react-router-dom'

const CategoryDetails = () => {
  const { slug } = useParams()
  return (
    <div className="bg-wood-50 min-h-[70vh] flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-4xl font-serif font-bold text-wood-900 mb-4 capitalize">Category: {slug.replace('-', ' ')}</h1>
      <p className="text-wood-600 mb-8 max-w-md">We are currently updating our catalog for this category. Please check back later or browse our main collection.</p>
      <Link to="/products" className="bg-wood-800 text-white px-8 py-3 rounded-sm hover:bg-wood-700 transition-colors">
        View All Products
      </Link>
    </div>
  )
}
export default CategoryDetails
