import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Layout/Sidebar';
import Header from './Layout/Header';

// Import role-specific dashboards
import CustomerDashboard from './Customer/Dashboard';
import PlaceOrder from './Customer/PlaceOrder';
import OrderHistory from './Customer/OrderHistory';
import SalesDashboard from './Sales/Dashboard';
import DesignerDashboard from './Designer/Dashboard';
import AdminDashboard from './Admin/Dashboard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Dashboard';
      case 'quote-request':
        return 'Request Quote';
      case 'place-order':
        return 'Place Order';
      case 'order-history':
        return 'Order History';
      case 'downloads':
        return 'Downloads';
      case 'invoices':
        return 'Invoices';
      case 'customers':
        return 'My Customers';
      case 'orders':
        return 'Order Management';
      case 'quotes':
        return 'Quote Requests';
      case 'communications':
        return 'Communications';
      case 'assigned-orders':
        return 'Assigned Orders';
      case 'upload-files':
        return 'Upload Files';
      case 'completed':
        return 'Completed Work';
      case 'user-management':
        return 'User Management';
      case 'all-orders':
        return 'All Orders';
      case 'file-approval':
        return 'File Approval';
      case 'reports':
        return 'Reports';
      case 'settings':
        return 'Settings';
      default:
        return 'Dashboard';
    }
  };

  const renderContent = () => {
    if (activeTab === 'dashboard') {
      switch (user?.role) {
        case 'customer':
          return <CustomerDashboard />;
        case 'sales':
          return <SalesDashboard />;
        case 'designer':
          return <DesignerDashboard />;
        case 'admin':
          return <AdminDashboard />;
        default:
          return <div>Invalid user role</div>;
      }
    }

    // Handle other tabs
    switch (activeTab) {
      case 'place-order':
        return <PlaceOrder />;
      case 'order-history':
        return <OrderHistory />;
      case 'quote-request':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Quote Request</h2>
            <p className="text-gray-600">Quote request functionality coming soon...</p>
          </div>
        );
      case 'downloads':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Downloads</h2>
            <p className="text-gray-600">File download center coming soon...</p>
          </div>
        );
      case 'invoices':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Invoices</h2>
            <p className="text-gray-600">Invoice management coming soon...</p>
          </div>
        );
      default:
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{getTabTitle()}</h2>
            <p className="text-gray-600">This feature is coming soon...</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <Header title={getTabTitle()} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;