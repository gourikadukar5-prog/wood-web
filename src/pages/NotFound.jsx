import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-6xl font-bold text-wood-800 mb-4">404</h1>
      <h2 className="text-2xl font-serif text-wood-600 mb-6">Page Not Found</h2>
      <p className="mb-8 text-wood-500">The page you are looking for doesn't exist or has been moved.</p>
      <Link 
        to="/" 
        className="px-6 py-3 bg-wood-600 text-white rounded-md hover:bg-wood-700 transition-colors"
      >
        Go Back Home
      </Link>
    </div>
  )
}

export default NotFound
