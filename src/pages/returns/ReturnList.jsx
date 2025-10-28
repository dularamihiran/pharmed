import React, { useState } from 'react';
import Table from '../../components/Table';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import { mockReturns, mockPharmacies } from '../../api/mockData';
import toast from 'react-hot-toast';

const ReturnList = () => {
  const [returns, setReturns] = useState(mockReturns);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    pharmacyId: '',
    orderRef: '',
    reason: '',
    amount: '',
  });

  const columns = [
    { header: 'Return ID', field: 'id' },
    { header: 'Pharmacy', field: 'pharmacy' },
    { header: 'Order Ref', field: 'orderRef' },
    { header: 'Date', field: 'date' },
    { header: 'Items', field: 'items' },
    { 
      header: 'Amount ($)', 
      field: 'amount',
      render: (row) => `$${row.amount.toLocaleString()}`
    },
    { header: 'Reason', field: 'reason' },
    { 
      header: 'Status', 
      field: 'status',
      render: (row) => (
        <span className={`px-2 py-1 rounded text-xs ${
          row.status === 'Processed' ? 'bg-green-100 text-green-800' : 
          row.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {row.status}
        </span>
      )
    },
  ];

  const handleAdd = () => {
    setFormData({ pharmacyId: '', orderRef: '', reason: '', amount: '' });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const pharmacy = mockPharmacies.find(p => p.id === parseInt(formData.pharmacyId));
    
    const newReturn = {
      id: returns.length + 501,
      pharmacy: pharmacy?.name || 'Unknown',
      orderRef: formData.orderRef,
      date: new Date().toISOString().split('T')[0],
      items: 1,
      amount: parseFloat(formData.amount),
      reason: formData.reason,
      status: 'Pending',
    };
    
    setReturns([newReturn, ...returns]);
    toast.success('Return request created successfully');
    setIsModalOpen(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-light-text">Sales Returns</h1>
        <button onClick={handleAdd} className="btn-primary">
          + New Return
        </button>
      </div>

      <div className="card">
        <Table
          columns={columns}
          data={returns}
        />
      </div>

      {/* Add Return Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="New Sales Return"
      >
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-light-text mb-1">
              Select Pharmacy <span className="text-red-400">*</span>
            </label>
            <select
              name="pharmacyId"
              value={formData.pharmacyId}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Choose Pharmacy</option>
              {mockPharmacies.map(pharmacy => (
                <option key={pharmacy.id} value={pharmacy.id}>
                  {pharmacy.name}
                </option>
              ))}
            </select>
          </div>

          <FormInput
            label="Order Reference"
            name="orderRef"
            value={formData.orderRef}
            onChange={handleChange}
            placeholder="e.g., 1001"
            required
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-light-text mb-1">
              Reason <span className="text-red-400">*</span>
            </label>
            <select
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select Reason</option>
              <option value="Damaged">Damaged</option>
              <option value="Expired">Expired</option>
              <option value="Wrong Item">Wrong Item</option>
              <option value="Quality Issue">Quality Issue</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <FormInput
            label="Amount ($)"
            name="amount"
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={handleChange}
            required
          />
          
          <div className="flex gap-2 justify-end mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Submit Return
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ReturnList;
