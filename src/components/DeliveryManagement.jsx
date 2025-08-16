import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

const DeliveryManagement = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null); // ✅ Success state
  const [showForm, setShowForm] = useState(false);
  const [editingDelivery, setEditingDelivery] = useState(null);

  const [formData, setFormData] = useState({
    deliveryId: '',
    orderId: '',
    customer: '',
    address: '',
    assignedTo: '',
    scheduledDate: '',
    status: 'Pending'
  });

  // Fetch all deliveries
  const fetchDeliveries = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/deliveries`);
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setDeliveries(data);
    } catch (err) {
      setError('Failed to fetch deliveries');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeliveries();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = editingDelivery ? 'PUT' : 'POST';
      const url = editingDelivery 
        ? `${API_BASE_URL}/deliveries/${editingDelivery._id}` 
        : `${API_BASE_URL}/deliveries`;
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) throw new Error('Failed to save');
      
      fetchDeliveries();
      resetForm();
      setShowForm(false);

      // ✅ Show success message
      setSuccess(editingDelivery ? 'Delivery updated successfully!' : 'Delivery added successfully!');
      setTimeout(() => setSuccess(null), 3000);

    } catch (err) {
      setError('Failed to save delivery');
      console.error('Error:', err);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      deliveryId: '',
      orderId: '',
      customer: '',
      address: '',
      assignedTo: '',
      scheduledDate: '',
      status: 'Pending'
    });
    setEditingDelivery(null);
  };

  // Edit delivery
  const handleEdit = (delivery) => {
    setFormData({
      deliveryId: delivery.deliveryId,
      orderId: delivery.orderId,
      customer: delivery.customer,
      address: delivery.address,
      assignedTo: delivery.assignedTo,
      scheduledDate: delivery.scheduledDate
        ? new Date(delivery.scheduledDate).toISOString().split('T')[0]
        : '',
      status: delivery.status
    });
    setEditingDelivery(delivery);
    setShowForm(true);
  };

  // Delete delivery
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this delivery?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/deliveries/${id}`, {
          method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete');
        fetchDeliveries();
      } catch (err) {
        setError('Failed to delete delivery');
        console.error('Error:', err);
      }
    }
  };

  // Update status
  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_BASE_URL}/deliveries/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!response.ok) throw new Error('Failed to update');
      fetchDeliveries();
    } catch (err) {
      setError('Failed to update status');
      console.error('Error:', err);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <div>Loading deliveries...</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', padding: '32px' }}>
          
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1a202c', margin: '0' }} className='text-white-500 bg-gray-100' >
                Delivery Management
              </h1>
              <p style={{ color: '#718096', margin: '8px 0 0 0', fontSize: '16px' }}>
                Track and manage order deliveries
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowForm(!showForm)}
                style={{
                  backgroundColor: '#3182ce',
                  color: 'white',
                  padding: '12px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: '500'
                }}
              >
                <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Assign Delivery
              </button>
              <button style={{
                backgroundColor: '#edf2f7',
                color: '#4a5568',
                padding: '12px 20px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: '500'
              }}>
                <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Generate Report
              </button>
            </div>
          </div>

          {/* ✅ Success Message */}
          {success && (
            <div style={{
              backgroundColor: '#c6f6d5',
              border: '1px solid #9ae6b4',
              color: '#2f855a',
              padding: '16px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontWeight: '500'
            }}>
              {success}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div style={{
              backgroundColor: '#fed7d7',
              border: '1px solid #feb2b2',
              color: '#c53030',
              padding: '16px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontWeight: '500'
            }}>
              {error}
            </div>
          )}

          {/* Add/Edit Form */}
          {showForm && (
            <div style={{
              backgroundColor: '#f7fafc',
              padding: '24px',
              borderRadius: '12px',
              marginBottom: '32px',
              border: '1px solid #e2e8f0'
            }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: '#2d3748' }}>
                {editingDelivery ? 'Edit Delivery' : 'Add New Delivery'}
              </h3>
              <form onSubmit={handleSubmit}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '16px',
                  marginBottom: '20px'
                }}>
                  <input type="text" name="deliveryId" placeholder="Delivery ID" value={formData.deliveryId} onChange={handleInputChange} style={{ padding: '12px', border: '1px solid #cbd5e0', borderRadius: '8px', fontSize: '14px' }} required />
                  <input type="text" name="orderId" placeholder="Order ID" value={formData.orderId} onChange={handleInputChange} style={{ padding: '12px', border: '1px solid #cbd5e0', borderRadius: '8px', fontSize: '14px' }} required />
                  <input type="text" name="customer" placeholder="Customer Name" value={formData.customer} onChange={handleInputChange} style={{ padding: '12px', border: '1px solid #cbd5e0', borderRadius: '8px', fontSize: '14px' }} required />
                  <input type="text" name="address" placeholder="Delivery Address" value={formData.address} onChange={handleInputChange} style={{ padding: '12px', border: '1px solid #cbd5e0', borderRadius: '8px', fontSize: '14px' }} required />
                  <input type="text" name="assignedTo" placeholder="Assigned To" value={formData.assignedTo} onChange={handleInputChange} style={{ padding: '12px', border: '1px solid #cbd5e0', borderRadius: '8px', fontSize: '14px' }} required />
                  <input type="date" name="scheduledDate" value={formData.scheduledDate} onChange={handleInputChange} style={{ padding: '12px', border: '1px solid #cbd5e0', borderRadius: '8px', fontSize: '14px' }} required />
                  <select name="status" value={formData.status} onChange={handleInputChange} style={{ padding: '12px', border: '1px solid #cbd5e0', borderRadius: '8px', fontSize: '14px' }} >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button type="submit" style={{ backgroundColor: '#38a169', color: 'white', padding: '12px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '500' }}>
                    {editingDelivery ? 'Update' : 'Add'} Delivery
                  </button>
                  <button type="button" onClick={() => { setShowForm(false); resetForm(); }} style={{ backgroundColor: '#718096', color: 'white', padding: '12px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '500' }}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Table */}
          <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
              <thead>
                <tr style={{ backgroundColor: '#f7fafc' }}>
                  <th style={tableHeader}>DELIVERY ID</th>
                  <th style={tableHeader}>ORDER ID</th>
                  <th style={tableHeader}>CUSTOMER</th>
                  <th style={tableHeader}>ADDRESS</th>
                  <th style={tableHeader}>ASSIGNED TO</th>
                  <th style={tableHeader}>SCHEDULED DATE</th>
                  <th style={tableHeader}>STATUS</th>
                  <th style={tableHeader}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {deliveries.map((delivery) => (
                  <tr key={delivery._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={tableCell}>{delivery.deliveryId}</td>
                    <td style={tableCell}>{delivery.orderId}</td>
                    <td style={tableCell}>{delivery.customer}</td>
                    <td style={tableCell}>{delivery.address}</td>
                    <td style={tableCell}>{delivery.assignedTo}</td>
                    <td style={tableCell}>{new Date(delivery.scheduledDate).toLocaleDateString()}</td>
                    <td style={{ padding: '16px' }}>
                      <select value={delivery.status} onChange={(e) => handleStatusChange(delivery._id, e.target.value)} style={{ padding: '6px 8px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }} className={`${delivery?.status === "Pending" ? "bg-gray-200" : delivery?.status === "In Progress" ? "bg-yellow-500" : delivery?.status === "Delivered" ? "bg-green-500" : "bg-red-500" }`}>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => handleEdit(delivery)} style={{ color: '#3182ce', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '500', padding: '4px 8px', borderRadius: '4px' }}>
                          Edit
                        </button>
                        <button onClick={() => handleDelete(delivery._id)} style={{ color: '#e53e3e', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '500', padding: '4px 8px', borderRadius: '4px' }}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {deliveries.length === 0 && !loading && (
              <div style={{ textAlign: 'center', padding: '48px 24px', color: '#718096', fontSize: '16px' }}>
                No deliveries found. Add your first delivery to get started.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const tableHeader = {
  textAlign: 'left',
  padding: '16px',
  color: '#4a5568',
  fontWeight: '600',
  fontSize: '12px',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  borderBottom: '1px solid #e2e8f0'
};

const tableCell = {
  padding: '16px',
  color: '#2d3748',
  fontSize: '14px'
};

export default DeliveryManagement;