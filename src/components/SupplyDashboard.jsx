import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  User, 
  Package, 
  ShoppingCart, 
  Truck, 
  ClipboardCheck, 
  Shield, 
  TrendingUp, 
  BarChart3, 
  Users, 
  FileText,
  ChevronRight,
  MapPin,
  Calendar,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

const SupplyDashboard = () => {
  const [activeSection, setActiveSection] = useState('Order Management');

  const sidebarItems = [
    { name: 'ФУНКЦИИ', isHeader: true },
    { name: 'Order Management', icon: ShoppingCart, active: true },
    { name: 'Inventory & Dispatch', icon: Package },
    { name: 'Quality & Compliance', icon: Shield },
    { name: 'МАРШРУТЫ', isHeader: true },
    { name: 'Logistics', icon: Users },
    { name: 'EU & Compliance', icon: FileText },
    { name: 'Finance & Growth', icon: TrendingUp }
  ];

  const orderData = [
    { id: '804.30.556894', customer: 'Customer', date: '1d назад', amount: '$800%' },
    { id: 'Disabled', customer: 'Date', date: '2d002', amount: '$800%' },
    { id: 'Elecs', customer: 'Алентос', date: '2d002', amount: '$2300%' },
    { id: 'Cakesnya', customer: 'Coloan', date: '2d002', amount: '$800%' },
    { id: 'Sales', customer: 'Posta', date: '2d002', amount: '$800%' }
  ];

  const warehouseData = [
    { name: 'Созда', type: 'Идеи', delivery: '30%', status: 1 },
    { name: 'Созда', type: 'Гор дисон', delivery: '20%', status: 1 },
    { name: 'Шагов', type: 'Гон дисон', delivery: '26%', status: 1 },
    { name: 'Созда', type: 'Стиситон', delivery: '20%', status: 1 }
  ];

  const gapData = [
    { label: 'Снижения', value: '2.50%' },
    { label: 'Утечки', value: '3.50%' },
    { label: 'Утечки', value: '6.50%' },
    { label: 'Продажи', value: '8.50%' },
    { label: 'Служебные бюро', value: '25%' },
    { label: 'Потребт', value: '4.30%' }
  ];

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-full lg:w-64 bg-gray-900 text-white lg:min-h-screen">
        <div className="p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded text-black flex items-center justify-center font-bold">
              S
            </div>
            <span className="text-lg font-semibold">SupplyLink</span>
          </div>
        </div>
        
        <nav className="mt-4 lg:mt-8 flex lg:flex-col overflow-x-auto lg:overflow-x-visible">
          {sidebarItems.map((item, index) => (
            <div key={index} className="flex-shrink-0 lg:flex-shrink">
              {item.isHeader ? (
                <div className="px-4 py-2 text-xs text-gray-400 uppercase tracking-wide whitespace-nowrap">
                  {item.name}
                </div>
              ) : (
                <div 
                  className={`flex items-center px-3 lg:px-4 py-2 lg:py-3 cursor-pointer hover:bg-gray-800 whitespace-nowrap ${
                    item.active ? 'bg-gray-800 border-r-2 border-blue-500' : ''
                  }`}
                  onClick={() => setActiveSection(item.name)}
                >
                  <item.icon className="w-4 h-4 lg:w-5 lg:h-5 mr-2 lg:mr-3" />
                  <span className="text-xs lg:text-sm">{item.name}</span>
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-3 lg:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 lg:space-x-4">
              <div className="relative">
                <Search className="w-4 h-4 lg:w-5 lg:h-5 absolute left-2 lg:left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search" 
                  className="pl-8 lg:pl-10 pr-3 lg:pr-4 py-1.5 lg:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm lg:text-base w-32 sm:w-auto"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2 lg:space-x-4">
              <div className="relative">
                <Bell className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center">
                  1
                </span>
              </div>
              <User className="w-6 h-6 lg:w-8 lg:h-8 text-gray-600" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 lg:p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 overflow-y-auto h-full">
          {/* Order Management Card */}
          <div className="bg-gray-800 text-white rounded-lg p-4 lg:p-6">
            <h3 className="text-lg font-semibold mb-4">Order Management</h3>
            
            {/* Donut Chart */}
            <div className="flex justify-center mb-4 lg:mb-6">
              <div className="relative w-24 h-24 sm:w-32 sm:h-32">
                <svg className="w-24 h-24 sm:w-32 sm:h-32 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-gray-700"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#10B981"
                    strokeWidth="6"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.4} ${2 * Math.PI * 40}`}
                    className="transition-all duration-300"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#F59E0B"
                    strokeWidth="6"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.3} ${2 * Math.PI * 40}`}
                    strokeDashoffset={`-${2 * Math.PI * 40 * 0.4}`}
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#3B82F6"
                    strokeWidth="6"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.2} ${2 * Math.PI * 40}`}
                    strokeDashoffset={`-${2 * Math.PI * 40 * 0.7}`}
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#8B5CF6"
                    strokeWidth="6"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.1} ${2 * Math.PI * 40}`}
                    strokeDashoffset={`-${2 * Math.PI * 40 * 0.9}`}
                  />
                </svg>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-1 lg:space-y-2 mb-4 lg:mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">Pending</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm">Processing</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Processing</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-sm">Shipped</span>
              </div>
            </div>

            {/* Recent Orders */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-sm font-medium">Recent Orders</h4>
                <span className="text-xs text-gray-400">Export</span>
              </div>
              <div className="space-y-2">
                {orderData.map((order, index) => (
                  <div key={index} className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>{order.id}</span>
                    </div>
                    <span className="text-gray-400">{order.customer}</span>
                    <span className="text-gray-400">{order.date}</span>
                    <span>{order.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Warehouse Management Card */}
          <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Warehouse Management</h3>
            
            {/* 3D Warehouse Visualization */}
            <div className="bg-gray-100 rounded-lg p-2 lg:p-4 mb-4 h-32 lg:h-48 flex items-center justify-center">
              <div className="grid grid-cols-4 gap-1 lg:gap-2">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-4 h-4 lg:w-8 lg:h-8 rounded ${
                      i % 4 === 0 ? 'bg-blue-500' : 
                      i % 4 === 1 ? 'bg-green-500' : 
                      i % 4 === 2 ? 'bg-orange-500' : 'bg-gray-400'
                    }`}
                  ></div>
                ))}
              </div>
            </div>

            {/* Warehouse Stats */}
            <div className="flex justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-sm">Top Selling</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm">Low Stock</span>
              </div>
            </div>

            {/* Warehouse Data */}
            <div className="space-y-3">
              {warehouseData.map((item, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <span>{item.name}</span>
                  </div>
                  <span className="text-gray-600">{item.type}</span>
                  <span className="text-gray-600">{item.delivery}</span>
                  <span className="text-gray-600">{item.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gap Analysis Card */}
          <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Gap $2.50%</h3>
              <button className="bg-purple-500 text-white px-3 py-1 rounded text-sm">
                Анализ
              </button>
            </div>
            
            <div className="space-y-3">
              {gapData.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quality Certificates Card */}
          <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Quality Certificates</h3>
            
            <div className="relative mb-4">
              <Search className="w-4 h-4 absolute left-2 lg:left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search Flying certificates" 
                className="w-full pl-8 lg:pl-10 pr-3 lg:pr-4 py-1.5 lg:py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <h4 className="text-sm font-medium mb-3">Quality Checks</h4>
            
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Rus Feusit</span>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
                <p className="text-xs text-gray-600 mb-2">Regulatory Curves send of correspondence</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Penalties</span>
                  <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded">3.6%</span>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Eng classified</span>
                  <AlertCircle className="w-5 h-5 text-yellow-500" />
                </div>
                <p className="text-xs text-gray-600 mb-2">Regulatory Curves send of citations</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Penalties</span>
                  <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded">8.2%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Ledgers Card */}
          <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm col-span-1 md:col-span-2 xl:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Financial Ledgers</h3>
              <button className="bg-purple-500 text-white px-3 py-1 rounded text-sm">
                Анализ
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mb-4">
              <div>
                <div className="text-sm text-gray-600">Order ID</div>
                <div className="text-2xl font-bold">$9294%</div>
                <div className="text-xs text-gray-500">Quarter-over-year</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Response rate</div>
                <div className="text-2xl font-bold">979.%</div>
                <div className="text-xs text-gray-500">Expenses</div>
              </div>
            </div>

            {/* Chart Area */}
            <div className="h-40 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 relative overflow-hidden">
              <svg className="w-full h-full">
                <defs>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8"/>
                    <stop offset="100%" stopColor="#EC4899" stopOpacity="0.8"/>
                  </linearGradient>
                  <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.8"/>
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8"/>
                  </linearGradient>
                </defs>
                <polyline
                  fill="none"
                  stroke="url(#gradient1)"
                  strokeWidth="3"
                  points="0,120 50,100 100,80 150,90 200,70 250,60 300,50"
                />
                <polyline
                  fill="none"
                  stroke="url(#gradient2)"
                  strokeWidth="3"
                  points="0,140 50,130 100,110 150,120 200,100 250,90 300,80"
                />
              </svg>
            </div>

            <div className="flex justify-between items-center mt-4 text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4" />
                  <span>Инвестиции</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4" />
                  <span>Reports</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupplyDashboard;