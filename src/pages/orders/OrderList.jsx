import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Table from '../../components/Table';
import { mockOrders } from '../../api/mockData';

const OrderList = () => {
  const navigate = useNavigate();
  const [orders] = useState(mockOrders);

  const columns = [
    { header: 'Order ID', field: 'id' },
    { header: 'Pharmacy', field: 'pharmacy' },
    { header: 'Date', field: 'date' },
    { header: 'Items', field: 'items' },
    { 
      header: 'Total ($)', 
      field: 'total',
      render: (row) => `$${row.total.toLocaleString()}`
    },
    { 
      header: 'Status', 
      field: 'status',
      render: (row) => (
        <span className={`px-2 py-1 rounded text-xs ${
          row.status === 'Completed' ? 'bg-green-100 text-green-800' : 
          row.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {row.status}
        </span>
      )
    },
  ];

  const handleView = (order) => {
    navigate(`/orders/${order.id}`);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-light-text">Orders & Sales</h1>
        <button 
          onClick={() => navigate('/orders/new')} 
          className="btn-primary"
        >
          + New Order
        </button>
      </div>

      <div className="card">
        <Table
          columns={columns}
          data={orders}
          onView={handleView}
        />
      </div>
    </div>
  );
};

export default OrderList;
