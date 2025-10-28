import React, { useState } from 'react';
import Table from '../../components/Table';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import ProductCard from '../../components/ProductCard';
import { mockInventory } from '../../api/mockData';
import toast from 'react-hot-toast';

const InventoryList = () => {
  const [inventory, setInventory] = useState(mockInventory);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  const [selectedItem, setSelectedItem] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    company: '',
    quantity: '',
    price: '',
    expiryDate: '',
  });

  const categories = ['All', 'Pain Relief', 'Antibiotic', 'Vitamins', 'Cardiovascular'];

  const columns = [
    { header: 'ID', field: 'id' },
    { header: 'Medicine Name', field: 'name' },
    { header: 'Category', field: 'category' },
    { header: 'Company', field: 'company' },
    { header: 'Quantity', field: 'quantity' },
    { header: 'Price ($)', field: 'price' },
    { header: 'Expiry Date', field: 'expiryDate' },
    { 
      header: 'Status', 
      field: 'status',
      render: (row) => (
        <span className={`px-2 py-1 rounded text-xs ${
          row.status === 'In Stock' ? 'bg-green-100 text-green-800' : 
          row.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {row.status}
        </span>
      )
    },
  ];

  const filteredInventory = filterCategory === 'All' 
    ? inventory 
    : inventory.filter(item => item.category === filterCategory);

  const handleAdd = () => {
    setSelectedItem(null);
    setFormData({ name: '', category: '', company: '', quantity: '', price: '', expiryDate: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (item) => {
    if (window.confirm(`Are you sure you want to delete ${item.name}?`)) {
      setInventory(inventory.filter(i => i.id !== item.id));
      toast.success('Medicine deleted successfully');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const status = formData.quantity > 500 ? 'In Stock' : 
                   formData.quantity > 200 ? 'Low Stock' : 'Out of Stock';
    
    if (selectedItem) {
      setInventory(inventory.map(i => 
        i.id === selectedItem.id ? { ...formData, id: i.id, status } : i
      ));
      toast.success('Medicine updated successfully');
    } else {
      const newItem = {
        ...formData,
        id: inventory.length + 1,
        status,
      };
      setInventory([...inventory, newItem]);
      toast.success('Medicine added successfully');
    }
    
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
        <h1 className="text-3xl font-bold text-light-text">Inventory Management</h1>
        <div className="flex gap-3">
          {/* View Mode Toggle */}
          <div className="flex bg-gray-50 border border-light-border rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 ${
                viewMode === 'grid' 
                  ? 'bg-primary-600 text-white shadow-md' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              Grid
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-2 rounded-md transition-all flex items-center gap-2 ${
                viewMode === 'table' 
                  ? 'bg-primary-600 text-white shadow-md' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Table
            </button>
          </div>
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Medicine
          </button>
        </div>
      </div>

      {/* Filter */}
      <div className="card mb-4">
        <div className="flex gap-2">
          <label className="font-medium text-light-text">Filter by Category:</label>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 rounded transition-all ${
                filterCategory === cat ? 'bg-primary-600 text-white shadow-md' : 'bg-gray-100 text-light-text hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInventory.map(item => (
            <ProductCard
              key={item.id}
              product={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onView={(product) => {
                setSelectedItem(product);
                setIsViewModalOpen(true);
              }}
            />
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="card">
          <Table
            columns={columns}
            data={filteredInventory}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedItem ? 'Edit Medicine' : 'Add Medicine'}
      >
        <form onSubmit={handleSubmit}>
          <FormInput
            label="Medicine Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <div className="mb-4">
            <label className="block text-sm font-medium text-light-text mb-1">
              Category <span className="text-red-400">*</span>
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select Category</option>
              {categories.filter(c => c !== 'All').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <FormInput
            label="Company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
          />
          <FormInput
            label="Quantity"
            name="quantity"
            type="number"
            value={formData.quantity}
            onChange={handleChange}
            required
          />
          <FormInput
            label="Price ($)"
            name="price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />
          <FormInput
            label="Expiry Date"
            name="expiryDate"
            type="date"
            value={formData.expiryDate}
            onChange={handleChange}
            required
          />
          
          <div className="flex gap-2 justify-end mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {selectedItem ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Details Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedItem(null);
        }}
        title="Medicine Details"
      >
        {selectedItem && (
          <div className="space-y-4">
            {/* Product Image */}
            <div className="relative h-64 rounded-lg overflow-hidden">
              <img 
                src={selectedItem.image} 
                alt={selectedItem.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&h=600&fit=crop';
                }}
              />
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-light-border">
              <div>
                <p className="text-sm text-light-muted mb-1">Medicine Name</p>
                <p className="text-lg font-semibold text-light-text">{selectedItem.name}</p>
              </div>
              <div>
                <p className="text-sm text-light-muted mb-1">Category</p>
                <p className="text-lg font-semibold text-primary-400">{selectedItem.category}</p>
              </div>
              <div>
                <p className="text-sm text-light-muted mb-1">Company</p>
                <p className="text-lg font-semibold text-light-text">{selectedItem.company}</p>
              </div>
              <div>
                <p className="text-sm text-light-muted mb-1">Status</p>
                <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${
                  selectedItem.status === 'In Stock' ? 'bg-green-100 text-green-800' : 
                  selectedItem.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {selectedItem.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-light-muted mb-1">Stock Quantity</p>
                <p className="text-2xl font-bold text-light-text">{selectedItem.quantity} <span className="text-sm text-light-muted">units</span></p>
              </div>
              <div>
                <p className="text-sm text-light-muted mb-1">Price</p>
                <p className="text-2xl font-bold text-primary-500">${selectedItem.price}</p>
              </div>
              <div>
                <p className="text-sm text-light-muted mb-1">Expiry Date</p>
                <p className="text-lg font-semibold text-light-text">{selectedItem.expiryDate}</p>
              </div>
              <div>
                <p className="text-sm text-light-muted mb-1">Product ID</p>
                <p className="text-lg font-mono text-light-text">{selectedItem.id}</p>
              </div>
            </div>

            {/* Description & Dosage */}
            {selectedItem.description && (
              <div className="pt-4 border-t border-light-border">
                <p className="text-sm text-light-muted mb-2">Description</p>
                <p className="text-light-text leading-relaxed">{selectedItem.description}</p>
              </div>
            )}

            {selectedItem.dosage && (
              <div className="pt-4 border-t border-light-border">
                <p className="text-sm text-light-muted mb-2">Dosage</p>
                <p className="text-light-text font-medium">{selectedItem.dosage}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 justify-end pt-4 border-t border-light-border">
              <button 
                onClick={() => {
                  setIsViewModalOpen(false);
                  handleEdit(selectedItem);
                }}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit Medicine
              </button>
              <button 
                onClick={() => {
                  setIsViewModalOpen(false);
                  setSelectedItem(null);
                }}
                className="btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default InventoryList;
