import React, { useState } from 'react';
import axios from 'axios';

const DisburseLoan = () => {
  const [customerId, setCustomerId] = useState('');
  const [formData, setFormData] = useState({
    accountNumber: '',
    accountType: '',
    transferAmount: '',
  });
  const [message, setMessage] = useState('');
  const [loanDisbursement, setLoanDisbursement] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleDisburseLoan = async () => {
    try {
      const response = await axios.post(
        `http://localhost:8085/addLoanDisData/${customerId}`,
        formData
      );
      setLoanDisbursement(response.data);
      setMessage('✅ Loan disbursed successfully!');
    } catch (error) {
      console.error('Error disbursing loan:', error);
      setMessage(error.response?.data?.message || '❌ Failed to disburse loan');
    }
  };

  const handlePayLoan = async () => {
    try {
      const response = await axios.put(
        `http://localhost:8085/paybutton/${customerId}`
      );
      setLoanDisbursement(response.data);
      setMessage('✅ Loan payment status updated to "Disbursed".');
    } catch (error) {
      console.error('Error updating payment status:', error);
      setMessage(error.response?.data?.message || '❌ Failed to update payment status');
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ marginBottom: '20px' }}>💰 Loan Disbursement</h2>

      <div style={{ marginBottom: '20px' }}>
        <label><strong>Customer ID:</strong></label><br />
        <input
          type="text"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          placeholder="Enter Customer ID"
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label><strong>Account Number:</strong></label><br />
        <input
          type="text"
          name="accountNumber"
          value={formData.accountNumber}
          onChange={handleChange}
          placeholder="Enter Account Number"
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label><strong>Account Type:</strong></label><br />
        <input
          type="text"
          name="accountType"
          value={formData.accountType}
          onChange={handleChange}
          placeholder="Savings / Current"
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label><strong>Transfer Amount:</strong></label><br />
        <input
          type="number"
          name="transferAmount"
          value={formData.transferAmount}
          onChange={handleChange}
          placeholder="Enter Transfer Amount"
          style={inputStyle}
        />
      </div>

      <button onClick={handleDisburseLoan} style={buttonStyle}>
        Disburse Loan
      </button>

      {message && (
        <p style={{ marginTop: '20px', fontWeight: 'bold', color: message.startsWith('✅') ? 'green' : 'red' }}>
          {message}
        </p>
      )}

      {loanDisbursement && (
        <div style={{ marginTop: '40px' }}>
          <h3 style={{ marginBottom: '15px' }}>📄 Disbursement Details</h3>
          <table style={tableStyle}>
            <thead style={{ backgroundColor: 'black', color: 'white' }}>
              <tr>
                <th style={headerCell}>Bank</th>
                <th style={headerCell}>Account Number</th>
                <th style={headerCell}>Account Type</th>
                <th style={headerCell}>IFSC Code</th>
                <th style={headerCell}>Total Amount</th>
                <th style={headerCell}>Transfer Amount</th>
                <th style={headerCell}>Status</th>
                <th style={headerCell}>Paid On</th>
                <th style={headerCell}>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={cell}>{loanDisbursement.bankName || 'N/A'}</td>
                <td style={cell}>{loanDisbursement.accountNumber}</td>
                <td style={cell}>{loanDisbursement.accountType}</td>
                <td style={cell}>{loanDisbursement.ifscCode || 'N/A'}</td>
                <td style={cell}>₹{loanDisbursement.totalAmount}</td>
                <td style={cell}>₹{loanDisbursement.transferAmount}</td>
                <td style={cell}>{loanDisbursement.paymentStatus}</td>
                <td style={cell}>
                  {loanDisbursement.amountPaidDate
                    ? new Date(loanDisbursement.amountPaidDate).toLocaleDateString()
                    : 'N/A'}
                </td>
                <td style={cell}>
                  <button
                    onClick={handlePayLoan}
                    disabled={loanDisbursement.paymentStatus === 'Disbursed'}
                    style={{
                      ...buttonStyle,
                      backgroundColor: loanDisbursement.paymentStatus === 'Disbursed' ? '#ccc' : '#007bff',
                      cursor: loanDisbursement.paymentStatus === 'Disbursed' ? 'not-allowed' : 'pointer',
                    }}
                  >
                    Pay
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Styles
const inputStyle = {
  width: '300px',
  padding: '8px',
  marginTop: '5px',
  marginBottom: '10px',
  borderRadius: '5px',
  border: '1px solid #ccc',
};

const buttonStyle = {
  padding: '10px 20px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  border: '2px solid black',
  marginTop: '20px',
};

const headerCell = {
  border: '1px solid black',
  padding: '10px',
};

const cell = {
  border: '1px solid black',
  padding: '10px',
  textAlign: 'center',
};

export default DisburseLoan;
