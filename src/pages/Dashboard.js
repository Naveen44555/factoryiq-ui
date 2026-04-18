import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from "recharts";
import { 
  FaProjectDiagram, FaIndustry, FaBoxes, FaExclamationTriangle, FaArrowUp, FaArrowDown 
} from "react-icons/fa";
import './Dashboard.css';

// Sample Data
const productionData = [
  { time: "08:00", output: 340, target: 400 },
  { time: "10:00", output: 420, target: 400 },
  { time: "12:00", output: 510, target: 450 },
  { time: "14:00", output: 680, target: 500 },
  { time: "16:00", output: 750, target: 600 },
  { time: "18:00", output: 890, target: 700 },
  { time: "20:00", output: 950, target: 800 }
];

const oeeData = [
  { name: 'OEE', value: 78 },
  { name: 'Remaining', value: 22 }
];

// Violet Theme OEE Colors
const COLORS = ['#7c3aed', '#f5f3ff'];

// Custom Tooltip for Chart
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{`Time: ${label}`}</p>
        <p className="intro">{`Output: ${payload[0].value} units`}</p>
      </div>
    );
  }
  return null;
};

function Dashboard() {
  const handleDownload = () => {
    const csvContent = "data:text/csv;charset=utf-8,Time,Output,Target\n" 
      + productionData.map(e => `${e.time},${e.output},${e.target}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "factory_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="dashboard-container">
      
      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-title">
          <h1>Dashboard Overview</h1>
          <p>Real-time analytics and factory performance</p>
        </div>
        <div className="header-actions">
           <button className="btn-primary" onClick={handleDownload}>Download Report</button>
        </div>
      </header>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        
        {/* Card 1 */}
        <div className="metric-card">
          <div className="metric-icon-wrapper">
            <div className="metric-icon" style={{ background: '#ede9fe', color: '#7c3aed' }}>
              <FaProjectDiagram />
            </div>
            <div className="metric-trend trend-up">
              <FaArrowUp /> 12%
            </div>
          </div>
          <div className="metric-info">
            <h3>Active Projects</h3>
            <h2>24</h2>
          </div>
        </div>

        {/* Card 2 */}
        <div className="metric-card">
          <div className="metric-icon-wrapper">
            <div className="metric-icon" style={{ background: '#ecfdf5', color: '#059669' }}>
              <FaIndustry />
            </div>
            <div className="metric-trend trend-up">
              <FaArrowUp /> 8.5%
            </div>
          </div>
          <div className="metric-info">
            <h3>Daily Production</h3>
            <h2>4,850 <span style={{fontSize:'14px', color:'#a1a1aa', fontWeight:'normal'}}>units</span></h2>
          </div>
        </div>

        {/* Card 3 */}
        <div className="metric-card">
          <div className="metric-icon-wrapper">
            <div className="metric-icon" style={{ background: '#fff7ed', color: '#ea580c' }}>
              <FaBoxes />
            </div>
            <div className="metric-trend trend-down">
              <FaArrowDown /> 3.2%
            </div>
          </div>
          <div className="metric-info">
            <h3>Total Inventory</h3>
            <h2>1,240 <span style={{fontSize:'14px', color:'#a1a1aa', fontWeight:'normal'}}>pallets</span></h2>
          </div>
        </div>

        {/* Card 4 */}
        <div className="metric-card">
          <div className="metric-icon-wrapper">
            <div className="metric-icon" style={{ background: '#fef2f2', color: '#dc2626' }}>
              <FaExclamationTriangle />
            </div>
            <div className="metric-trend trend-down">
              <FaArrowDown /> -2.4%
            </div>
          </div>
          <div className="metric-info">
            <h3>Quality Alerts</h3>
            <h2>8</h2>
          </div>
        </div>

      </div>

      {/* Charts Level */}
      <div className="charts-grid">
        
        {/* Main Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Production Output vs Target</h3>
            <div className="chart-actions">
              <select>
                <option>Today</option>
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>
          </div>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <AreaChart data={productionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorOutput" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f3ff" vertical={false} />
                <XAxis dataKey="time" stroke="#a78bfa" tick={{fill: '#8b5cf6', fontSize: 13, fontWeight: 500}} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#a78bfa" tick={{fill: '#8b5cf6', fontSize: 13, fontWeight: 500}} tickLine={false} axisLine={false} dx={-10} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="output" stroke="#7c3aed" strokeWidth={4} fillOpacity={1} fill="url(#colorOutput)" />
                <Area type="monotone" dataKey="target" stroke="#d8b4fe" strokeWidth={3} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* secondary Chart: Gauge/OEE */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>Equipment Effectiveness</h3>
          </div>
          
          <div style={{ position: 'relative', height: '220px', display: 'flex', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={oeeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={75}
                  outerRadius={95}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  stroke="none"
                >
                  {oeeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            {/* Centered text in Pie */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '36px', fontWeight: '800', color: '#2e1065', letterSpacing: '-1px' }}>78%</span>
              <br/>
              <span style={{ fontSize: '13px', color: '#7c3aed', fontWeight: '700', letterSpacing: '1px', textTransform:'uppercase' }}>OEE Score</span>
            </div>
          </div>

          <div className="oee-details">
            <div className="oee-item">
              <span className="oee-label">Availability</span>
              <span className="oee-value" style={{color:'#059669'}}>85%</span>
            </div>
            <div className="oee-item">
              <span className="oee-label">Performance</span>
              <span className="oee-value" style={{color:'#ea580c'}}>92%</span>
            </div>
            <div className="oee-item">
              <span className="oee-label">Quality</span>
              <span className="oee-value" style={{color:'#dc2626'}}>98%</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;