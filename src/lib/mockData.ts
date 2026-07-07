export type Medicine = {
  id: number;
  name: string;
  genericName: string;
  brand: string;
  barcode: string;
  category: string;
  company: string;
  batchNumber: string;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  unit: string;
  manufacturingDate: string;
  expiryDate: string;
  supplierId: number;
  rackLocation: string;
  description: string;
};

export type Customer = {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  totalPurchases: number;
};

export type Supplier = {
  id: number;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  totalPurchases: number;
};

export type Sale = {
  id: number;
  customerName: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  payment: 'CASH' | 'CARD' | 'UPI';
  date: string;
  time: string;
};

export type Purchase = {
  id: number;
  supplierName: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  date: string;
};

export const initialMedicines: Medicine[] = [
  {
    id: 1, name: 'Paracetamol 500mg', genericName: 'Acetaminophen', brand: 'Crocin',
    barcode: '8901234567890', category: 'Pain Relief', company: 'GSK',
    batchNumber: 'B2024-01', purchasePrice: 25, sellingPrice: 45, quantity: 240,
    unit: 'strip', manufacturingDate: '2024-01-15', expiryDate: '2026-01-15',
    supplierId: 1, rackLocation: 'A-12', description: 'Fever and pain relief'
  },
  {
    id: 2, name: 'Amoxicillin 250mg', genericName: 'Amoxicillin', brand: 'Mox',
    barcode: '8901234567891', category: 'Antibiotics', company: 'Cipla',
    batchNumber: 'B2024-02', purchasePrice: 80, sellingPrice: 140, quantity: 8,
    unit: 'strip', manufacturingDate: '2024-03-10', expiryDate: '2025-12-10',
    supplierId: 2, rackLocation: 'B-05', description: 'Broad-spectrum antibiotic'
  },
  {
    id: 3, name: 'Cetirizine 10mg', genericName: 'Cetirizine HCl', brand: 'Cetzine',
    barcode: '8901234567892', category: 'Antihistamine', company: 'Dr. Reddys',
    batchNumber: 'B2024-03', purchasePrice: 30, sellingPrice: 55, quantity: 150,
    unit: 'strip', manufacturingDate: '2024-02-20', expiryDate: '2026-02-20',
    supplierId: 1, rackLocation: 'A-08', description: 'Allergy relief'
  },
  {
    id: 4, name: 'Omeprazole 20mg', genericName: 'Omeprazole', brand: 'Omez',
    barcode: '8901234567893', category: 'Gastric', company: 'Dr. Reddys',
    batchNumber: 'B2024-04', purchasePrice: 45, sellingPrice: 85, quantity: 3,
    unit: 'strip', manufacturingDate: '2024-04-05', expiryDate: '2025-11-05',
    supplierId: 3, rackLocation: 'C-03', description: 'Acid reflux treatment'
  },
  {
    id: 5, name: 'Azithromycin 500mg', genericName: 'Azithromycin', brand: 'Azithral',
    barcode: '8901234567894', category: 'Antibiotics', company: 'Alembic',
    batchNumber: 'B2024-05', purchasePrice: 120, sellingPrice: 210, quantity: 60,
    unit: 'strip', manufacturingDate: '2024-05-12', expiryDate: '2026-05-12',
    supplierId: 2, rackLocation: 'B-07', description: 'Macrolide antibiotic'
  },
  {
    id: 6, name: 'Vitamin D3 60K', genericName: 'Cholecalciferol', brand: 'Uprise-D3',
    barcode: '8901234567895', category: 'Supplements', company: 'Alkem',
    batchNumber: 'B2024-06', purchasePrice: 35, sellingPrice: 65, quantity: 200,
    unit: 'capsule', manufacturingDate: '2024-06-01', expiryDate: '2026-06-01',
    supplierId: 4, rackLocation: 'D-02', description: 'Vitamin D supplement'
  },
  {
    id: 7, name: 'Metformin 500mg', genericName: 'Metformin HCl', brand: 'Glycomet',
    barcode: '8901234567896', category: 'Diabetes', company: 'USV',
    batchNumber: 'B2024-07', purchasePrice: 40, sellingPrice: 75, quantity: 0,
    unit: 'strip', manufacturingDate: '2024-07-20', expiryDate: '2026-07-20',
    supplierId: 3, rackLocation: 'E-04', description: 'Type 2 diabetes'
  },
  {
    id: 8, name: 'Ibuprofen 400mg', genericName: 'Ibuprofen', brand: 'Brufen',
    barcode: '8901234567897', category: 'Pain Relief', company: 'Abbott',
    batchNumber: 'B2024-08', purchasePrice: 28, sellingPrice: 50, quantity: 120,
    unit: 'strip', manufacturingDate: '2024-08-15', expiryDate: '2025-08-15',
    supplierId: 1, rackLocation: 'A-15', description: 'Anti-inflammatory'
  },
  {
    id: 9, name: 'Atorvastatin 10mg', genericName: 'Atorvastatin', brand: 'Atorva',
    barcode: '8901234567898', category: 'Cardiac', company: 'Zydus',
    batchNumber: 'B2024-09', purchasePrice: 55, sellingPrice: 95, quantity: 75,
    unit: 'strip', manufacturingDate: '2024-09-01', expiryDate: '2026-09-01',
    supplierId: 4, rackLocation: 'F-01', description: 'Cholesterol management'
  },
  {
    id: 10, name: 'Cough Syrup 100ml', genericName: 'Dextromethorphan', brand: 'Benadryl',
    barcode: '8901234567899', category: 'Respiratory', company: 'Johnson',
    batchNumber: 'B2024-10', purchasePrice: 65, sellingPrice: 110, quantity: 45,
    unit: 'bottle', manufacturingDate: '2024-10-10', expiryDate: '2025-10-10',
    supplierId: 2, rackLocation: 'G-02', description: 'Cough relief syrup'
  },
];

