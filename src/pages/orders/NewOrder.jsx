import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormInput from '../../components/FormInput';
import { mockPharmacies, mockInventory } from '../../api/mockData';
import toast from 'react-hot-toast';

const NewOrder = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    pharmacyId: '',
    items: [],
  });
  const [selectedMedicine, setSelectedMedicine] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleAddItem = () => {
    if (!selectedMedicine || !quantity || quantity <= 0) {
      toast.error('Please select medicine and enter valid quantity');
      return;
    }

    const medicine = mockInventory.find(m => m.id === parseInt(selectedMedicine));
    if (!medicine) return;

    if (parseInt(quantity) > medicine.quantity) {
      toast.error('Insufficient stock available');
      return;
    }

    const newItem = {
      id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      quantity: parseInt(quantity),
      total: medicine.price * parseInt(quantity),
    };

    setFormData({
      ...formData,
      items: [...formData.items, newItem],
    });

    setSelectedMedicine('');
    setQuantity('');
  };

  const handleRemoveItem = (index) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index),
    });
  };

  const calculateTotal = () => {
    return formData.items.reduce((sum, item) => sum + item.total, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.pharmacyId) {
      toast.error('Please select a pharmacy');
      return;
    }

    if (formData.items.length === 0) {
      toast.error('Please add at least one item');
      return;
    }

    // Simulate order creation
    toast.success('Order created successfully!');
    navigate('/orders');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-light-text mb-6">New Order</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Details */}
          <div className="lg:col-span-2">
            <div className="card mb-6">
              <h2 className="text-xl font-semibold text-light-text mb-4">Order Details</h2>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-light-text mb-1">
                  Select Pharmacy <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.pharmacyId}
                  onChange={(e) => setFormData({ ...formData, pharmacyId: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Choose Pharmacy</option>
                  {mockPharmacies.map(pharmacy => (
                    <option key={pharmacy.id} value={pharmacy.id}>
                      {pharmacy.name} - {pharmacy.city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Add Items */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold text-light-text mb-4">Add Items</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <select
                    value={selectedMedicine}
                    onChange={(e) => setSelectedMedicine(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select Medicine</option>
                    {mockInventory.map(medicine => (
                      <option key={medicine.id} value={medicine.id}>
                        {medicine.name} - ${medicine.price} (Stock: {medicine.quantity})
                      </option>
                    ))}
                  </select>
                </div>
                <FormInput
                  placeholder="Quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
              
              <button
                type="button"
                onClick={handleAddItem}
                className="btn-primary mt-4"
              >
                Add to Order
              </button>
            </div>

            {/* Order Items */}
            <div className="card">
              <h2 className="text-xl font-semibold text-light-text mb-4">Order Items</h2>
              
              {formData.items.length === 0 ? (
                <p className="text-light-muted text-center py-4">No items added yet</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-light-hover">
                      <tr>
                        <th className="px-4 py-2 text-left text-light-text">Medicine</th>
                        <th className="px-4 py-2 text-left text-light-text">Price</th>
                        <th className="px-4 py-2 text-left text-light-text">Quantity</th>
                        <th className="px-4 py-2 text-left text-light-text">Total</th>
                        <th className="px-4 py-2"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {formData.items.map((item, index) => (
                        <tr key={index} className="border-b border-light-border">
                          <td className="px-4 py-2 text-light-text">{item.name}</td>
                          <td className="px-4 py-2 text-light-text">${item.price}</td>
                          <td className="px-4 py-2 text-light-text">{item.quantity}</td>
                          <td className="px-4 py-2 text-light-text">${item.total}</td>
                          <td className="px-4 py-2">
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(index)}
                              className="text-red-400 hover:text-red-300"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-6">
              <h2 className="text-xl font-semibold text-light-text mb-4">Order Summary</h2>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-light-muted">Items:</span>
                  <span className="font-semibold text-light-text">{formData.items.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-muted">Subtotal:</span>
                  <span className="font-semibold text-light-text">${calculateTotal()}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-light-border pt-2">
                  <span className="text-light-text">Total:</span>
                  <span className="text-primary-500">${calculateTotal()}</span>
                </div>
              </div>

              <button type="submit" className="w-full btn-primary mb-2">
                Create Order
              </button>
              <button
                type="button"
                onClick={() => navigate('/orders')}
                className="w-full btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default NewOrder;
