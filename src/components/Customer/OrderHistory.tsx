import React from 'react';
import { Download, Eye, MessageCircle, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { mockOrders } from '../../data/mockData';

const OrderHistory: React.FC = () => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'pending':
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      case 'delivered':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter and Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">All Types</option>
              <option value="digitizing">Digitizing</option>
              <option value="vector">Vector</option>
              <option value="patch">Patch</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>
          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Export Orders
            </button>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Order History</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {mockOrders.map((order) => (
            <div key={order.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {getStatusIcon(order.status)}
                    <h3 className="text-lg font-medium text-gray-900">{order.title}</h3>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{order.description}</p>
                  <div className="flex flex-wrap items-center text-sm text-gray-500 space-x-4">
                    <span>Order ID: {order.id}</span>
                    <span>Type: {order.type.charAt(0).toUpperCase() + order.type.slice(1)}</span>
                    <span>Created: {new Date(order.createdAt).toLocaleDateString()}</span>
                    <span>Due: {new Date(order.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2 ml-4">
                  <span className="text-lg font-bold text-gray-900">${order.price.toFixed(2)}</span>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="View Details">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Message">
                      <MessageCircle className="w-4 h-4" />
                    </button>
                    {order.status === 'completed' && (
                      <button className="p-2 text-gray-400 hover:text-purple-600 transition-colors" title="Download">
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Files */}
              {order.files && order.files.length > 0 && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">Attached Files</h4>
                  <div className="flex flex-wrap gap-2">
                    {order.files.map((file) => (
                      <span
                        key={file.id}
                        className={`inline-flex items-center px-3 py-1 text-sm rounded-full ${
                          file.type === 'completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {file.name}
                        {file.type === 'completed' && (
                          <Download className="w-3 h-3 ml-1 cursor-pointer" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;