import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Table from '../../components/Table';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import { mockCompanies } from '../../api/mockData';
import toast from 'react-hot-toast';

const CompanyList = () => {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState(mockCompanies);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    phone: '',
    email: '',
    address: '',
  });

  const columns = [
    { header: 'ID', field: 'id' },
    { header: 'Company Name', field: 'name' },
    { header: 'Contact Person', field: 'contact' },
    { header: 'Phone', field: 'phone' },
    { header: 'Email', field: 'email' },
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
    setSelectedCompany(null);
    setFormData({ name: '', contact: '', phone: '', email: '', address: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (company) => {
    setSelectedCompany(company);
    setFormData(company);
    setIsModalOpen(true);
  };

  const handleDelete = (company) => {
    if (window.confirm(`Are you sure you want to delete ${company.name}?`)) {
      setCompanies(companies.filter(c => c.id !== company.id));
      toast.success('Company deleted successfully');
    }
  };

  const handleView = (company) => {
    navigate(`/companies/${company.id}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (selectedCompany) {
      // Update
      setCompanies(companies.map(c => 
        c.id === selectedCompany.id ? { ...formData, id: c.id, status: c.status } : c
      ));
      toast.success('Company updated successfully');
    } else {
      // Add new
      const newCompany = {
        ...formData,
        id: companies.length + 1,
        status: 'Active',
      };
      setCompanies([...companies, newCompany]);
      toast.success('Company added successfully');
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
        <h1 className="text-3xl font-bold text-light-text">Medicine Companies</h1>
        <button onClick={handleAdd} className="btn-primary">
          + Add Company
        </button>
      </div>

      <div className="card">
        <Table
          columns={columns}
          data={companies}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedCompany ? 'Edit Company' : 'Add Company'}
      >
        <form onSubmit={handleSubmit}>
          <FormInput
            label="Company Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <FormInput
            label="Contact Person"
            name="contact"
            value={formData.contact}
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
            required
          />
          <FormInput
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
          
          <div className="flex gap-2 justify-end mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {selectedCompany ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CompanyList;
