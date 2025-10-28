import React, { useState } from 'react';
import Table from '../../components/Table';
import Modal from '../../components/Modal';
import FormInput from '../../components/FormInput';
import { mockUsers } from '../../api/mockData';
import toast from 'react-hot-toast';

const Settings = () => {
  const [users, setUsers] = useState(mockUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    password: '',
  });

  const columns = [
    { header: 'ID', field: 'id' },
    { header: 'Name', field: 'name' },
    { header: 'Email', field: 'email' },
    { 
      header: 'Role', 
      field: 'role',
      render: (row) => (
        <span className="capitalize">{row.role.replace('_', ' ')}</span>
      )
    },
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
    setSelectedUser(null);
    setFormData({ name: '', email: '', role: '', password: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setFormData({ ...user, password: '' });
    setIsModalOpen(true);
  };

  const handleDelete = (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      setUsers(users.filter(u => u.id !== user.id));
      toast.success('User deleted successfully');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (selectedUser) {
      setUsers(users.map(u => 
        u.id === selectedUser.id ? { ...formData, id: u.id, status: u.status } : u
      ));
      toast.success('User updated successfully');
    } else {
      const newUser = {
        ...formData,
        id: users.length + 1,
        status: 'Active',
      };
      setUsers([...users, newUser]);
      toast.success('User added successfully');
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
      <h1 className="text-3xl font-bold text-light-text mb-6">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Management */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-light-text">User Management</h2>
              <button onClick={handleAdd} className="btn-primary">
                + Add User
              </button>
            </div>

            <Table
              columns={columns}
              data={users}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>

        {/* System Settings */}
        <div className="lg:col-span-1">
          <div className="card mb-6">
            <h2 className="text-xl font-semibold text-light-text mb-4">System Info</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-light-muted">System Version</p>
                <p className="font-semibold text-light-text">v1.0.0</p>
              </div>
              <div>
                <p className="text-sm text-light-muted">Database Status</p>
                <p className="font-semibold text-green-400">Connected</p>
              </div>
              <div>
                <p className="text-sm text-light-muted">Last Backup</p>
                <p className="font-semibold text-light-text">2025-10-27 10:30 AM</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-light-text mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <button className="w-full btn-primary text-sm">
                Backup Database
              </button>
              <button className="w-full btn-secondary text-sm">
                View Activity Log
              </button>
              <button className="w-full btn-secondary text-sm">
                System Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit User Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedUser ? 'Edit User' : 'Add User'}
      >
        <form onSubmit={handleSubmit}>
          <FormInput
            label="Full Name"
            name="name"
            value={formData.name}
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
          <div className="mb-4">
            <label className="block text-sm font-medium text-light-text mb-1">
              Role <span className="text-red-400">*</span>
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="inventory_manager">Inventory Manager</option>
              <option value="sales_clerk">Sales Clerk</option>
            </select>
          </div>
          <FormInput
            label={selectedUser ? 'New Password (leave blank to keep current)' : 'Password'}
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required={!selectedUser}
          />
          
          <div className="flex gap-2 justify-end mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {selectedUser ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Settings;
