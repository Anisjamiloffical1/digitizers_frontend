export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'sales' | 'designer' | 'admin';
  avatar?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  type: 'digitizing' | 'vector' | 'patch';
  status: 'pending' | 'in-progress' | 'completed' | 'delivered';
  title: string;
  description: string;
  createdAt: string;
  dueDate: string;
  price: number;
  designerId?: string;
  salesRepId?: string;
  files?: OrderFile[];
}

export interface OrderFile {
  id: string;
  name: string;
  url: string;
  type: 'source' | 'completed';
  uploadedAt: string;
  uploadedBy: string;
}

export interface Quote {
  id: string;
  customerId: string;
  customerName: string;
  title: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  estimatedPrice?: number;
  notes?: string;
}

export interface Invoice {
  id: string;
  orderId: string;
  customerId: string;
  amount: number;
  status: 'pending' | 'paid' | 'overdue';
  createdAt: string;
  dueDate: string;
}