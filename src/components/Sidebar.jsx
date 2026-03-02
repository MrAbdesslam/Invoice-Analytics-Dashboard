import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Settings, 
  HelpCircle, 
  ChevronRight,
  LogOut,
  CreditCard
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeView, setActiveView }) => {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { icon: <FileText size={20} />, label: 'Invoices' },
    { icon: <Users size={20} />, label: 'Customers' },
    { icon: <CreditCard size={20} />, label: 'Payments' },
    { icon: <Settings size={20} />, label: 'Settings' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src="/logo.png" alt="InvoiceAnalytics Logo" className="logo-img" />
        <span className="logo-text">InvoiceAnalytics</span>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item, index) => {
            const isActive = activeView === item.label;
            return (
              <li key={index}>
                <button 
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveView(item.label)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  {isActive && <ChevronRight size={16} className="active-indicator" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item">
          <span className="nav-icon"><HelpCircle size={20} /></span>
          <span className="nav-label">Help Support</span>
        </button>
        <button className="nav-item logout">
          <span className="nav-icon"><LogOut size={20} /></span>
          <span className="nav-label">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
