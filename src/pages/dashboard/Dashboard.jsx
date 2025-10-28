import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockDashboardStats, mockSalesData, mockTopMedicines } from '../../api/mockData';

const Dashboard = () => {
  const stats = mockDashboardStats;

  const statCards = [
    { title: 'Total Medicines', value: stats.totalMedicines, icon: '💊', color: 'bg-blue-500' },
    { title: 'Active Pharmacies', value: stats.activePharmacies, icon: '🏪', color: 'bg-green-500' },
    { title: 'Low Stock Items', value: stats.lowStockItems, icon: '⚠️', color: 'bg-yellow-500' },
    { title: "Today's Orders", value: stats.todayOrders, icon: '📦', color: 'bg-purple-500' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-light-text mb-6">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="card flex items-center hover:shadow-2xl transition-shadow">
            <div className={`${stat.color} text-white text-3xl p-4 rounded-lg mr-4 shadow-lg`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-light-muted text-sm">{stat.title}</p>
              <p className="text-2xl font-bold text-light-text">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Sales & Purchases */}
        <div className="card hover:shadow-2xl transition-shadow">
          <h2 className="text-xl font-semibold text-light-text mb-4">Monthly Sales & Purchases</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockSalesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2438" />
              <XAxis dataKey="month" stroke="#9687a8" />
              <YAxis stroke="#9687a8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1a1625', 
                  border: '1px solid #2d2438',
                  borderRadius: '8px',
                  color: '#e5e1ec'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#7d5fb8" strokeWidth={3} />
              <Line type="monotone" dataKey="purchases" stroke="#f59e0b" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Selling Medicines */}
        <div className="card hover:shadow-2xl transition-shadow">
          <h2 className="text-xl font-semibold text-light-text mb-4">Top Selling Medicines</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockTopMedicines}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2438" />
              <XAxis dataKey="name" stroke="#9687a8" />
              <YAxis stroke="#9687a8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1a1625', 
                  border: '1px solid #2d2438',
                  borderRadius: '8px',
                  color: '#e5e1ec'
                }}
              />
              <Legend />
              <Bar dataKey="sold" fill="#7d5fb8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card hover:shadow-2xl transition-shadow">
        <h2 className="text-xl font-semibold text-light-text mb-4">Quick Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
            <p className="text-sm text-gray-600">Monthly Revenue</p>
            <p className="text-2xl font-bold text-primary-600">${stats.monthlyRevenue.toLocaleString()}</p>
          </div>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-gray-600">Monthly Orders</p>
            <p className="text-2xl font-bold text-green-600">{stats.monthlyOrders}</p>
          </div>
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <p className="text-sm text-gray-600">Average Order Value</p>
            <p className="text-2xl font-bold text-purple-600">
              ${(stats.monthlyRevenue / stats.monthlyOrders).toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
