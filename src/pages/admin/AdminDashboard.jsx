import { FiDollarSign, FiShoppingBag, FiUsers, FiBox, FiTrendingUp } from 'react-icons/fi'

const AdminDashboard = () => {
  // Dummy data for now, later fetched from Supabase
  const stats = [
    { label: 'Total Revenue', value: '$24,500', icon: FiDollarSign, trend: '+12%', color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Total Orders', value: '142', icon: FiShoppingBag, trend: '+5%', color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Total Customers', value: '89', icon: FiUsers, trend: '+18%', color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Active Products', value: '45', icon: FiBox, trend: '0%', color: 'text-orange-600', bg: 'bg-orange-100' },
  ]

  const recentOrders = [
    { id: 'ORD-001', customer: 'John Doe', date: '2023-10-24', total: '$1,299.99', status: 'Processing' },
    { id: 'ORD-002', customer: 'Sarah Smith', date: '2023-10-23', total: '$899.00', status: 'Shipped' },
    { id: 'ORD-003', customer: 'Michael Johnson', date: '2023-10-22', total: '$149.50', status: 'Delivered' },
    { id: 'ORD-004', customer: 'Emma Brown', date: '2023-10-21', total: '$2,150.00', status: 'Pending' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-serif font-bold text-wood-900 mb-2">Dashboard Overview</h1>
          <p className="text-wood-500">Welcome back to the WoodCraft admin panel.</p>
        </div>
        <button className="bg-wood-800 text-white px-4 py-2 rounded-sm text-sm font-medium hover:bg-wood-700 transition-colors flex items-center gap-2">
          <FiTrendingUp /> Generate Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-white p-6 rounded-md shadow-sm border border-wood-100 flex items-start justify-between">
              <div>
                <p className="text-wood-500 text-sm font-medium mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold text-wood-900 mb-2">{stat.value}</h3>
                <span className={`text-xs font-bold px-2 py-1 rounded-sm ${stat.bg} ${stat.color}`}>
                  {stat.trend} from last month
                </span>
              </div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <Icon size={24} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-md shadow-sm border border-wood-100 overflow-hidden">
          <div className="p-6 border-b border-wood-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-wood-900">Recent Orders</h2>
            <button className="text-sm font-medium text-wood-600 hover:text-wood-900">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-wood-50 text-wood-500 text-xs uppercase tracking-wider">
                  <th className="p-4 font-medium">Order ID</th>
                  <th className="p-4 font-medium">Customer</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Total</th>
                  <th className="p-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wood-100 text-sm">
                {recentOrders.map((order, idx) => (
                  <tr key={idx} className="hover:bg-wood-50 transition-colors">
                    <td className="p-4 font-medium text-wood-900">{order.id}</td>
                    <td className="p-4 text-wood-600">{order.customer}</td>
                    <td className="p-4 text-wood-500">{order.date}</td>
                    <td className="p-4 font-bold text-wood-900">{order.total}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-sm text-xs font-bold ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'Shipped' ? 'bg-purple-100 text-purple-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-md shadow-sm border border-wood-100">
          <div className="p-6 border-b border-wood-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-wood-900">Low Stock Alert</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-wood-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-sm flex items-center justify-center text-red-600">
                  <FiBox size={20} />
                </div>
                <div>
                  <p className="font-bold text-wood-900 text-sm">Heritage Teak Door</p>
                  <p className="text-xs text-wood-500">Only 5 left in stock</p>
                </div>
              </div>
              <button className="text-xs font-bold text-wood-600 border border-wood-200 px-2 py-1 rounded-sm hover:bg-wood-50">Restock</button>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-sm flex items-center justify-center text-red-600">
                  <FiBox size={20} />
                </div>
                <div>
                  <p className="font-bold text-wood-900 text-sm">Classic Oak Dining Table</p>
                  <p className="text-xs text-red-500 font-bold">Out of stock!</p>
                </div>
              </div>
              <button className="text-xs font-bold text-wood-600 border border-wood-200 px-2 py-1 rounded-sm hover:bg-wood-50">Restock</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default AdminDashboard
