import { Navigate, Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FiGrid, FiBox, FiUsers, FiShoppingCart, FiMessageSquare, FiSettings, FiLogOut, FiHome } from 'react-icons/fi'

const AdminLayout = () => {
  const { user, profile, loading, signOut } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-wood-50">
        <div className="w-12 h-12 border-4 border-wood-200 border-t-wood-800 rounded-full animate-spin"></div>
      </div>
    )
  }

  // Double check authorization
  if (!user || profile?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: FiGrid },
    { name: 'Products', path: '/admin/products', icon: FiBox },
    { name: 'Categories', path: '/admin/categories', icon: FiGrid },
    { name: 'Orders', path: '/admin/orders', icon: FiShoppingCart },
    { name: 'Customers', path: '/admin/customers', icon: FiUsers },
    { name: 'Reviews', path: '/admin/reviews', icon: FiMessageSquare },
    { name: 'Settings', path: '/admin/settings', icon: FiSettings },
  ]

  return (
    <div className="min-h-screen bg-wood-50 flex">
      
      {/* Sidebar */}
      <aside className="w-64 bg-wood-900 text-wood-50 flex flex-col fixed h-full z-20">
        <div className="p-6 bg-wood-950 flex items-center justify-between">
          <span className="text-xl font-serif font-bold text-white tracking-wider">WoodCraft</span>
          <span className="text-xs font-bold bg-red-500 text-white px-2 py-1 rounded-sm uppercase tracking-wider">Admin</span>
        </div>
        
        <div className="p-4 border-b border-wood-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-wood-700 rounded-full flex items-center justify-center font-bold text-lg">
            {profile.full_name?.charAt(0) || 'A'}
          </div>
          <div>
            <p className="font-bold text-sm text-white">{profile.full_name || 'Admin'}</p>
            <p className="text-xs text-wood-400 truncate">{user.email}</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname.startsWith(item.path)
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-wood-800 text-white border-l-4 border-white' 
                    : 'text-wood-300 hover:bg-wood-800 hover:text-white border-l-4 border-transparent'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            )
          })}
        </nav>
        
        <div className="p-4 border-t border-wood-800 space-y-1">
          <Link 
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-medium text-wood-300 hover:bg-wood-800 hover:text-white transition-colors"
          >
            <FiHome size={18} /> Storefront
          </Link>
          <button 
            onClick={signOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-medium text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-colors"
          >
            <FiLogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8 min-h-screen flex flex-col">
        <Outlet />
      </main>
      
    </div>
  )
}

export default AdminLayout
