import React from 'react';
import { 
  BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell
} from "recharts";
import { 
  FaTools, FaCheckCircle, FaClock, FaWrench, FaCogs, 
  FaTicketAlt, FaSearch, FaFilter, FaEye, FaBolt, FaMicrochip, FaFan
} from "react-icons/fa";
import './Service.css';

// Sample Data for Tables and Charts
const rmaData = [
  { id: 'R-1025', product: 'Proximity Sensor XL', icon: <FaBolt />, issue: 'Signal Loss/Calibration', date: '2026-04-09', status: 'In Repair' },
  { id: 'R-1024', product: 'Stepper Motor 500W', icon: <FaCogs />, issue: 'Overheating under load', date: '2026-04-08', status: 'Pending' },
  { id: 'R-1023', product: 'Control Logic PCB', icon: <FaMicrochip />, issue: 'Circuit Fault (Short)', date: '2026-04-07', status: 'Completed' },
  { id: 'R-1022', product: 'Pneumatic Valve Assembly', icon: <FaTools />, issue: 'Pressure Leakage', date: '2026-04-06', status: 'In Repair' },
  { id: 'R-1021', product: 'Ventilation Fan Unit', icon: <FaFan />, issue: 'Bearing Noise', date: '2026-04-05', status: 'Pending' },
];

const weeklyRequestsData = [
  { day: 'Mon', requests: 12 },
  { day: 'Tue', requests: 19 },
  { day: 'Wed', requests: 15 },
  { day: 'Thu', requests: 22 },
  { day: 'Fri', requests: 18 },
  { day: 'Sat', requests: 8 },
  { day: 'Sun', requests: 5 },
];

function Service() {
  return (
    <div className="service-container">
      
      {/* Header */}
      <header className="service-header animate-slide-up delay-1">
        <div className="service-title">
          <h1>After Sales Service</h1>
          <p>Manage RMA tickets, track repairs, and ensure customer satisfaction</p>
        </div>
        <div className="header-actions">
           <button className="btn-primary">+ Create Ticket</button>
        </div>
      </header>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        <div className="metric-card animate-slide-up delay-1">
          <div className="metric-icon-wrapper">
            <div className="metric-icon" style={{ background: '#ede9fe', color: '#7c3aed' }}>
              <FaTicketAlt />
            </div>
          </div>
          <div className="metric-info">
            <h3>Total Tickets</h3>
            <h2>142 <span style={{fontSize:'14px', color:'#a1a1aa', fontWeight:'normal'}}>this month</span></h2>
          </div>
        </div>

        <div className="metric-card animate-slide-up delay-2">
          <div className="metric-icon-wrapper">
            <div className="metric-icon" style={{ background: '#ecfdf5', color: '#059669' }}>
              <FaCheckCircle />
            </div>
          </div>
          <div className="metric-info">
            <h3>Completed</h3>
            <h2>89 <span style={{fontSize:'14px', color:'#a1a1aa', fontWeight:'normal'}}>resolved</span></h2>
          </div>
        </div>

        <div className="metric-card animate-slide-up delay-3">
          <div className="metric-icon-wrapper">
            <div className="metric-icon" style={{ background: '#fff7ed', color: '#ea580c' }}>
              <FaWrench />
            </div>
          </div>
          <div className="metric-info">
            <h3>In Repair</h3>
            <h2>34 <span style={{fontSize:'14px', color:'#a1a1aa', fontWeight:'normal'}}>processing</span></h2>
          </div>
        </div>

        <div className="metric-card animate-slide-up delay-4">
          <div className="metric-icon-wrapper">
            <div className="metric-icon" style={{ background: '#fef2f2', color: '#dc2626' }}>
              <FaClock />
            </div>
          </div>
          <div className="metric-info">
            <h3>Pending</h3>
            <h2>19 <span style={{fontSize:'14px', color:'#a1a1aa', fontWeight:'normal'}}>waiting parts</span></h2>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="service-charts animate-slide-up delay-4">
        <div className="chart-card">
          <h3>Weekly Service Requests</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={weeklyRequestsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" stroke="#a78bfa" tick={{fill: '#8b5cf6', fontSize: 13, fontWeight: 600}} tickLine={false} axisLine={false} dy={10} />
                <Tooltip 
                  cursor={{fill: '#f5f3ff'}}
                  contentStyle={{borderRadius: '10px', border: 'none', boxShadow: '0 4px 15px rgba(139,92,246,0.1)'}}
                />
                <Bar dataKey="requests" radius={[6, 6, 0, 0]}>
                  {weeklyRequestsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 3 ? '#7c3aed' : '#c4b5fd'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="chart-card" style={{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{textAlign: 'center', marginBottom: '20px'}}>
            <div style={{width: '80px', height: '80px', borderRadius: '50%', background: '#ede9fe', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', margin: '0 auto 15px auto'}}>
              <FaClock />
            </div>
            <h2 style={{fontSize: '32px', color: '#2e1065', margin: '0 0 5px 0', fontWeight: '800'}}>2.4 <span style={{fontSize: '16px'}}>Days</span></h2>
            <p style={{color: '#8b5cf6', margin: 0, fontWeight: '600'}}>Average Resolution Time</p>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="table-card animate-slide-up delay-5">
        <div className="table-header-row">
          <h3>Recent RMA Tickets</h3>
          <div className="search-box">
             <div style={{position: 'relative', display: 'flex', alignItems: 'center'}}>
               <FaSearch style={{position: 'absolute', left: '14px', color: '#a78bfa'}} />
               <input type="text" placeholder="Search by ID or Product..." className="search-input" style={{paddingLeft: '38px'}} />
             </div>
             <button className="btn-primary" style={{background: '#f5f3ff', color: '#7c3aed', display: 'flex', alignItems: 'center', gap: '8px'}}><FaFilter/> Filter</button>
          </div>
        </div>
        
        <div style={{overflowX: 'auto'}}>
          <table className="service-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Product Component</th>
                <th>Reported Issue</th>
                <th>Date Logged</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rmaData.map((row) => (
                <tr key={row.id} className="table-row">
                  <td><span className="id-text">{row.id}</span></td>
                  <td>
                    <div className="product-info">
                      <div className="product-icon">{row.icon}</div>
                      {row.product}
                    </div>
                  </td>
                  <td style={{fontWeight: '500'}}>{row.issue}</td>
                  <td style={{color: '#6b7280', fontWeight: '500'}}>{row.date}</td>
                  <td>
                    <span className={`status-badge status-${row.status.toLowerCase().replace(' ', '-')}`}>
                      {row.status === 'Completed' && <FaCheckCircle style={{fontSize: '14px'}} />}
                      {row.status === 'In Repair' && <FaTools style={{fontSize: '14px'}} />}
                      {row.status === 'Pending' && <FaClock style={{fontSize: '14px'}} />}
                      {row.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn" title="View Details">
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Service;