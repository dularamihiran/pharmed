// Mock API data for development
export const mockUser = {
  id: 1,
  name: 'John Admin',
  email: 'admin@pharmed.com',
  role: 'admin',
  token: 'mock-jwt-token-12345',
};

export const mockDashboardStats = {
  totalMedicines: 1250,
  activePharmacies: 85,
  lowStockItems: 23,
  todayOrders: 42,
  monthlyRevenue: 125000,
  monthlyOrders: 450,
};

export const mockSalesData = [
  { month: 'Jan', sales: 45000, purchases: 32000 },
  { month: 'Feb', sales: 52000, purchases: 35000 },
  { month: 'Mar', sales: 48000, purchases: 33000 },
  { month: 'Apr', sales: 61000, purchases: 40000 },
  { month: 'May', sales: 55000, purchases: 38000 },
  { month: 'Jun', sales: 67000, purchases: 45000 },
];

export const mockTopMedicines = [
  { name: 'Paracetamol', sold: 1200, revenue: 24000 },
  { name: 'Amoxicillin', sold: 850, revenue: 34000 },
  { name: 'Ibuprofen', sold: 720, revenue: 21600 },
  { name: 'Aspirin', sold: 650, revenue: 13000 },
  { name: 'Metformin', sold: 590, revenue: 29500 },
];

export const mockCompanies = [
  { id: 1, name: 'PharmaCorp Ltd', contact: 'John Doe', phone: '555-0101', email: 'contact@pharmacorp.com', status: 'Active' },
  { id: 2, name: 'MediSupply Inc', contact: 'Jane Smith', phone: '555-0102', email: 'info@medisupply.com', status: 'Active' },
  { id: 3, name: 'HealthFirst Pharma', contact: 'Bob Johnson', phone: '555-0103', email: 'hello@healthfirst.com', status: 'Active' },
];

export const mockInventory = [
  { 
    id: 1, 
    name: 'Paracetamol 500mg', 
    category: 'Pain Relief', 
    company: 'PharmaCorp Ltd', 
    quantity: 5000, 
    price: 20, 
    expiryDate: '2025-12-31', 
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
    description: 'Effective pain and fever relief',
    dosage: '1-2 tablets every 4-6 hours'
  },
  { 
    id: 2, 
    name: 'Amoxicillin 250mg', 
    category: 'Antibiotic', 
    company: 'MediSupply Inc', 
    quantity: 150, 
    price: 40, 
    expiryDate: '2025-08-15', 
    status: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop',
    description: 'Broad-spectrum antibiotic',
    dosage: '1 capsule three times daily'
  },
  { 
    id: 3, 
    name: 'Ibuprofen 400mg', 
    category: 'Pain Relief', 
    company: 'HealthFirst Pharma', 
    quantity: 3000, 
    price: 30, 
    expiryDate: '2026-03-20', 
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=400&fit=crop',
    description: 'Anti-inflammatory pain reliever',
    dosage: '1 tablet every 6-8 hours'
  },
  { 
    id: 4, 
    name: 'Vitamin D3 1000IU', 
    category: 'Vitamins', 
    company: 'PharmaCorp Ltd', 
    quantity: 2500, 
    price: 25, 
    expiryDate: '2026-06-30', 
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1550572017-4fade1013aff?w=400&h=400&fit=crop',
    description: 'Essential vitamin D supplement',
    dosage: '1 tablet daily'
  },
  { 
    id: 5, 
    name: 'Omeprazole 20mg', 
    category: 'Cardiovascular', 
    company: 'MediSupply Inc', 
    quantity: 1800, 
    price: 35, 
    expiryDate: '2025-11-15', 
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&h=400&fit=crop',
    description: 'Proton pump inhibitor',
    dosage: '1 capsule before breakfast'
  },
  { 
    id: 6, 
    name: 'Metformin 500mg', 
    category: 'Cardiovascular', 
    company: 'HealthFirst Pharma', 
    quantity: 4200, 
    price: 28, 
    expiryDate: '2026-01-20', 
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1587854680352-936b22b91030?w=400&h=400&fit=crop',
    description: 'Type 2 diabetes medication',
    dosage: '1-2 tablets twice daily'
  },
];

export const mockPharmacies = [
  { id: 1, name: 'City Pharmacy', owner: 'Michael Brown', phone: '555-1001', address: '123 Main St', city: 'New York', status: 'Active' },
  { id: 2, name: 'MedCare Drugstore', owner: 'Sarah Wilson', phone: '555-1002', address: '456 Oak Ave', city: 'Los Angeles', status: 'Active' },
  { id: 3, name: 'QuickMeds', owner: 'David Lee', phone: '555-1003', address: '789 Elm St', city: 'Chicago', status: 'Active' },
];

export const mockOrders = [
  { id: 1001, pharmacy: 'City Pharmacy', date: '2025-10-27', items: 12, total: 5400, status: 'Completed' },
  { id: 1002, pharmacy: 'MedCare Drugstore', date: '2025-10-27', items: 8, total: 3200, status: 'Pending' },
  { id: 1003, pharmacy: 'QuickMeds', date: '2025-10-26', items: 15, total: 6750, status: 'Completed' },
];

export const mockReturns = [
  { id: 501, pharmacy: 'City Pharmacy', orderRef: 1001, date: '2025-10-26', items: 2, amount: 800, reason: 'Damaged', status: 'Processed' },
  { id: 502, pharmacy: 'MedCare Drugstore', orderRef: 1002, date: '2025-10-25', items: 1, amount: 400, reason: 'Expired', status: 'Pending' },
];

export const mockUsers = [
  { id: 1, name: 'John Admin', email: 'admin@pharmed.com', role: 'admin', status: 'Active' },
  { id: 2, name: 'Mary Manager', email: 'manager@pharmed.com', role: 'inventory_manager', status: 'Active' },
  { id: 3, name: 'Tom Clerk', email: 'clerk@pharmed.com', role: 'sales_clerk', status: 'Active' },
];
