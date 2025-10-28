import React, { useState } from 'react';
import Table from '../../components/Table';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import { mockPharmacies } from '../../api/mockData';
import toast from 'react-hot-toast';

const PharmacyList = () => {
  const [pharmacies, setPharmacies] = useState(mockPharmacies);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    owner: '',
    phone: '',
    address: '',
    city: '',
    email: '',
  });

  const columns = [
    { header: 'ID', field: 'id' },
    { header: 'Pharmacy Name', field: 'name' },
    { header: 'Owner', field: 'owner' },
    { header: 'Phone', field: 'phone' },
    { header: 'City', field: 'city' },
    { 
      header: 'Status', 
      field: 'status',
      render: (row) => (
        <span className={`px-2 py-1 rounded text-xs ${
          row.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {row.status}
        </span>
      )
    },
  ];

  const handleAdd = () => {
    setSelectedPharmacy(null);
    setFormData({ name: '', owner: '', phone: '', address: '', city: '', email: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (pharmacy) => {
    setSelectedPharmacy(pharmacy);
    setFormData(pharmacy);
    setIsModalOpen(true);
  };

  const handleDelete = (pharmacy) => {
    if (window.confirm(`Are you sure you want to delete ${pharmacy.name}?`)) {
      setPharmacies(pharmacies.filter(p => p.id !== pharmacy.id));
      toast.success('Pharmacy deleted successfully');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (selectedPharmacy) {
      setPharmacies(pharmacies.map(p => 
        p.id === selectedPharmacy.id ? { ...formData, id: p.id, status: p.status } : p
      ));
      toast.success('Pharmacy updated successfully');
    } else {
      const newPharmacy = {
        ...formData,
        id: pharmacies.length + 1,
        status: 'Active',
      };
      setPharmacies([...pharmacies, newPharmacy]);
      toast.success('Pharmacy added successfully');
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
        <h1 className="text-3xl font-bold text-light-text">Pharmacy Management</h1>
        <button onClick={handleAdd} className="btn-primary">
          + Add Pharmacy
        </button>
      </div>

      <div className="card">
        <Table
          columns={columns}
          data={pharmacies}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedPharmacy ? 'Edit Pharmacy' : 'Add Pharmacy'}
      >
        <form onSubmit={handleSubmit}>
          <FormInput
            label="Pharmacy Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <FormInput
            label="Owner Name"
            name="owner"
            value={formData.owner}
            onChange={handleChange}
            required
          />
          <FormInput
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <FormInput
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <FormInput
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <FormInput
            label="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          />
          
          <div className="flex gap-2 justify-end mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {selectedPharmacy ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PharmacyList;
