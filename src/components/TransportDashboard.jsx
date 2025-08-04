import React, { useState } from 'react';
import { 
  Search, 
  Home, 
  Route, 
  Share2, 
  Users, 
  Truck, 
  DollarSign, 
  BarChart3, 
  Settings,
  MapPin,
  Clock,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

const TransportDashboard = () => {
  const [activeSection, setActiveSection] = useState('transporter');

  const sidebarItems = [
    { icon: Home, label: 'Home', id: 'home' },
    { icon: Route, label: 'Route Optimization', id: 'route' },
    { icon: Share2, label: 'Load Sharing', id: 'load' },
    { icon: Truck, label: 'Fleet Management', id: 'fleet' },
    { icon: Users, label: 'Driver Management', id: 'driver' },
    { icon: Users, label: 'Driver Management', id: 'driver2' },
    { icon: Home, label: 'Marketplace', id: 'marketplace' },
    { icon: DollarSign, label: 'Pricing & Billing', id: 'pricing' },
    { icon: BarChart3, label: 'Analytics & Safety', id: 'analytics' },
    { icon: Settings, label: 'Settings', id: 'settings' }
  ];

  const drivers = [
    { name: 'Olumide Dike', status: 'In transit', eta: '6 hours ETA', color: 'bg-green-500' },
    { name: 'Olumide Dike', status: 'Current Driveto', eta: '5 hours ETA', color: 'bg-red-500' },
    { name: 'Gertardo Dike', status: 'Departed Driveto', eta: '6 hours ETA', color: 'bg-yellow-500' },
    { name: 'Olumide Dike', status: 'Delivered Driveto', eta: '6 hours ETA', color: 'bg-blue-500' }
  ];

  const fleetData = [
    { id: '220.00K', type: 'Toyota Hiace Minibus', driver: 'House Driver', status: 'online' },
    { id: '$30.00K', type: 'Sprinter Driver', driver: 'Dispatch Driverwith', status: 'offline' }
  ];

  const chartData = [
    { day: 'Mo', value: 20 },
    { day: 'Tu', value: 40 },
    { day: 'We', value: 60 },
    { day: 'Th', value: 80 },
    { day: 'Fr', value: 100 },
    { day: 'Sa', value: 90 },
    { day: 'Su', value: 70 }
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-16 lg:w-64 bg-slate-800 text-white p-4 flex-shrink-0">
        <div className="flex items-center mb-8">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mr-3">
            <span className="text-slate-800 font-bold text-lg">S</span>
          </div>
          <span className="text-xl font-semibold hidden lg:block">SupplyLink</span>
        </div>
        
        <nav className="space-y-2">
          {sidebarItems.map((item, index) => (
            <button
              key={index}
              className={`w-full flex items-center px-3 py-2 rounded-lg text-left hover:bg-slate-700 transition-colors ${
                item.id === 'route' ? 'bg-blue-600' : ''
              }`}
              onClick={() => setActiveSection(item.id)}
            >
              <item.icon className="w-5 h-5 lg:mr-3" />
              <span className="text-sm hidden lg:block">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b px-3 lg:px-6 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-base lg:text-lg font-semibold">Transporter</span>
            </div>
            <div className="flex items-center space-x-4 lg:space-x-6">
              <div className="text-right">
                <div className="text-xl lg:text-2xl font-bold">18.08</div>
                <div className="text-xs lg:text-sm text-gray-500">Total Loads Active</div>
              </div>
              <div className="text-right">
                <div className="text-xl lg:text-2xl font-bold">1223</div>
                <div className="text-xs lg:text-sm text-gray-500">Vehicles Online</div>
              </div>
              <div className="flex items-center">
                <div className="w-6 h-6 lg:w-8 lg:h-8 bg-orange-500 rounded-full mr-2"></div>
                <div className="w-2 h-2 bg-red-500 rounded-full absolute ml-4 lg:ml-6 -mt-2"></div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Map Section */}
          <div className="flex-1 p-3 lg:p-6">
            <div className="bg-white rounded-lg shadow-sm h-64 lg:h-full relative">
              {/* Map Background */}
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 rounded-lg relative overflow-hidden">
                {/* Map Elements */}
                <div className="absolute inset-0">
                  {/* Roads/Rivers */}
                  <div className="absolute top-1/3 left-1/4 w-1/2 h-32 bg-blue-300 rounded-full transform rotate-12 opacity-60"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-1/3 h-20 bg-blue-200 rounded-full transform -rotate-45 opacity-40"></div>
                  
                  {/* Location Markers */}
                  <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg">
                    <div className="absolute -top-8 -left-12 bg-green-500 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                      In transit
                    </div>
                  </div>
                  
                  <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-yellow-500 rounded-full border-2 border-white shadow-lg">
                    <div className="absolute -top-8 -left-8 bg-gray-800 text-white px-2 py-1 rounded text-xs">
                      Transit Brt
                    </div>
                  </div>
                  
                  <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg">
                    <div className="absolute -top-8 -left-8 bg-red-500 text-white px-2 py-1 rounded text-xs">
                      Delayed
                    </div>
                  </div>

                  {/* Vehicle Icons */}
                  <div className="absolute top-1/3 left-1/2">
                    <Truck className="w-6 h-6 text-green-600 transform rotate-45" />
                  </div>
                  <div className="absolute bottom-1/2 left-1/4">
                    <Truck className="w-6 h-6 text-blue-600 transform -rotate-12" />
                  </div>
                  <div className="absolute top-2/3 right-1/3">
                    <Truck className="w-6 h-6 text-orange-600 transform rotate-90" />
                  </div>
                </div>

                {/* Bottom Driver Card */}
                <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                    <div>
                      <div className="font-semibold text-sm">Olumisekey</div>
                      <div className="text-xs text-gray-500">Etroute 8:01+600</div>
                    </div>
                    <div className="ml-4 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                      Route
                    </div>
                  </div>
                </div>

                {/* Map Legend */}
                <div className="absolute top-4 left-4 bg-white rounded-lg p-3 shadow-lg">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                      <span className="text-xs">Transit</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                      <span className="text-xs">Late</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                      <span className="text-xs">FSSWC03</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Driver Status Cards */}
              <div className="absolute top-4 right-4 space-y-3 w-72">
                {drivers.map((driver, index) => (
                  <div key={index} className="bg-white rounded-lg p-3 shadow-lg border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gray-300 rounded-full mr-3"></div>
                        <div>
                          <div className="font-semibold text-sm">{driver.name}</div>
                          <div className="text-xs text-gray-500">{driver.status}</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-gray-400 mr-1" />
                        <span className="text-xs text-gray-500">{driver.eta}</span>
                        <div className={`w-2 h-2 ${driver.color} rounded-full ml-3`}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-full lg:w-80 bg-white p-4 lg:p-6 border-t lg:border-t-0 lg:border-l">
            <div className="space-y-4 lg:space-y-6">
              {/* Fleet Overview */}
              <div>
                <h3 className="font-semibold text-base lg:text-lg mb-3 lg:mb-4">Fleet Overview</h3>
                <div className="space-y-3">
                  {fleetData.map((vehicle, index) => (
                    <div key={index} className="flex items-center justify-between p-2 lg:p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center min-w-0 flex-1">
                        <div className="w-8 h-8 lg:w-10 lg:h-10 bg-red-500 rounded-lg flex items-center justify-center mr-2 lg:mr-3 flex-shrink-0">
                          <Truck className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-xs lg:text-sm truncate">{vehicle.id}</div>
                          <div className="text-xs text-gray-500 truncate">{vehicle.type}</div>
                          <div className="text-xs text-gray-400 truncate">{vehicle.driver}</div>
                        </div>
                      </div>
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${vehicle.status === 'online' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Load Sharing Opportunities */}
              <div>
                <h3 className="font-semibold text-base lg:text-lg mb-3 lg:mb-4">Load Sharing Opportunities</h3>
                <div className="text-sm text-gray-500 mb-3">Domain other/Tanportiles</div>
                <div className="flex items-center justify-between p-2 lg:p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-400 rounded-lg flex items-center justify-center mr-2 lg:mr-3 flex-shrink-0">
                      <Users className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-xs lg:text-sm">Payload</div>
                      <div className="text-xs text-gray-500 truncate">London to wn/Bedford</div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-semibold text-xs lg:text-sm">$3000.0K</div>
                    <div className="w-2 h-2 bg-green-500 rounded-full ml-auto mt-1"></div>
                  </div>
                </div>
              </div>

              {/* Pricing & Billing */}
              <div>
                <h3 className="font-semibold text-base lg:text-lg mb-3 lg:mb-4">Pricing & Billing</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 lg:p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center min-w-0 flex-1">
                      <div className="w-6 h-6 lg:w-8 lg:h-8 bg-gray-600 rounded-lg flex items-center justify-center mr-2 lg:mr-3 flex-shrink-0">
                        <span className="text-white text-xs">A</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-xs lg:text-sm truncate">Origin Destination</div>
                        <div className="text-xs text-gray-500 truncate">Nowameless</div>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-semibold text-xs lg:text-sm">$85.00K</div>
                      <div className="text-xs text-gray-400">$6080000</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs lg:text-sm text-gray-600 truncate">PowerNation</span>
                    <span className="font-semibold text-xs lg:text-sm flex-shrink-0">$23050.0M</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs lg:text-sm text-gray-600 truncate">Orbitml Transport</span>
                    <span className="font-semibold text-green-600 text-xs lg:text-sm flex-shrink-0">$33600K</span>
                  </div>
                </div>
              </div>

              {/* Analytics & Safety */}
              <div>
                <h3 className="font-semibold text-base lg:text-lg mb-3 lg:mb-4">Analytics & Safety</h3>
                
                {/* Chart */}
                <div className="mb-3 lg:mb-4">
                  <div className="text-xs lg:text-sm text-gray-600 mb-2">Recent Invoices</div>
                  <div className="flex items-end space-x-1 h-16 lg:h-20">
                    {chartData.map((item, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div 
                          className="w-full bg-blue-500 rounded-t"
                          style={{ height: `${item.value}%` }}
                        ></div>
                        <span className="text-xs text-gray-500 mt-1">{item.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between text-xs lg:text-sm">
                  <span className="text-gray-600">Driving Behavior Score</span>
                  <span className="font-semibold">85/100</span>
                </div>
                
                <div className="mt-2 lg:mt-3">
                  <div className="flex items-center">
                    <AlertTriangle className="w-3 h-3 lg:w-4 lg:h-4 text-yellow-500 mr-2" />
                    <span className="text-xs lg:text-sm text-gray-600">Safety Incidents</span>
                  </div>
                  <div className="text-xs text-gray-500">Quality incidents</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransportDashboard;