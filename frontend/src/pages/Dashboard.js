import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { AuthContext } from '../context/AuthContext';
import { FiUsers, FiUserPlus, FiUserCheck, FiCheckCircle, FiXCircle, FiTrendingUp, FiPieChart, FiInbox } from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [recentLeads, setRecentLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, leadsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/leads/stats/dashboard'),
        axios.get('http://localhost:5000/api/leads')
      ]);
      setStats(statsRes.data);
      setRecentLeads(leadsRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  // Prepare chart data
  const pieData = [
    { name: 'New', value: stats?.newLeads || 0, color: '#f57c00' },
    { name: 'Contacted', value: stats?.contactedLeads || 0, color: '#1976d2' },
    { name: 'Qualified', value: stats?.qualifiedLeads || 0, color: '#7b1fa2' },
    { name: 'Converted', value: stats?.convertedLeads || 0, color: '#388e3c' },
    { name: 'Lost', value: stats?.lostLeads || 0, color: '#d32f2f' }
  ];

  const barData = [
    { name: 'New', count: stats?.newLeads || 0, fill: '#f57c00' },
    { name: 'Contacted', count: stats?.contactedLeads || 0, fill: '#1976d2' },
    { name: 'Qualified', count: stats?.qualifiedLeads || 0, fill: '#7b1fa2' },
    { name: 'Converted', count: stats?.convertedLeads || 0, fill: '#388e3c' },
    { name: 'Lost', count: stats?.lostLeads || 0, fill: '#d32f2f' }
  ];

  const conversionRate = stats?.totalLeads > 0 
    ? ((stats?.convertedLeads / stats?.totalLeads) * 100).toFixed(1) 
    : 0;

  return (
    <div>
      <Navbar />
      <div className="container">
        <motion.div 
          className="dashboard-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Welcome back, {user?.name}! 👋</h1>
          <p>Here's what's happening with your leads today</p>
        </motion.div>

        <div className="stats-grid">
          <motion.div 
            className="stat-card total"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="stat-icon"><FiUsers /></div>
            <div className="stat-content">
              <h3>Total Leads</h3>
              <p className="stat-number">{stats?.totalLeads || 0}</p>
            </div>
          </motion.div>

          <motion.div 
            className="stat-card new"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="stat-icon"><FiUserPlus /></div>
            <div className="stat-content">
              <h3>New Leads</h3>
              <p className="stat-number">{stats?.newLeads || 0}</p>
            </div>
          </motion.div>

          <motion.div 
            className="stat-card qualified"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="stat-icon"><FiUserCheck /></div>
            <div className="stat-content">
              <h3>Qualified</h3>
              <p className="stat-number">{stats?.qualifiedLeads || 0}</p>
            </div>
          </motion.div>

          <motion.div 
            className="stat-card converted"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="stat-icon"><FiCheckCircle /></div>
            <div className="stat-content">
              <h3>Converted</h3>
              <p className="stat-number">{stats?.convertedLeads || 0}</p>
            </div>
          </motion.div>

          <motion.div 
            className="stat-card lost"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="stat-icon"><FiXCircle /></div>
            <div className="stat-content">
              <h3>Lost</h3>
              <p className="stat-number">{stats?.lostLeads || 0}</p>
            </div>
          </motion.div>
        </div>

        <div className="charts-grid">
          <div className="chart-card">
            <h2><FiPieChart /> Lead Status Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h2><FiTrendingUp /> Lead Status Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }} 
                />
                <Legend />
                <Bar dataKey="count" fill="#667eea" radius={[8, 8, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h2>📊 Recent Leads</h2>
          {recentLeads.length === 0 ? (
            <div className="empty-state">
              <FiInbox />
              <p>
                {user?.role === 'admin' 
                  ? 'No leads yet. Create your first lead to get started!'
                  : 'No leads assigned to you yet. Please contact admin.'}
              </p>
              {user?.role === 'admin' && (
                <motion.button 
                  className="btn btn-primary" 
                  onClick={() => window.location.href = '/leads'}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ marginTop: '20px' }}
                >
                  <FiUserPlus /> Create Your First Lead
                </motion.button>
              )}
            </div>
          ) : (
            <div className="table-responsive">
              <table className="leads-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Source</th>
                    <th>Status</th>
                    {user?.role === 'admin' && <th>Assigned To</th>}
                  </tr>
                </thead>
                <tbody>
                  {recentLeads.map(lead => (
                    <tr key={lead._id}>
                      <td><strong>{lead.name}</strong></td>
                      <td>{lead.email}</td>
                      <td>{lead.phone}</td>
                      <td>{lead.source}</td>
                      <td>
                        <span className={`badge badge-${lead.status.toLowerCase()}`}>
                          {lead.status}
                        </span>
                      </td>
                      {user?.role === 'admin' && (
                        <td>{lead.assignedTo?.name || 'Unassigned'}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {stats?.totalLeads > 0 && (
          <div className="card" style={{ marginTop: '24px', textAlign: 'center' }}>
            <h2>🎯 Conversion Rate</h2>
            <div style={{ fontSize: '48px', fontWeight: '800', color: '#388e3c', marginTop: '16px' }}>
              {conversionRate}%
            </div>
            <p style={{ color: '#666', marginTop: '8px' }}>
              {stats?.convertedLeads} out of {stats?.totalLeads} leads converted
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
