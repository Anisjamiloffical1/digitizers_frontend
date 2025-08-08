import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, 
  FileText, 
  ShoppingCart, 
  History, 
  Download, 
  Receipt,
  Users,
  Monitor,
  MessageCircle,
  Upload,
  CheckCircle,
  Settings,
  BarChart3,
  Shield,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { user, logout } = useAuth();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'customer':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'quote-request', label: 'Request Quote', icon: FileText },
          { id: 'place-order', label: 'Place Order', icon: ShoppingCart },
          { id: 'order-history', label: 'Order History', icon: History },
          { id: 'downloads', label: 'Downloads', icon: Download },
          { id: 'invoices', label: 'Invoices', icon: Receipt },
        ];
      case 'sales':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'customers', label: 'My Customers', icon: Users },
          { id: 'orders', label: 'Order Management', icon: Monitor },
          { id: 'quotes', label: 'Quote Requests', icon: FileText },
          { id: 'communications', label: 'Communications', icon: MessageCircle },
        ];
      case 'designer':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'assigned-orders', label: 'Assigned Orders', icon: Monitor },
          { id: 'upload-files', label: 'Upload Files', icon: Upload },
          { id: 'completed', label: 'Completed Work', icon: CheckCircle },
          { id: 'communications', label: 'Communications', icon: MessageCircle },
        ];
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'user-management', label: 'User Management', icon: Users },
          { id: 'all-orders', label: 'All Orders', icon: Monitor },
          { id: 'file-approval', label: 'File Approval', icon: CheckCircle },
          { id: 'reports', label: 'Reports', icon: BarChart3 },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="bg-white shadow-lg h-screen w-64 fixed left-0 top-0 overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div className="ml-3">
            <h1 className="text-xl font-bold text-gray-900">DigiStudio</h1>
            <p className="text-sm text-gray-500">Professional Services</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center">
          {user?.avatar ? (
            <img 
              src={user.avatar} 
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-gray-600 font-medium">
                {user?.name.charAt(0)}
              </span>
            </div>
          )}
          <div className="ml-3">
            <p className="font-medium text-gray-900">{user?.name}</p>
            <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-4">
        <ul className="space-y-1 px-4">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <IconComponent className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-700' : 'text-gray-400'}`} />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="absolute bottom-4 left-4 right-4">
        <button
          onClick={logout}
          className="w-full flex items-center px-4 py-3 text-left rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;