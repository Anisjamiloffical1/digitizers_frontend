import React, { useState } from 'react';
import { Upload, FileText, Palette, Award } from 'lucide-react';

const PlaceOrder: React.FC = () => {
  const [orderType, setOrderType] = useState<'digitizing' | 'vector' | 'patch'>('digitizing');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    urgency: 'standard',
    notes: ''
  });

  const orderTypes = [
    {
      id: 'digitizing' as const,
      title: 'Digitizing Order',
      description: 'Convert your design to embroidery format',
      icon: FileText,
      color: 'bg-blue-500',
      price: 'Starting at $15'
    },
    {
      id: 'vector' as const,
      title: 'Vector Order',
      description: 'Convert images to scalable vector format',
      icon: Palette,
      color: 'bg-emerald-500',
      price: 'Starting at $10'
    },
    {
      id: 'patch' as const,
      title: 'Patch Order',
      description: 'Custom patch design and digitizing',
      icon: Award,
      color: 'bg-purple-500',
      price: 'Starting at $25'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle order submission
    console.log('Order submitted:', { orderType, ...formData });
    alert('Order placed successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Order Type Selection */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Select Order Type</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {orderTypes.map((type) => {
            const IconComponent = type.icon;
            return (
              <div
                key={type.id}
                onClick={() => setOrderType(type.id)}
                className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
                  orderType === type.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`${type.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">{type.title}</h3>
                <p className="text-gray-600 mb-2">{type.description}</p>
                <p className="text-sm font-medium text-blue-600">{type.price}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Form */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Details</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Project Title
            </label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter a descriptive title for your project"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Project Description
            </label>
            <textarea
              id="description"
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe your project requirements, colors, sizes, etc."
              required
            />
          </div>

          <div>
            <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-2">
              Urgency Level
            </label>
            <select
              id="urgency"
              value={formData.urgency}
              onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="standard">Standard (3-5 business days)</option>
              <option value="rush">Rush (1-2 business days) - +50%</option>
              <option value="same-day">Same Day (24 hours) - +100%</option>
            </select>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Files
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Drag and drop your files here, or click to browse</p>
              <p className="text-sm text-gray-500 mt-2">Supported formats: JPG, PNG, PDF, AI, EPS</p>
              <input
                type="file"
                multiple
                className="hidden"
                accept=".jpg,.jpeg,.png,.pdf,.ai,.eps"
              />
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Additional Notes
            </label>
            <textarea
              id="notes"
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Any special instructions or requirements..."
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlaceOrder;