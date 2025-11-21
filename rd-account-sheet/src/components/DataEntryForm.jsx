import React, { useState } from 'react';

const DataEntryForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    dateOpen: new Date().toISOString().split('T')[0],
    rdNo: '',
    amount: '',
    cardNo: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.rdNo) {
      alert('Please fill in required fields');
      return;
    }
    onAdd(formData);
    // Reset form but keep date as it might be same for multiple entries
    setFormData(prev => ({
      name: '',
      address: '',
      dateOpen: prev.dateOpen,
      rdNo: '',
      amount: '',
      cardNo: ''
    }));
  };

  return (
    <div className="data-entry-form no-print">
      <h2>Add New Account</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Depositor Name"
              required
            />
          </div>
          
          <div className="form-group full-width">
            <label>Address (Multi-line)</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address here...&#10;House Name&#10;Post Office&#10;Pin Code&#10;Phone Number"
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Date of A/C Open</label>
            <input
              type="date"
              name="dateOpen"
              value={formData.dateOpen}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>RD No</label>
            <input
              type="text"
              name="rdNo"
              value={formData.rdNo}
              onChange={handleChange}
              placeholder="0201..."
            />
          </div>

          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Amount"
            />
          </div>

          <div className="form-group">
            <label>Investors Card No</label>
            <input
              type="text"
              name="cardNo"
              value={formData.cardNo}
              onChange={handleChange}
              placeholder="KLASAB..."
            />
          </div>
        </div>
        
        <button type="submit" className="add-btn">Add Record</button>
      </form>
    </div>
  );
};

export default DataEntryForm;
