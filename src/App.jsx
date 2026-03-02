import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCard from './components/StatCard';
import RevenueChart from './components/RevenueChart';
import StatusDistribution from './components/StatusDistribution';
import InvoiceTable from './components/InvoiceTable';
import { revenueData, invoiceStats, statusData, recentInvoices } from './mockData';
import { DollarSign, FileText, CheckCircle, Clock } from 'lucide-react';
import './App.css';

function App() {
  const [invoices] = useState(recentInvoices);
  const [activeView, setActiveView] = useState('Dashboard');

  return (
    <div className="dashboard-container">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <main className="main-content">
        <Header />
        
        {activeView === 'Dashboard' ? (
          <>
            <div className="stats-grid">
              <StatCard 
                title="Total Revenue" 
                value={`$${invoiceStats.totalRevenue.toLocaleString()}`} 
                growth={invoiceStats.revenueGrowth}
                icon={<DollarSign size={20} />}
                color="#0061ff"
              />
              <StatCard 
                title="Total Invoices" 
                value={invoiceStats.totalInvoices.toLocaleString()} 
                growth={invoiceStats.invoiceGrowth}
                icon={<FileText size={20} />}
                color="#7c3aed"
              />
              <StatCard 
                title="Paid Invoices" 
                value="1,840" 
                growth={5.4}
                icon={<CheckCircle size={20} />}
                color="#00ca72"
              />
              <StatCard 
                title="Customer Satisfaction" 
                value={`${invoiceStats.customerSatisfaction}%`} 
                growth={invoiceStats.satisfactionGrowth}
                icon={<Clock size={20} />}
                color="#ffab00"
              />
            </div>

            <div className="charts-grid">
              <div className="main-chart">
                <RevenueChart data={revenueData} />
              </div>
              <div className="side-chart">
                <StatusDistribution data={statusData} />
              </div>
            </div>

            <InvoiceTable invoices={invoices} />
          </>
        ) : (
          <div className="placeholder-view">
            <h2>{activeView} Section</h2>
            <p>This module is currently under development. Check back soon for updates!</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
