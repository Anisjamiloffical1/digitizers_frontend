import React from 'react';
import { ShoppingCart, Clock, CheckCircle, DollarSign } from 'lucide-react';
import { mockOrders, mockInvoices } from '../../data/mockData';

const CustomerDashboard: React.FC = () => {
  const userOrders = mockOrders;
  const userInvoices = mockInvoices;

  const stats = [
    {
      title: 'Total Orders',
      value: userOrders.length,
      icon: ShoppingCart,
      color: 'bg-blue-500',
    },
    {
      title: 'In Progress',
      value: userOrders.filter(o => o.status === 'in-progress').length,
      icon: Clock,
      color: 'bg-yellow-500',
    },
    {
      title: 'Completed',
      value: userOrders.filter(o => o.status === 'completed').length,
      icon: CheckCircle,
      color: 'bg-green-500',
    },
    {
      title: 'Total Spent',
      value: `$${userOrders.reduce((sum, order) => sum + order.price, 0).toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-gray-600">{stat.title}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {userOrders.slice(0, 3).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{order.title}</h3>
                  <p className="text-sm text-gray-600">{order.type.charAt(0).toUpperCase() + order.type.slice(1)} Order</p>
                  <p className="text-xs text-gray-500">Order ID: {order.id}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    order.status === 'completed' ? 'bg-green-100 text-green-800' :
                    order.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                  <p className="text-sm font-medium text-gray-900 mt-1">${order.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <ShoppingCart className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Place New Order</h3>
          <p className="text-gray-600 mb-4">Start a new digitizing, vector, or patch order</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Get Started
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <Clock className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Request Quote</h3>
          <p className="text-gray-600 mb-4">Get pricing for your custom project</p>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
            Request Quote
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <CheckCircle className="w-12 h-12 text-purple-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">View History</h3>
          <p className="text-gray-600 mb-4">Browse your previous orders and downloads</p>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            View All
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;