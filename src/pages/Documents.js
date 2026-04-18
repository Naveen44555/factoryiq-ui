import React, { useState } from 'react';
import { 
  FaFilePdf, FaFileWord, FaFileExcel, FaCloudUploadAlt, 
  FaDownload, FaTrash, FaFileAlt, FaHdd 
} from "react-icons/fa";
import './Documents.css';

// Initial Sample Data mapping type to appropriate icons and colors
const initialDocuments = [
  { id: 1, name: 'BOM_Report_Q1_2026.pdf', type: 'Manufacturing', icon: 'pdf', size: '2.4 MB', date: '10 Mar 2026' },
  { id: 2, name: 'Design_Spec_v3.docx', type: 'Engineering', icon: 'word', size: '1.1 MB', date: '8 Mar 2026' },
  { id: 3, name: 'Quality_Audit_Log.pdf', type: 'Quality', icon: 'pdf', size: '4.8 MB', date: '5 Mar 2026' },
  { id: 4, name: 'Inventory_Forecast.xlsx', type: 'Planning', icon: 'excel', size: '850 KB', date: '3 Mar 2026' },
  { id: 5, name: 'Safety_Manual_2026.pdf', type: 'HR & Safety', icon: 'pdf', size: '12.5 MB', date: '1 Mar 2026' },
];

function Documents() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = function(e) {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = function(e) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = function(e) {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    // Convert FileList to array and add to dummy documents state
    const newDocs = Array.from(files).map((file, index) => {
      
      // Basic size formatter
      let sizeStr = "";
      const kb = file.size / 1024;
      if (kb > 1024) {
        sizeStr = (kb / 1024).toFixed(1) + " MB";
      } else {
        sizeStr = kb.toFixed(0) + " KB";
      }

      // Basic Type detection
      let iconType = 'pdf';
      if(file.name.includes('.doc')) iconType = 'word';
      if(file.name.includes('.xls') || file.name.includes('.csv')) iconType = 'excel';
      
      return {
        id: Date.now() + index,
        name: file.name,
        type: 'Misc/Uploaded',
        icon: iconType,
        size: sizeStr,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
      };
    });

    // Prepend new docs to list
    setDocuments(prev => [...newDocs, ...prev]);
  };

  const handleDelete = (id) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  const renderIcon = (type) => {
    switch(type) {
      case 'pdf': return <div className="file-icon icon-pdf"><FaFilePdf /></div>;
      case 'word': return <div className="file-icon icon-word"><FaFileWord /></div>;
      case 'excel': return <div className="file-icon icon-excel"><FaFileExcel /></div>;
      default: return <div className="file-icon icon-pdf"><FaFilePdf /></div>;
    }
  };

  return (
    <div className="documents-container">

      {/* Header */}
      <header className="documents-header animate-slide-up delay-1">
        <div className="documents-title">
          <h1>Document Center</h1>
          <p>Manage, upload, and track essential factory documentation</p>
        </div>
      </header>

      {/* Stat Counters */}
      <div className="doc-counters animate-slide-up delay-1">
        <div className="counter-item">
          <FaFileAlt className="counter-icon" />
          <div className="counter-text">
            <h4>{documents.length}</h4>
            <p>Total Files</p>
          </div>
        </div>
        <div className="counter-item">
          <FaHdd className="counter-icon" style={{color: '#059669'}} />
          <div className="counter-text">
            <h4>14.5 GB</h4>
            <p style={{color: '#059669'}}>Storage Used</p>
          </div>
        </div>
      </div>

      {/* Upload Zone */}
      <div className="upload-card animate-slide-up delay-2">
        <div 
          className={`upload-zone ${dragActive ? 'active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input 
            type="file" 
            className="upload-input-file" 
            multiple 
            onChange={handleChange} 
            accept=".pdf,.doc,.docx,.xls,.xlsx"
          />
          <FaCloudUploadAlt className="upload-icon" />
          <h3>Drag & Drop your files here</h3>
          <p>or click to browse from your computer (PDF, Word, Excel)</p>
          <button className="btn-primary" style={{marginTop: '10px'}}>
             Browse Files
          </button>
        </div>
      </div>

      {/* Document List */}
      <div className="documents-list-card animate-slide-up delay-3">
        <div className="doc-table-header">
          <h3>Recent Documents</h3>
        </div>
        
        <div style={{overflowX: 'auto'}}>
          <table className="doc-table">
            <thead>
              <tr>
                <th>Document Name</th>
                <th>Category</th>
                <th>Size</th>
                <th>Date Uploaded</th>
                <th style={{textAlign: 'center'}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{textAlign: 'center', padding: '40px', color: '#9ca3af', fontWeight: '500'}}>
                    No documents found. Upload a file above to get started.
                  </td>
                </tr>
              ) : documents.map((doc) => (
                <tr key={doc.id} className="doc-row">
                  <td>
                    <div className="file-info">
                      {renderIcon(doc.icon)}
                      <div className="file-details">
                        <span className="file-name">{doc.name}</span>
                        <span className="file-meta">Uploaded by System User</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="type-badge">{doc.type}</span>
                  </td>
                  <td>
                    <span className="size-pill">{doc.size}</span>
                  </td>
                  <td style={{fontWeight: '500'}}>{doc.date}</td>
                  <td>
                    <div className="actions" style={{justifyContent: 'center'}}>
                      <button className="btn-icon" title="Download">
                        <FaDownload />
                      </button>
                      <button className="btn-icon danger" title="Delete" onClick={() => handleDelete(doc.id)}>
                        <FaTrash />
                      </button>
                    </div>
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

export default Documents;