export const initialCustomers: Customer[] = [
  { id: 1, name: 'Rahul Sharma', phone: '+91 98765 43210', email: 'rahul@email.com', address: 'MG Road, Delhi', totalPurchases: 12450 },
  { id: 2, name: 'Priya Patel', phone: '+91 98765 43211', email: 'priya@email.com', address: 'Park Street, Mumbai', totalPurchases: 8320 },
  { id: 3, name: 'Amit Kumar', phone: '+91 98765 43212', email: 'amit@email.com', address: 'Jubilee Hills, Hyderabad', totalPurchases: 15670 },
  { id: 4, name: 'Sneha Reddy', phone: '+91 98765 43213', email: 'sneha@email.com', address: 'Koramangala, Bangalore', totalPurchases: 6210 },
  { id: 5, name: 'Vikram Singh', phone: '+91 98765 43214', email: 'vikram@email.com', address: 'Salt Lake, Kolkata', totalPurchases: 23890 },
];

export const initialSuppliers: Supplier[] = [
  { id: 1, name: 'MedLife Distributors', contactPerson: 'Rajesh Gupta', phone: '+91 98100 12345', email: 'rajesh@medlife.com', address: 'Industrial Area, Delhi', totalPurchases: 456000 },
  { id: 2, name: 'PharmaCorp India', contactPerson: 'Meera Nair', phone: '+91 98100 12346', email: 'meera@pharmacorp.com', address: 'Andheri, Mumbai', totalPurchases: 320000 },
  { id: 3, name: 'HealthFirst Supplies', contactPerson: 'Arun Menon', phone: '+91 98100 12347', email: 'arun@healthfirst.com', address: 'Whitefield, Bangalore', totalPurchases: 285000 },
  { id: 4, name: 'BioMed Wholesale', contactPerson: 'Kavita Iyer', phone: '+91 98100 12348', email: 'kavita@biomed.com', address: 'HITEC City, Hyderabad', totalPurchases: 198000 },
];

export const initialSales: Sale[] = [
  { id: 101, customerName: 'Walk-in Customer', items: [{name: 'Paracetamol 500mg', qty: 2, price: 45}, {name: 'Cetirizine 10mg', qty: 1, price: 55}], total: 145, payment: 'CASH', date: 'Today', time: '10:24 AM' },
  { id: 102, customerName: 'Rahul Sharma', items: [{name: 'Azithromycin 500mg', qty: 1, price: 210}, {name: 'Vitamin D3 60K', qty: 4, price: 65}], total: 470, payment: 'CARD', date: 'Today', time: '09:48 AM' },
  { id: 103, customerName: 'Priya Patel', items: [{name: 'Omeprazole 20mg', qty: 2, price: 85}], total: 170, payment: 'UPI', date: 'Today', time: '09:12 AM' },
  { id: 104, customerName: 'Walk-in Customer', items: [{name: 'Ibuprofen 400mg', qty: 1, price: 50}, {name: 'Cough Syrup 100ml', qty: 1, price: 110}], total: 160, payment: 'CASH', date: 'Yesterday', time: '06:34 PM' },
  { id: 105, customerName: 'Amit Kumar', items: [{name: 'Metformin 500mg', qty: 3, price: 75}, {name: 'Atorvastatin 10mg', qty: 1, price: 95}], total: 320, payment: 'CARD', date: 'Yesterday', time: '04:21 PM' },
];

export const initialPurchases: Purchase[] = [
  { id: 201, supplierName: 'MedLife Distributors', items: [{name: 'Paracetamol 500mg', qty: 100, price: 25}, {name: 'Cetirizine 10mg', qty: 50, price: 30}], total: 4000, date: '2 days ago' },
  { id: 202, supplierName: 'PharmaCorp India', items: [{name: 'Azithromycin 500mg', qty: 40, price: 120}, {name: 'Amoxicillin 250mg', qty: 30, price: 80}], total: 7200, date: '5 days ago' },
  { id: 203, supplierName: 'HealthFirst Supplies', items: [{name: 'Omeprazole 20mg', qty: 80, price: 45}], total: 3600, date: '1 week ago' },
  { id: 204, supplierName: 'BioMed Wholesale', items: [{name: 'Vitamin D3 60K', qty: 200, price: 35}, {name: 'Atorvastatin 10mg', qty: 50, price: 55}], total: 9750, date: '1 week ago' },
];

export const salesTrend = [
  { day: 'Mon', sales: 1240, profit: 310 },
  { day: 'Tue', sales: 1890, profit: 472 },
  { day: 'Wed', sales: 1420, profit: 355 },
  { day: 'Thu', sales: 2310, profit: 578 },
  { day: 'Fri', sales: 2890, profit: 723 },
  { day: 'Sat', sales: 1650, profit: 412 },
  { day: 'Sun', sales: 980, profit: 245 },
];

export const categoryData = [
  { name: 'Antibiotics', value: 4200 },
  { name: 'Pain Relief', value: 3100 },
  { name: 'Gastric', value: 1800 },
  { name: 'Supplements', value: 2400 },
  { name: 'Diabetes', value: 1500 },
  { name: 'Cardiac', value: 1900 },
];
