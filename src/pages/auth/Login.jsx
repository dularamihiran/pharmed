import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import FormInput from '../../components/FormInput';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // For demo purposes, use mock login
      // In production, this will call the actual API
      if (formData.email && formData.password) {
        await login(formData.email, formData.password);
      }
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="bg-white border border-light-border rounded-xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600 mb-2">PharMed System</h1>
          <p className="text-light-muted">Pharmacy Management Solution</p>
        </div>

        <form onSubmit={handleSubmit}>
          <FormInput
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <FormInput
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary mt-4 disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link to="/forgot-password" className="text-primary-500 hover:text-primary-400 text-sm">
            Forgot Password?
          </Link>
        </div>

        <div className="mt-6 p-4 bg-light-hover border border-light-border rounded-lg">
          <p className="text-sm font-semibold text-light-text mb-2">Demo Credentials:</p>
          <ul className="text-xs text-light-muted space-y-1">
            <li>Admin: admin@pharmed.com / admin123</li>
            <li>Manager: manager@pharmed.com / manager123</li>
            <li>Clerk: clerk@pharmed.com / clerk123</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
