import React from 'react';
import { Palette, Clock, CheckCircle, Upload } from 'lucide-react';
import { mockOrders } from '../../data/mockData';

const DesignerDashboard: React.FC = () => {
  const assignedOrders = mockOrders.filter(order => order.designerId === '3');
  const completedOrders = assignedOrders.filter(order => order.status === 'completed');
  const inProgressOrders = assignedOrders.filter(order => order.status === 'in-progress');
  const pendingOrders = assignedOrders.filter(order => order.status === 'pending');

  const stats = [
    {
      title: 'Assigned Orders',
      value: assignedOrders.length,
      icon: Palette,
      color: 'bg-blue-500',
    },
    {
      title: 'In Progress',
      value: inProgressOrders.length,
      icon: Clock,
      color: 'bg-yellow-500',
    },
    {
      title: 'Completed',
      value: completedOrders.length,
      icon: CheckCircle,
      color: 'bg-green-500',
    },
    {
      title: 'Pending Start',
      value: pendingOrders.length,
      icon: Upload,
      color: 'bg-purple-500',
    },
  ];

  const urgentOrders = assignedOrders.filter(order => {
    const dueDate = new Date(order.dueDate);
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 2;
  });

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Urgent Orders */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Urgent Orders</h2>
              <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                Due Soon
              </span>
            </div>
          </div>
          <div className="p-6">
            {urgentOrders.length > 0 ? (
              <div className="space-y-4">
                {urgentOrders.map((order) => (
                  <div key={order.id} className="p-4 border-l-4 border-red-400 bg-red-50 rounded-r-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{order.title}</h3>
                        <p className="text-sm text-gray-600">{order.customerName}</p>
                        <p className="text-xs text-red-600">Due: {new Date(order.dueDate).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No urgent orders at the moment</p>
            )}
          </div>
        </div>

        {/* Recent Assignments */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Assignments</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {assignedOrders.slice(0, 4).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{order.title}</h3>
                    <p className="text-sm text-gray-600">{order.type.charAt(0).toUpperCase() + order.type.slice(1)} Order</p>
                    <p className="text-xs text-gray-500">Customer: {order.customerName}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      Due: {new Date(order.dueDate).toLocaleDateString()}
                    </p>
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
          <Upload className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Files</h3>
          <p className="text-gray-600 mb-4">Upload completed design files</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Upload Now
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <Clock className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Time Tracking</h3>
          <p className="text-gray-600 mb-4">Track time spent on projects</p>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
            Start Timer
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <CheckCircle className="w-12 h-12 text-purple-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Mark Complete</h3>
          <p className="text-gray-600 mb-4">Mark orders as completed</p>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Review Queue
          </button>
        </div>
      </div>
    </div>
  );
};

export default DesignerDashboard;