import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from "recharts";
import { FaMoneyBillWave, FaChartLine, FaPiggyBank, FaDownload } from "react-icons/fa";
import './Budget.css';

// Sample Data
const budgetData = [
  { product: 'Proximity Sensor XL', monthly: 45000, yearly: 540000 },
  { product: 'Stepper Motor 500W', monthly: 75000, yearly: 900000 },
  { product: 'Control Logic PCB', monthly: 120000, yearly: 1440000 },
  { product: 'Pneumatic Valve', monthly: 35000, yearly: 420000 },
  { product: 'Conveyor Belt Sys', monthly: 200000, yearly: 2400000 }
];

const formatCurrency = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#fff', border: '1px solid #ede9fe', padding: '10px 15px', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
        <p style={{ margin: '0 0 5px 0', fontWeight: 'bold', color: '#2e1065' }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ margin: '2px 0', color: entry.color, fontWeight: '600' }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function Budget() {
  const totalMonthly = budgetData.reduce((acc, curr) => acc + curr.monthly, 0);
  const totalYearly = budgetData.reduce((acc, curr) => acc + curr.yearly, 0);

  return (
    <div className="budget-container">
      
      <header className="budget-header animate-slide-up delay-1">
        <div className="budget-title">
          <h1>Product Budget Estimation</h1>
          <p>Financial projections and allocations per product line</p>
        </div>
        <div>
          <button className="btn-primary" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <FaDownload /> Export PDF
          </button>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="budget-top-row animate-slide-up delay-2">
        <div className="budget-summary-card">
          <div className="budget-icon icon-purple"><FaMoneyBillWave /></div>
          <div className="budget-info">
            <h4>Total Monthly Allocation</h4>
            <h2>{formatCurrency(totalMonthly)}</h2>
          </div>
        </div>
        
        <div className="budget-summary-card">
          <div className="budget-icon icon-green"><FaPiggyBank /></div>
          <div className="budget-info">
            <h4>Total Yearly Estimation</h4>
            <h2>{formatCurrency(totalYearly)}</h2>
          </div>
        </div>
        
        <div className="budget-summary-card">
          <div className="budget-icon icon-orange"><FaChartLine /></div>
          <div className="budget-info">
            <h4>Top Department</h4>
            <h2 style={{fontSize: '24px'}}>Electronics (PCB)</h2>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="budget-chart-card animate-slide-up delay-3">
        <div className="budget-chart-header">
          <h3>Budget Estimation by Product</h3>
          <select className="btn-outline">
            <option>All Categories</option>
            <option>Electronics</option>
            <option>Mechanical</option>
          </select>
        </div>
        
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <BarChart data={budgetData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ede9fe" />
              <XAxis dataKey="product" stroke="#8b5cf6" tick={{fill: '#6b7280', fontSize: 13, fontWeight: 600}} axisLine={{stroke: '#ede9fe'}} tickLine={false} dy={10} />
              <YAxis yAxisId="left" orientation="left" stroke="#8b5cf6" tick={{fill: '#6b7280', fontSize: 13}} axisLine={false} tickLine={false} dx={-10} tickFormatter={(val) => `$${val/1000}k`} />
              <YAxis yAxisId="right" orientation="right" stroke="#10b981" tick={{fill: '#6b7280', fontSize: 13}} axisLine={false} tickLine={false} dx={10} tickFormatter={(val) => `$${val/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{paddingTop: '20px'}} />
              <Bar yAxisId="left" dataKey="monthly" name="Monthly Budget" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              <Bar yAxisId="right" dataKey="yearly" name="Yearly Budget" fill="#34d399" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Table */}
      <div className="budget-table-card animate-slide-up delay-4">
        <div className="table-header">
          <h3>Detailed Product Breakdown</h3>
        </div>
        
        <div style={{overflowX: 'auto'}}>
          <table className="budget-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th style={{textAlign: 'right'}}>Est. Monthly Budget</th>
                <th style={{textAlign: 'right'}}>Est. Yearly Budget</th>
              </tr>
            </thead>
            <tbody>
              {budgetData.map((item, index) => (
                <tr key={index}>
                  <td>{item.product}</td>
                  <td>{index === 2 ? 'Electronics' : 'Mechanical'}</td>
                  <td style={{textAlign: 'right', fontFamily: 'monospace', fontSize: '15px'}}>{formatCurrency(item.monthly)}</td>
                  <td style={{textAlign: 'right', fontFamily: 'monospace', fontSize: '15px'}}>{formatCurrency(item.yearly)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="2" style={{border: 'none', background: 'transparent', textAlign: 'right', color: '#6b7280'}}><strong>Grand Total:</strong></td>
                <td style={{textAlign: 'right', border: 'none', background: 'transparent', color: '#2e1065', fontSize: '18px'}}>{formatCurrency(totalMonthly)}</td>
                <td style={{textAlign: 'right', border: 'none', background: 'transparent', color: '#8b5cf6', fontSize: '18px'}}>{formatCurrency(totalYearly)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Budget;
