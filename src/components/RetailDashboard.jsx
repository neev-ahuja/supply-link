import React from 'react';
import { Search, Home, Package, ShoppingCart, CreditCard, Wrench, Users, FileText, Award, Settings } from 'lucide-react';

export default function SupplyLinkDashboard() {
  return (
    <div className="min-h-screen bg-white">
      <div className="w-full h-full">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded transform rotate-45"></div>
              </div>
              <h1 className="text-xl font-bold text-gray-900">SupplyLink</h1>
              <div className="flex items-center space-x-2 ml-8">
                <Search className="w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Dashboard" 
                  className="bg-gray-100 border-0 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Sidebar */}
          <div className="w-full lg:w-64 bg-gray-50 p-4 lg:min-h-screen">
            <nav className="space-y-2 flex lg:flex-col overflow-x-auto lg:overflow-x-visible">
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600">
                <Home className="w-4 h-4" />
                <span className="text-sm">Dashboard</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 bg-indigo-600 text-white rounded-lg">
                <Package className="w-4 h-4" />
                <span className="text-sm font-medium">Inventory</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600">
                <Package className="w-4 h-4" />
                <span className="text-sm">Inventory</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600">
                <ShoppingCart className="w-4 h-4" />
                <span className="text-sm">Orders</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600">
                <CreditCard className="w-4 h-4" />
                <span className="text-sm">Payments</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600">
                <Wrench className="w-4 h-4" />
                <span className="text-sm">Tools</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600">
                <Users className="w-4 h-4" />
                <span className="text-sm">Suppliers</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-gray-600">
                <FileText className="w-4 h-4" />
                <span className="text-sm">Reports</span>
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-4 lg:p-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
              {/* Inventory Management */}
              <div className="xl:col-span-2">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Inventory Management</h2>
                
                {/* Stock Level Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-4 mb-4 lg:mb-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-2 sm:p-4 text-center">
                    <div className="text-xs text-gray-500 mb-2">Stock</div>
                    <div className="w-2 h-12 sm:h-16 bg-orange-400 mx-auto rounded"></div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-2 sm:p-4 text-center">
                    <div className="text-xs text-gray-500 mb-2">Stock</div>
                    <div className="w-2 h-8 sm:h-12 bg-orange-400 mx-auto rounded"></div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-2 sm:p-4 text-center">
                    <div className="text-xs text-gray-500 mb-2">Stock</div>
                    <div className="w-2 h-14 sm:h-20 bg-orange-400 mx-auto rounded"></div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-2 sm:p-4 text-center">
                    <div className="text-xs text-gray-500 mb-2">Stock</div>
                    <div className="w-2 h-16 sm:h-24 bg-blue-500 mx-auto rounded"></div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-2 sm:p-4 text-center">
                    <div className="text-xs text-gray-500 mb-2">Rebin</div>
                    <div className="w-2 h-6 sm:h-8 bg-gray-300 mx-auto rounded"></div>
                  </div>
                </div>

                {/* Search Bar */}
                <div className="relative mb-4 lg:mb-6">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search Dropshipbonn"
                    className="w-full pl-10 pr-20 sm:pr-24 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <button className="absolute right-2 top-2 bg-blue-600 text-white px-2 sm:px-4 py-1 rounded text-xs sm:text-sm">
                    Search
                  </button>
                </div>

                {/* Supplier Directory */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Supplier Directory</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-300 rounded-full flex-shrink-0"></div>
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900 text-sm sm:text-base truncate">Canples</div>
                          <div className="text-xs text-gray-500 truncate">14'12'27'2'8092</div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-medium text-sm sm:text-base">$50.00n</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-blue-600 text-xs font-bold">S</span>
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900 text-sm sm:text-base truncate">Senorié Aprinot</div>
                          <div className="text-xs text-gray-500 truncate">Risenef tretwairst</div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-medium text-sm sm:text-base">$20.950</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-gray-600 text-xs font-bold">H</span>
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900 text-sm sm:text-base truncate">Hoent Cireau Rinairy</div>
                          <div className="text-xs text-gray-500 truncate">Ten Tieís 001</div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-medium text-sm sm:text-base">$67.900</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-gray-600 text-xs font-bold">W</span>
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900 text-sm sm:text-base truncate">Wart ABthéO</div>
                          <div className="text-xs text-gray-500 truncate">Dropsinustestroth</div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-medium text-sm sm:text-base">$60.970</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-gray-600 text-xs font-bold">N</span>
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900 text-sm sm:text-base truncate">Noaw Rluct AMEY</div>
                          <div className="text-xs text-gray-500 truncate">Droptrb 37.001</div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-medium text-sm sm:text-base">$60.920</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4 lg:space-y-6">
                {/* Order & Payment Workflow */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Order & Payment Workflow</h3>
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <Award className="w-4 h-4 text-orange-500" />
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mb-4">
                    <div className="text-xs text-gray-500 mb-1">Recent Orders</div>
                    <div className="text-xs text-gray-400 mb-2">$520 20m</div>
                    <div className="text-base sm:text-lg font-bold">$259/20.00</div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 min-w-0 flex-1">
                        <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">Pending</div>
                          <div className="text-xs text-gray-500 truncate">Detin</div>
                        </div>
                      </div>
                      <div className="font-medium text-sm sm:text-base flex-shrink-0">$790.00</div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        <div>
                          <div className="text-sm font-medium">Shipped</div>
                          <div className="text-xs text-gray-500">Paid</div>
                        </div>
                      </div>
                      <div className="font-medium">$200.00</div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        <div>
                          <div className="text-sm font-medium">Fayuil Sfritter</div>
                          <div className="text-xs text-gray-500">Shipped</div>
                        </div>
                      </div>
                      <div className="font-medium">$200.00</div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <div>
                          <div className="text-sm font-medium">Snood trieller</div>
                          <div className="text-xs text-gray-500">Stehty</div>
                        </div>
                      </div>
                      <div className="font-medium text-green-600">$240.00</div>
                    </div>
                  </div>
                </div>

                {/* Analytics & Reporting */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Analytics & Reporting</h3>
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Settings className="w-4 h-4 text-yellow-600" />
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-xs text-gray-500 mb-1">Popular Products</div>
                    <div className="text-xs text-gray-400 mb-2">$54 25m</div>
                    <div className="text-lg font-bold mb-4">$6812.00</div>

                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-xs text-gray-600">Fenilcaft</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        <span className="text-xs text-gray-600">Slary bels</span>
                      </div>
                    </div>

                    {/* Simple Chart Representation */}
                    <div className="h-24 bg-white rounded flex items-end justify-between px-2 py-2">
                      <div className="flex flex-col items-center space-y-1">
                        <div className="w-2 h-8 bg-blue-400 rounded-t"></div>
                        <span className="text-xs text-gray-400">0</span>
                      </div>
                      <div className="flex flex-col items-center space-y-1">
                        <div className="w-2 h-12 bg-blue-400 rounded-t"></div>
                        <span className="text-xs text-gray-400">30</span>
                      </div>
                      <div className="flex flex-col items-center space-y-1">
                        <div className="w-2 h-6 bg-blue-400 rounded-t"></div>
                        <span className="text-xs text-gray-400">30</span>
                      </div>
                      <div className="flex flex-col items-center space-y-1">
                        <div className="w-2 h-14 bg-orange-400 rounded-t"></div>
                        <span className="text-xs text-gray-400">64</span>
                      </div>
                      <div className="flex flex-col items-center space-y-1">
                        <div className="w-2 h-10 bg-orange-400 rounded-t"></div>
                        <span className="text-xs text-gray-400">30</span>
                      </div>
                      <div className="flex flex-col items-center space-y-1">
                        <div className="w-2 h-16 bg-orange-400 rounded-t"></div>
                        <span className="text-xs text-gray-400">30</span>
                      </div>
                      <div className="flex flex-col items-center space-y-1">
                        <div className="w-2 h-12 bg-orange-400 rounded-t"></div>
                        <span className="text-xs text-gray-400">30</span>
                      </div>
                      <div className="flex flex-col items-center space-y-1">
                        <div className="w-2 h-18 bg-orange-400 rounded-t"></div>
                        <span className="text-xs text-gray-400">130</span>
                      </div>
                    </div>
                    <div className="text-center text-xs text-gray-400 mt-2">Semirio Som</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
    </div>
  );
}