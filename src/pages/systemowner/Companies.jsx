import React, { useState } from 'react';
import {
  Building2,
  Search,
  Edit2,
  Eye,
  X,
  Briefcase,
  Phone,
  TrendingUp
} from 'lucide-react';
import { companies as initialCompanies, assignments } from '../../data/dummyData';
import './Companies.css';

const Companies = () => {
  const [companies, setCompanies] = useState(initialCompanies);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('view'); // 'edit', 'view'
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    status: 'active'
  });

  // Filter companies based on search
  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get assignments for a company
  const getCompanyAssignments = (companyId) => {
    return assignments.filter(a => a.companyId === companyId);
  };

  // Get active assignments for a company
  const getActiveAssignments = (companyId) => {
    return assignments.filter(a => a.companyId === companyId && a.status === 'in_progress');
  };

  const handleEditClick = (company) => {
    setModalMode('edit');
    setSelectedCompany(company);
    setFormData({
      name: company.name,
      contactPerson: company.contactPerson,
      email: company.email,
      phone: company.phone,
      address: company.address,
      status: company.status
    });
    setShowModal(true);
  };

  const handleViewClick = (company) => {
    setModalMode('view');
    setSelectedCompany(company);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    setCompanies(companies.map(c =>
      c.id === selectedCompany.id ? { ...c, ...formData } : c
    ));
    
    setShowModal(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Calculate progress for an assignment (dummy calculation based on projects)
  const calculateAssignmentProgress = (assignment) => {
    // This is a simple calculation - you can make it more sophisticated
    if (assignment.status === 'completed') return 100;
    if (assignment.status === 'planning') return 10;
    if (assignment.status === 'in_progress') {
      // Random progress between 30-80 for demo
      return 45 + (assignment.id * 10) % 40;
    }
    return 0;
  };

  return (
    <div className="companies-page">
      {/* Header with Search */}
      <div className="page-header-with-search">
        <div className="header-title">
          <h1>
            <Building2 size={32} />
            Companies Management
          </h1>
          <p>Manage all your client companies</p>
        </div>
        
        <div className="header-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search companies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Companies Table */}
      <div className="companies-table-container">
        <table className="companies-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Assignments</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCompanies.map(company => {
              const companyAssignments = getCompanyAssignments(company.id);
              return (
                <tr key={company.id}>
                  <td>
                    <div className="company-name-cell">
                      <div className="company-avatar">
                        <Building2 size={18} />
                      </div>
                      <strong>{company.name}</strong>
                    </div>
                  </td>
                  <td>
                    <span className="assignment-badge">
                      {companyAssignments.length}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${company.status}`}>
                      {company.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn view"
                        onClick={() => handleViewClick(company)}
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="action-btn edit"
                        onClick={() => handleEditClick(company)}
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredCompanies.length === 0 && (
          <div className="no-results">
            <Building2 size={48} />
            <h3>No companies found</h3>
            <p>Try adjusting your search</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {modalMode === 'edit' && 'Edit Company'}
                {modalMode === 'view' && 'Company Details'}
              </h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <X size={24} />
              </button>
            </div>

            {modalMode === 'view' ? (
              // View Mode - Beautiful Card
              <div className="company-details-card">
                <div className="company-card-header">
                  <h2>{selectedCompany.name}</h2>
                  <span className={`status-badge-large ${selectedCompany.status}`}>
                    {selectedCompany.status}
                  </span>
                </div>
                
                <div className="company-divider"></div>

                <div className="company-info-section">
                  <div className="info-row">
                    <span className="info-label">Contact Person:</span>
                    <span className="info-value">{selectedCompany.contactPerson}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">
                      <Phone size={16} />
                      Phone:
                    </span>
                    <span className="info-value">{selectedCompany.phone}</span>
                  </div>
                </div>

                <div className="company-divider"></div>

                <div className="active-assignments-section">
                  <div className="section-header">
                    <Briefcase size={20} />
                    <h3>Active Assignments</h3>
                    <span className="count-badge">
                      {getActiveAssignments(selectedCompany.id).length}
                    </span>
                  </div>

                  {getActiveAssignments(selectedCompany.id).length > 0 ? (
                    <div className="assignments-progress-list">
                      {getActiveAssignments(selectedCompany.id).map(assignment => {
                        const progress = calculateAssignmentProgress(assignment);
                        return (
                          <div key={assignment.id} className="assignment-progress-item">
                            <div className="assignment-header-row">
                              <span className="assignment-name">{assignment.name}</span>
                              <span className="progress-percentage">{progress}%</span>
                            </div>
                            <div className="progress-bar-container">
                              <div 
                                className="progress-bar-fill" 
                                style={{ width: `${progress}%` }}
                              >
                                <div className="progress-shine"></div>
                              </div>
                            </div>
                            <div className="assignment-meta">
                              <span>{assignment.location}</span>
                              <span>•</span>
                              <span>{assignment.projectsCount} Projects</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="no-active-assignments">
                      <Briefcase size={32} />
                      <p>No active assignments</p>
                    </div>
                  )}
                </div>

                {/* All Assignments Summary */}
                {getCompanyAssignments(selectedCompany.id).length > getActiveAssignments(selectedCompany.id).length && (
                  <>
                    <div className="company-divider"></div>
                    <div className="all-assignments-summary">
                      <h4>All Assignments Overview</h4>
                      <div className="summary-stats">
                        <div className="summary-stat">
                          <span className="stat-label">Total:</span>
                          <span className="stat-value">{getCompanyAssignments(selectedCompany.id).length}</span>
                        </div>
                        <div className="summary-stat">
                          <span className="stat-label">Planning:</span>
                          <span className="stat-value">
                            {getCompanyAssignments(selectedCompany.id).filter(a => a.status === 'planning').length}
                          </span>
                        </div>
                        <div className="summary-stat">
                          <span className="stat-label">Completed:</span>
                          <span className="stat-value">
                            {getCompanyAssignments(selectedCompany.id).filter(a => a.status === 'completed').length}
                          </span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              // Edit Mode
              <form onSubmit={handleSubmit} className="company-form">
                <div className="form-group">
                  <label>Company Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter company name"
                  />
                </div>

                <div className="form-group">
                  <label>Contact Person *</label>
                  <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    required
                    placeholder="Enter contact person name"
                  />
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="company@email.com"
                  />
                </div>

                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="form-group">
                  <label>Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    placeholder="City, State"
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Companies;