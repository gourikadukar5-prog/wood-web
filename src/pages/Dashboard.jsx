import { useAuth } from '../context/AuthContext'
import { FiUser, FiShoppingBag, FiHeart, FiSettings, FiLogOut } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const { user, profile, signOut } = useAuth()

  if (!profile) return null

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-md shadow-sm border border-wood-100 p-6 mb-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-wood-200 rounded-full flex items-center justify-center text-wood-600 text-3xl font-bold mb-4">
                {profile.full_name?.charAt(0) || user.email?.charAt(0).toUpperCase()}
              </div>
              <h3 className="font-bold text-wood-900 text-lg">{profile.full_name || 'Valued Customer'}</h3>
              <p className="text-wood-500 text-sm mb-4">{user.email}</p>
              
              {profile.role === 'admin' && (
                <Link to="/admin" className="w-full bg-wood-800 text-white py-2 rounded-sm text-sm font-medium hover:bg-wood-700 transition-colors">
                  Go to Admin Panel
                </Link>
              )}
            </div>
          </div>

          <div className="bg-white rounded-md shadow-sm border border-wood-100 overflow-hidden">
            <nav className="flex flex-col">
              <button className="flex items-center gap-3 px-6 py-4 text-wood-700 bg-wood-50 border-l-4 border-wood-800 font-medium text-left">
                <FiUser size={18} /> My Profile
              </button>
              <button className="flex items-center gap-3 px-6 py-4 text-wood-600 hover:bg-wood-50 hover:text-wood-800 transition-colors text-left border-l-4 border-transparent">
                <FiShoppingBag size={18} /> Order History
              </button>
              <button className="flex items-center gap-3 px-6 py-4 text-wood-600 hover:bg-wood-50 hover:text-wood-800 transition-colors text-left border-l-4 border-transparent">
                <FiHeart size={18} /> Wishlist
              </button>
              <button className="flex items-center gap-3 px-6 py-4 text-wood-600 hover:bg-wood-50 hover:text-wood-800 transition-colors text-left border-l-4 border-transparent">
                <FiSettings size={18} /> Settings
              </button>
              <button 
                onClick={signOut}
                className="flex items-center gap-3 px-6 py-4 text-red-600 hover:bg-red-50 transition-colors text-left border-t border-wood-100"
              >
                <FiLogOut size={18} /> Logout
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-md shadow-sm border border-wood-100 p-8">
            <h2 className="text-2xl font-serif font-bold text-wood-900 mb-6">Profile Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-wood-500 mb-1">Full Name</label>
                <p className="text-wood-900 font-medium p-3 bg-wood-50 rounded-md border border-wood-100">
                  {profile.full_name || 'Not provided'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-wood-500 mb-1">Email Address</label>
                <p className="text-wood-900 font-medium p-3 bg-wood-50 rounded-md border border-wood-100">
                  {user.email}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-wood-500 mb-1">Account Role</label>
                <p className="text-wood-900 font-medium p-3 bg-wood-50 rounded-md border border-wood-100 capitalize">
                  {profile.role}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-wood-500 mb-1">Member Since</label>
                <p className="text-wood-900 font-medium p-3 bg-wood-50 rounded-md border border-wood-100">
                  {new Date(profile.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard
