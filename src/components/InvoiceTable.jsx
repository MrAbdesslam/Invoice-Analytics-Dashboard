import React from 'react';
import './InvoiceTable.css';
import { MoreHorizontal, Search, Filter } from 'lucide-react';

const InvoiceTable = ({ invoices }) => {
  return (
    <div className="table-container">
      <div className="table-header-row">
        <h3 className="table-title">Recent Invoices</h3>
        <div className="table-actions">
          <div className="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search invoices..." />
          </div>
          <button className="filter-btn">
            <Filter size={18} />
            <span>Filter</span>
          </button>
        </div>
      </div>
      
      <div className="table-wrapper">
        <table className="invoice-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id}>
                <td className="id-cell">{invoice.id}</td>
                <td>
                  <div className="customer-cell">
                    <img src={invoice.avatar} alt={invoice.customer} className="customer-avatar" />
                    <span>{invoice.customer}</span>
                  </div>
                </td>
                <td className="amount-cell">${invoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                <td>
                  <span className={`status-badge ${invoice.status.toLowerCase()}`}>
                    {invoice.status}
                  </span>
                </td>
                <td>{new Date(invoice.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                <td>
                  <button className="action-btn">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceTable;
