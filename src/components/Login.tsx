import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn, User, Shield, Palette, Users } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email, password);
    if (!success) {
      setError('Invalid credentials. Please try again.');
    }
  };

  const demoAccounts = [
    { role: 'Customer', email: 'john@example.com', icon: User, color: 'text-blue-600' },
    { role: 'Sales Rep', email: 'sarah@company.com', icon: Users, color: 'text-emerald-600' },
    { role: 'Designer', email: 'mike@company.com', icon: Palette, color: 'text-purple-600' },
    { role: 'Admin', email: 'admin@company.com', icon: Shield, color: 'text-red-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8">
        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <LogIn className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your password"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Sign In
            </button>
          </form>
        </div>

        {/* Demo Accounts */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Demo Accounts</h2>
          <p className="text-gray-600 mb-6">Use these demo accounts to explore different user roles. Password for all accounts is "password".</p>
          
          <div className="space-y-4">
            {demoAccounts.map((account) => {
              const IconComponent = account.icon;
              return (
                <div
                  key={account.role}
                  onClick={() => {
                    setEmail(account.email);
                    setPassword('password');
                  }}
                  className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  <div className="flex-shrink-0">
                    <IconComponent className={`w-6 h-6 ${account.color}`} />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-medium text-gray-900">{account.role}</h3>
                    <p className="text-sm text-gray-500">{account.email}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Quick Access Features:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Customer: Place orders, view history, download files</li>
              <li>• Sales Rep: Manage customers, track orders</li>
              <li>• Designer: Upload files, mark completed</li>
              <li>• Admin: Full system management</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;