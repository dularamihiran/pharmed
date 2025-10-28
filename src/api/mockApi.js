// Mock API service for development
import { mockUser, mockUsers } from './mockData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // Authentication
  async login(email, password) {
    await delay(500); // Simulate network delay

    // Demo users
    const users = [
      { 
        id: 1, 
        name: 'John Admin', 
        email: 'admin@pharmed.com', 
        password: 'admin123',
        role: 'admin', 
        token: 'mock-admin-token-12345' 
      },
      { 
        id: 2, 
        name: 'Mary Manager', 
        email: 'manager@pharmed.com', 
        password: 'manager123',
        role: 'inventory_manager', 
        token: 'mock-manager-token-67890' 
      },
      { 
        id: 3, 
        name: 'Tom Clerk', 
        email: 'clerk@pharmed.com', 
        password: 'clerk123',
        role: 'sales_clerk', 
        token: 'mock-clerk-token-11111' 
      },
    ];

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      const { password, ...userData } = user;
      return { data: userData };
    } else {
      throw { 
        response: { 
          data: { message: 'Invalid email or password' } 
        } 
      };
    }
  },

  // Other API methods can be added here as needed
};
