import React from 'react';
import { Users, ShoppingCart, Clock, TrendingUp, DollarSign, CheckCircle } from 'lucide-react';
import { mockOrders, mockQuotes } from '../../data/mockData';

const SalesDashboard: React.FC = () => {
  const totalCustomers = 25;
  const totalOrders = mockOrders.length;
  const pendingQuotes = mockQuotes.filter(q => q.status === 'pending').length;
  const monthlyRevenue = 2450.00;

  const stats = [
    {
      title: 'My Customers',
      value: totalCustomers,
      icon: Users,
      color: 'bg-blue-500',
      change: '+2 this week'
    },
    {
      title: 'Active Orders',
      value: mockOrders.filter(o => o.status === 'in-progress').length,
      icon: ShoppingCart,
      color: 'bg-emerald-500',
      change: '+5 this week'
    },
    {
      title: 'Pending Quotes',
      value: pendingQuotes,
      icon: Clock,
      color: 'bg-yellow-500',
      change: '3 need review'
    },
    {
      title: 'Monthly Revenue',
      value: `$${monthlyRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-purple-500',
      change: '+12% vs last month'
    },
  ];

  const recentActivity = [
    { id: 1, type: 'order', message: 'New digitizing order from John Customer', time: '2 hours ago' },
    { id: 2, type: 'quote', message: 'Quote request approved for Sports Team project', time: '4 hours ago' },
    { id: 3, type: 'completion', message: 'Vector order completed by Mike Designer', time: '1 day ago' },
    { id: 4, type: 'payment', message: 'Payment received for Order ORD-002', time: '2 days ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-gray-600">{stat.title}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {mockOrders.slice(0, 4).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{order.title}</h3>
                    <p className="text-sm text-gray-600">{order.customerName}</p>
                    <p className="text-xs text-gray-500">{order.id}</p>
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

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'order' ? 'bg-blue-500' :
                    activity.type === 'quote' ? 'bg-yellow-500' :
                    activity.type === 'completion' ? 'bg-green-500' :
                    'bg-purple-500'
                  }`}></div>
                  <div>
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Follow Up</h3>
          <p className="text-gray-600 mb-4">Check on pending deliveries and payments</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            View Tasks
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <Users className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Customer Check-in</h3>
          <p className="text-gray-600 mb-4">Reach out to customers for feedback</p>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
            Contact List
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <CheckCircle className="w-12 h-12 text-purple-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Release Orders</h3>
          <p className="text-gray-600 mb-4">Approve completed orders for delivery</p>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Review Queue
          </button>
        </div>
      </div>
    </div>
  );
};

export default SalesDashboard;