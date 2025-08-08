import { User, Order, Quote, Invoice } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Customer',
    email: 'john@example.com',
    role: 'customer',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '2',
    name: 'Sarah Sales',
    email: 'sarah@company.com',
    role: 'sales',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '3',
    name: 'Mike Designer',
    email: 'mike@company.com',
    role: 'designer',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@company.com',
    role: 'admin',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerId: '1',
    customerName: 'John Customer',
    type: 'digitizing',
    status: 'in-progress',
    title: 'Company Logo Digitizing',
    description: 'Convert company logo to embroidery format for polo shirts',
    createdAt: '2024-01-15T10:00:00Z',
    dueDate: '2024-01-20T17:00:00Z',
    price: 25.00,
    designerId: '3',
    salesRepId: '2',
    files: [
      {
        id: 'F001',
        name: 'logo.png',
        url: '#',
        type: 'source',
        uploadedAt: '2024-01-15T10:00:00Z',
        uploadedBy: 'John Customer'
      }
    ]
  },
  {
    id: 'ORD-002',
    customerId: '1',
    customerName: 'John Customer',
    type: 'vector',
    status: 'completed',
    title: 'Vector Conversion',
    description: 'Convert image to vector format',
    createdAt: '2024-01-10T14:30:00Z',
    dueDate: '2024-01-15T17:00:00Z',
    price: 15.00,
    designerId: '3',
    salesRepId: '2',
    files: [
      {
        id: 'F002',
        name: 'original.jpg',
        url: '#',
        type: 'source',
        uploadedAt: '2024-01-10T14:30:00Z',
        uploadedBy: 'John Customer'
      },
      {
        id: 'F003',
        name: 'vector_final.ai',
        url: '#',
        type: 'completed',
        uploadedAt: '2024-01-14T16:20:00Z',
        uploadedBy: 'Mike Designer'
      }
    ]
  },
  {
    id: 'ORD-003',
    customerId: '1',
    customerName: 'John Customer',
    type: 'patch',
    status: 'pending',
    title: 'Custom Patch Design',
    description: 'Create custom patch design for sports team',
    createdAt: '2024-01-18T09:15:00Z',
    dueDate: '2024-01-25T17:00:00Z',
    price: 35.00,
    salesRepId: '2'
  }
];

export const mockQuotes: Quote[] = [
  {
    id: 'QTE-001',
    customerId: '1',
    customerName: 'John Customer',
    title: 'Large Logo Digitizing Project',
    description: 'Need 50 different company logos converted to embroidery format',
    status: 'pending',
    createdAt: '2024-01-19T11:30:00Z',
    estimatedPrice: 750.00,
    notes: 'Bulk discount applicable'
  },
  {
    id: 'QTE-002',
    customerId: '1',
    customerName: 'John Customer',
    title: 'Sports Team Uniforms',
    description: 'Digitizing for team logos and player names',
    status: 'approved',
    createdAt: '2024-01-12T15:45:00Z',
    estimatedPrice: 150.00
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: 'INV-001',
    orderId: 'ORD-002',
    customerId: '1',
    amount: 15.00,
    status: 'paid',
    createdAt: '2024-01-15T18:00:00Z',
    dueDate: '2024-01-30T17:00:00Z'
  },
  {
    id: 'INV-002',
    orderId: 'ORD-001',
    customerId: '1',
    amount: 25.00,
    status: 'pending',
    createdAt: '2024-01-16T10:30:00Z',
    dueDate: '2024-01-31T17:00:00Z'
  }
];