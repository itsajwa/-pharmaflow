export type User = {
  id: number;
  email: string;
  name?: string;
  role: 'admin' | 'staff';
  createdAt: Date;
};

export type Medicine = {
  id: number;
  name: string;
  genericName?: string | null;
  brand?: string | null;
  barcode?: string | null;
  category?: string | null;
  company?: string | null;
  batchNumber?: string | null;
  purchasePrice: string | number;
  sellingPrice: string | number;
  quantity: number;
  unit?: string | null;
  manufacturingDate?: Date | null;
  expiryDate?: Date | null;
  supplierId?: number | null;
  rackLocation?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
};

export type Supplier = {
  id: number;
  name: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  address?: string;
  createdAt: Date;
};

export type Customer = {
  id: number;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  createdAt: Date;
};

export type Sale = {
  id: number;
  customerId?: number;
  totalAmount: number;
  discount: number;
  tax: number;
  grandTotal: number;
  paymentMethod: 'cash' | 'card' | 'upi';
  items: any[];
  createdAt: Date;
};

export type Purchase = {
  id: number;
  supplierId?: number;
  totalAmount: number;
  items: any[];
  createdAt: Date;
};

export type CartItem = {
  medicineId: number;
  name: string;
  sellingPrice: number;
  quantity: number;
  barcode?: string;
};

export type DashboardStats = {
  totalMedicines: number;
  totalInventoryValue: number;
  todaysSales: number;
  monthlySales: number;
  lowStockCount: number;
  expiringSoonCount: number;
  expiredCount: number;
  totalProfit: number;
};
