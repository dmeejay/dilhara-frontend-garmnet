import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

// Tracking Modal Component
const TrackingModal = ({ delivery, onClose }) => {
  const [customerEmail, setCustomerEmail] = useState(delivery?.customerEmail || '');
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return '#d69e2e';
      case 'In Progress':
        return '#f6ad55';
      case 'Delivered':
        return '#38a169';
      case 'Cancelled':
        return '#e53e3e';
      default:
        return '#718096';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return '⏳';
      case 'In Progress':
        return '🚛';
      case 'Delivered':
        return '✅';
      case 'Cancelled':
        return '❌';
      default:
        return '📦';
    }
  };

 const handleSendEmail = async () => {
  if (!customerEmail) {
    alert('Please enter customer email address');
    return;
  }

  setSendingEmail(true);
  try {
    const response = await fetch(`${API_BASE_URL}/send-tracking-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        delivery,
        customerEmail
      }),
    });

    // Get response text for better error details
    const responseData = await response.text();
    
    if (response.ok) {
      setEmailSent(true);
      setTimeout(() => setEmailSent(false), 3000);
    } else {
      // Log detailed error information
      console.error('Email API Error:', {
        status: response.status,
        statusText: response.statusText,
        response: responseData
      });
      
      throw new Error(`Failed to send email: ${response.status} ${response.statusText}`);
    }
  } catch (error) {
    console.error('Email sending error:', error);
    
    // More specific error messages
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      alert('Network error: Unable to connect to email service. Please check your connection.');
    } else {
      alert(`Failed to send email: ${error.message}`);
    }
  } finally {
    setSendingEmail(false);
  }
};
  return (
    <div style={{
      position: 'fixed',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '32px',
        maxWidth: '500px',
        width: '90%',
        maxHeight: '80vh',
        overflowY: 'auto',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '24px',
          borderBottom: '1px solid #e2e8f0',
          paddingBottom: '16px'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1a202c', margin: '0' }}>
            📍 Order Tracking
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#718096',
              padding: '0',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#f7fafc'}
            onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
          >
            ×
          </button>
        </div>

        {/* Order Details Card */}
        <div style={{
          backgroundColor: '#f7fafc',
          padding: '24px',
          borderRadius: '12px',
          marginBottom: '24px',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ 
            fontSize: '18px', 
            fontWeight: '600', 
            marginBottom: '16px', 
            color: '#2d3748',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            📦 Order Details
          </h3>
          
          <div style={{ display: 'grid', gap: '12px', fontSize: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '600', color: '#4a5568' }}>Order ID:</span>
              <span style={{ color: '#2d3748' }}>{delivery.orderId}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '600', color: '#4a5568' }}>Delivery ID:</span>
              <span style={{ color: '#2d3748' }}>{delivery.deliveryId}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '600', color: '#4a5568' }}>Customer:</span>
              <span style={{ color: '#2d3748' }}>{delivery.customer}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '600', color: '#4a5568' }}>Current Status:</span>
              <span style={{ 
                color: getStatusColor(delivery.status),
                fontWeight: '600',
                backgroundColor: getStatusColor(delivery.status) + '20',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '13px'
              }}>
                {getStatusIcon(delivery.status)} {delivery.status}
              </span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '600', color: '#4a5568' }}>Assigned To:</span>
              <span style={{ color: '#2d3748' }}>{delivery.assignedTo}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '600', color: '#4a5568' }}>Scheduled Date:</span>
              <span style={{ color: '#2d3748' }}>{new Date(delivery.scheduledDate).toLocaleDateString()}</span>
            </div>
            
            <div style={{ marginTop: '8px', paddingTop: '12px', borderTop: '1px solid #e2e8f0' }}>
              <span style={{ fontWeight: '600', color: '#4a5568', display: 'block', marginBottom: '4px' }}>Delivery Address:</span>
              <span style={{ color: '#2d3748' }}>{delivery.address}</span>
            </div>
          </div>
        </div>

        {/* Email Section */}
        <div style={{
          backgroundColor: '#e6fffa',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid #81e6d9',
          marginBottom: '20px'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            marginBottom: '16px' 
          }}>
            <span style={{ fontSize: '18px' }}>📧</span>
            <h4 style={{ 
              fontSize: '16px', 
              fontWeight: '600', 
              color: '#234e52',
              margin: '0'
            }}>
              Send Order Details to Customer
            </h4>
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '500', 
              color: '#234e52',
              marginBottom: '8px' 
            }}>
              Customer Email Address:
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="Enter customer email"
              style={{
                width: '100%',
                padding: '12px',
                border: '1px solid #b2f5ea',
                borderRadius: '8px',
                fontSize: '14px',
                backgroundColor: 'white',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#319795'}
              onBlur={(e) => e.target.style.borderColor = '#b2f5ea'}
            />
          </div>

          {emailSent && (
            <div style={{
              backgroundColor: '#c6f6d5',
              border: '1px solid #9ae6b4',
              color: '#2f855a',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '16px',
              fontWeight: '500',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span>✅</span>
              Email sent successfully to customer!
            </div>
          )}

          <button
            onClick={handleSendEmail}
            disabled={sendingEmail || !customerEmail}
            style={{
              backgroundColor: sendingEmail || !customerEmail ? '#a0aec0' : '#319795',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '8px',
              border: 'none',
              cursor: sendingEmail || !customerEmail ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => {
              if (!sendingEmail && customerEmail) {
                e.target.style.backgroundColor = '#2c7a7b';
              }
            }}
            onMouseOut={(e) => {
              if (!sendingEmail && customerEmail) {
                e.target.style.backgroundColor = '#319795';
              }
            }}
          >
            {sendingEmail ? (
              <>
                <div style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid transparent',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                Sending...
              </>
            ) : (
              <>
                <span>📧</span>
                Send Email to Customer
              </>
            )}
          </button>
        </div>

        {/* Close Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={onClose}
            style={{
              backgroundColor: '#718096',
              color: 'white',
              padding: '12px 32px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#4a5568'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#718096'}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Delivery Management Component (keeping your existing UI)
const DeliveryManagement = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showReports, setShowReports] = useState(false);
  const [editingDelivery, setEditingDelivery] = useState(null);
  const [trackingDelivery, setTrackingDelivery] = useState(null); // New state for tracking modal

  const [formData, setFormData] = useState({
    deliveryId: '',
    orderId: '',
    customer: '',
    customerEmail: '', // Added email field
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
      customerEmail: '',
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
      customerEmail: delivery.customerEmail || '',
      address: delivery.address,
      assignedTo: delivery.assignedTo,
      scheduledDate: delivery.scheduledDate
        ? new Date(delivery.scheduledDate).toISOString().split('T')[0]
        : '',
      status: delivery.status
    });
    setEditingDelivery(delivery);
    setShowForm(true);
    setShowReports(false);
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
        setSuccess('Delivery deleted successfully!');
        setTimeout(() => setSuccess(null), 3000);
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
      setSuccess(`Status updated to ${newStatus} successfully!`);
      setTimeout(() => setSuccess(null), 2000);
    } catch (err) {
      setError('Failed to update status');
      console.error('Error:', err);
    }
  };

  // Handle tracking order (opens modal)
  const handleTrackOrder = (delivery) => {
    setTrackingDelivery(delivery);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            border: '3px solid #e2e8f0',
            borderTop: '3px solid #3182ce',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
          <span style={{ fontSize: '16px', color: '#4a5568' }}>Loading deliveries...</span>
        </div>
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
              <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1a202c', margin: '0' }}>
                Delivery Management
              </h1>
              <p style={{ color: '#718096', margin: '8px 0 0 0', fontSize: '16px' }}>
                Track and manage order deliveries efficiently
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => {
                  setShowForm(!showForm);
                  setShowReports(false);
                }}
                style={{
                  backgroundColor: showForm ? '#2d3748' : '#3182ce',
                  color: 'white',
                  padding: '12px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: '500',
                  transition: 'background-color 0.2s'
                }}
              >
                <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                {showForm ? 'Close Form' : 'Assign Delivery'}
              </button>
              <button 
                onClick={() => {
                  setShowReports(!showReports);
                  setShowForm(false);
                }}
                style={{
                  backgroundColor: showReports ? '#2d3748' : '#38a169',
                  color: 'white',
                  padding: '12px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: '500',
                  transition: 'background-color 0.2s'
                }}
              >
                <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {showReports ? 'Close Reports' : 'Generate Report'}
              </button>
            </div>
          </div>

          {/* Success Message */}
          {success && (
            <div style={{
              backgroundColor: '#c6f6d5',
              border: '1px solid #9ae6b4',
              color: '#2f855a',
              padding: '16px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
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
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          {/* Reports Section */}
          {showReports && (
            <div style={{ marginBottom: '32px', padding: '24px', backgroundColor: '#f7fafc', borderRadius: '12px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px', color: '#2d3748' }}>Reports Section</h3>
              <p style={{ color: '#718096' }}>Reports functionality will be implemented here.</p>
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
                  <input 
                    type="text" 
                    name="deliveryId" 
                    placeholder="Delivery ID" 
                    value={formData.deliveryId} 
                    onChange={handleInputChange} 
                    style={{ 
                      padding: '12px', 
                      border: '1px solid #cbd5e0', 
                      borderRadius: '8px', 
                      fontSize: '14px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#3182ce'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
                    required 
                  />
                  <input 
                    type="text" 
                    name="orderId" 
                    placeholder="Order ID" 
                    value={formData.orderId} 
                    onChange={handleInputChange} 
                    style={{ 
                      padding: '12px', 
                      border: '1px solid #cbd5e0', 
                      borderRadius: '8px', 
                      fontSize: '14px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#3182ce'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
                    required 
                  />
                  <input 
                    type="text" 
                    name="customer" 
                    placeholder="Customer Name" 
                    value={formData.customer} 
                    onChange={handleInputChange} 
                    style={{ 
                      padding: '12px', 
                      border: '1px solid #cbd5e0', 
                      borderRadius: '8px', 
                      fontSize: '14px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#3182ce'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
                    required 
                  />
                  <input 
                    type="email" 
                    name="customerEmail" 
                    placeholder="Customer Email" 
                    value={formData.customerEmail} 
                    onChange={handleInputChange} 
                    style={{ 
                      padding: '12px', 
                      border: '1px solid #cbd5e0', 
                      borderRadius: '8px', 
                      fontSize: '14px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#3182ce'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
                  />
                  <input 
                    type="text" 
                    name="address" 
                    placeholder="Delivery Address" 
                    value={formData.address} 
                    onChange={handleInputChange} 
                    style={{ 
                      padding: '12px', 
                      border: '1px solid #cbd5e0', 
                      borderRadius: '8px', 
                      fontSize: '14px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#3182ce'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
                    required 
                  />
                  <input 
                    type="text" 
                    name="assignedTo" 
                    placeholder="Assigned To" 
                    value={formData.assignedTo} 
                    onChange={handleInputChange} 
                    style={{ 
                      padding: '12px', 
                      border: '1px solid #cbd5e0', 
                      borderRadius: '8px', 
                      fontSize: '14px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#3182ce'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
                    required 
                  />
                  <input 
                    type="date" 
                    name="scheduledDate" 
                    value={formData.scheduledDate} 
                    onChange={handleInputChange} 
                    style={{ 
                      padding: '12px', 
                      border: '1px solid #cbd5e0', 
                      borderRadius: '8px', 
                      fontSize: '14px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#3182ce'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
                    required 
                  />
                  <select 
                    name="status" 
                    value={formData.status} 
                    onChange={handleInputChange} 
                    style={{ 
                      padding: '12px', 
                      border: '1px solid #cbd5e0', 
                      borderRadius: '8px', 
                      fontSize: '14px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#3182ce'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e0'}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button 
                    type="submit" 
                    style={{ 
                      backgroundColor: '#38a169', 
                      color: 'white', 
                      padding: '12px 24px', 
                      borderRadius: '8px', 
                      border: 'none', 
                      cursor: 'pointer', 
                      fontWeight: '500',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#2f855a'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#38a169'}
                  >
                    {editingDelivery ? 'Update' : 'Add'} Delivery
                  </button>
                  <button 
                    type="button" 
                    onClick={() => { 
                      setShowForm(false); 
                      resetForm(); 
                    }} 
                    style={{ 
                      backgroundColor: '#718096', 
                      color: 'white', 
                      padding: '12px 24px', 
                      borderRadius: '8px', 
                      border: 'none', 
                      cursor: 'pointer', 
                      fontWeight: '500',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#4a5568'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#718096'}
                  >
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
                  <th style={tableHeader}>EMAIL</th>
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
                    <td style={tableCell}>{delivery.customerEmail || 'Not provided'}</td>
                    <td style={tableCell}>{delivery.address}</td>
                    <td style={tableCell}>{delivery.assignedTo}</td>
                    <td style={tableCell}>{new Date(delivery.scheduledDate).toLocaleDateString()}</td>
                    <td style={{ padding: '16px' }}>
                      <select 
                        value={delivery.status} 
                        onChange={(e) => handleStatusChange(delivery._id, e.target.value)} 
                        style={{ 
                          padding: '6px 12px', 
                          border: '1px solid #e2e8f0', 
                          borderRadius: '6px', 
                          fontSize: '12px', 
                          cursor: 'pointer',
                          backgroundColor: delivery.status === 'Pending' ? '#fed7d7' : 
                                          delivery.status === 'In Progress' ? '#fef5e7' : 
                                          delivery.status === 'Delivered' ? '#c6f6d5' : '#fed7d7',
                          color: delivery.status === 'Pending' ? '#c53030' : 
                                 delivery.status === 'In Progress' ? '#975a16' : 
                                 delivery.status === 'Delivered' ? '#2f855a' : '#c53030',
                          fontWeight: '500'
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button 
                          onClick={() => handleTrackOrder(delivery)} 
                          style={{ 
                            color: '#3182ce', 
                            background: 'none', 
                            border: 'none', 
                            cursor: 'pointer', 
                            fontSize: '14px', 
                            fontWeight: '500', 
                            padding: '4px 8px', 
                            borderRadius: '4px',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseOver={(e) => e.target.style.backgroundColor = '#e6f3ff'}
                          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                          title="Track Order"
                        >
                          📍 Track
                        </button>
                        <button 
                          onClick={() => handleEdit(delivery)} 
                          style={{ 
                            color: '#3182ce', 
                            background: 'none', 
                            border: 'none', 
                            cursor: 'pointer', 
                            fontSize: '14px', 
                            fontWeight: '500', 
                            padding: '4px 8px', 
                            borderRadius: '4px',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseOver={(e) => e.target.style.backgroundColor = '#e6f3ff'}
                          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(delivery._id)} 
                          style={{ 
                            color: '#e53e3e', 
                            background: 'none', 
                            border: 'none', 
                            cursor: 'pointer', 
                            fontSize: '14px', 
                            fontWeight: '500', 
                            padding: '4px 8px', 
                            borderRadius: '4px',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseOver={(e) => e.target.style.backgroundColor = '#ffe6e6'}
                          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {deliveries.length === 0 && !loading && (
              <div style={{ 
                textAlign: 'center', 
                padding: '48px 24px', 
                color: '#718096', 
                fontSize: '16px',
                backgroundColor: '#f7fafc'
              }}>
                <svg style={{ width: '48px', height: '48px', margin: '0 auto 16px', color: '#cbd5e0' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
                </svg>
                <div>No deliveries found.</div>
                <div style={{ fontSize: '14px', marginTop: '8px' }}>Add your first delivery to get started.</div>
              </div>
            )}
          </div>

          {/* Quick Stats Footer */}
          <div style={{ 
            marginTop: '24px', 
            padding: '20px', 
            backgroundColor: '#f7fafc', 
            borderRadius: '8px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '16px',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '600', color: '#2d3748' }}>
                {deliveries.length}
              </div>
              <div style={{ fontSize: '12px', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Total Deliveries
              </div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '600', color: '#d69e2e' }}>
                {deliveries.filter(d => d.status === 'Pending').length}
              </div>
              <div style={{ fontSize: '12px', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Pending
              </div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '600', color: '#f6ad55' }}>
                {deliveries.filter(d => d.status === 'In Progress').length}
              </div>
              <div style={{ fontSize: '12px', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                In Progress
              </div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '600', color: '#38a169' }}>
                {deliveries.filter(d => d.status === 'Delivered').length}
              </div>
              <div style={{ fontSize: '12px', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Delivered
              </div>
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '600', color: '#e53e3e' }}>
                {deliveries.filter(d => d.status === 'Cancelled').length}
              </div>
              <div style={{ fontSize: '12px', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Cancelled
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tracking Modal */}
      {trackingDelivery && (
        <TrackingModal 
          delivery={trackingDelivery} 
          onClose={() => setTrackingDelivery(null)} 
        />
      )}

      {/* CSS Animation for Loading Spinner */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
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