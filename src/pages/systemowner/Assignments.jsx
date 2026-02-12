import React, { useState } from 'react';
import {
  Briefcase,
  Plus,
  Search,
  Edit2,
  Eye,
  Building2,
  Calendar,
  FolderKanban,
  X,
  Award,
  Users,
  User,
  Trash2,
  CheckCircle
} from 'lucide-react';
import { 
  assignments as initialAssignments, 
  companies, 
  users,
  projects as allProjects 
} from '../../data/dummyData';
import './Assignments.css';

const Assignments = () => {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  
  // Form data for new/edit assignment
  const [formData, setFormData] = useState({
    companyName: '',
    assignmentName: '',
    sponsor: '',
    sponsorPhone: '',
    sponsorEmail: '',
    cem: '',
    projects: [{
      name: '',
      startDate: '',
      endDate: '',
      seniorConsultant: '',
      projectCoordinator: '',
      coordinatorPhone: '',
      coordinatorEmail: '',
      projectLeader: '',
      leaderPhone: '',
      leaderEmail: '',
      consultingTeam: []
    }]
  });

  // Get consultants list
  const consultants = users.filter(u => u.role === 'consultant');
  const managers = users.filter(u => u.role === 'manager');

  // Filter assignments
  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || assignment.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Get projects for an assignment
  const getAssignmentProjects = (assignmentId) => {
    return allProjects.filter(p => p.assignmentId === assignmentId);
  };

  // Calculate overall progress for assignment
  const calculateOverallProgress = (assignmentId) => {
    const projects = getAssignmentProjects(assignmentId);
    if (projects.length === 0) return 0;
    
    const totalProgress = projects.reduce((sum, p) => sum + p.progress, 0);
    return Math.round(totalProgress / projects.length);
  };

  // Count completed projects
  const getCompletedProjectsCount = (assignmentId) => {
    const projects = getAssignmentProjects(assignmentId);
    return projects.filter(p => p.status === 'completed').length;
  };

  const handleViewClick = (assignment) => {
    setModalMode('view');
    setSelectedAssignment(assignment);
    setShowModal(true);
  };

  const handleEditClick = (assignment) => {
    setModalMode('edit');
    setSelectedAssignment(assignment);
    setShowModal(true);
  };

  const handleAddClick = () => {
    setModalMode('add');
    setFormData({
      companyName: '',
      assignmentName: '',
      sponsor: '',
      sponsorPhone: '',
      sponsorEmail: '',
      cem: '',
      projects: [{
        name: '',
        startDate: '',
        endDate: '',
        seniorConsultant: '',
        projectCoordinator: '',
        coordinatorPhone: '',
        coordinatorEmail: '',
        projectLeader: '',
        leaderPhone: '',
        leaderEmail: '',
        consultingTeam: []
      }]
    });
    setShowModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // Auto-fill assignment name when company name changes
      ...(name === 'companyName' && !prev.assignmentName ? { assignmentName: value } : {})
    }));
  };

  const handleProjectChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.map((project, i) => 
        i === index ? { ...project, [field]: value } : project
      )
    }));
  };

  const addConsultantToTeam = (projectIndex, consultantId) => {
    if (!consultantId) return;
    
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.map((project, i) => 
        i === projectIndex && !project.consultingTeam.includes(parseInt(consultantId))
          ? { ...project, consultingTeam: [...project.consultingTeam, parseInt(consultantId)] }
          : project
      )
    }));
  };

  const removeConsultantFromTeam = (projectIndex, consultantId) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects.map((project, i) => 
        i === projectIndex
          ? { ...project, consultingTeam: project.consultingTeam.filter(id => id !== consultantId) }
          : project
      )
    }));
  };

  const addProject = () => {
    setFormData(prev => ({
      ...prev,
      projects: [...prev.projects, {
        name: '',
        startDate: '',
        endDate: '',
        seniorConsultant: '',
        projectCoordinator: '',
        coordinatorPhone: '',
        coordinatorEmail: '',
        projectLeader: '',
        leaderPhone: '',
        leaderEmail: '',
        consultingTeam: []
      }]
    }));
  };

  const removeProject = (index) => {
    if (formData.projects.length > 1) {
      setFormData(prev => ({
        ...prev,
        projects: prev.projects.filter((_, i) => i !== index)
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (modalMode === 'add') {
      const newAssignment = {
        id: assignments.length + 1,
        name: formData.assignmentName,
        companyName: formData.companyName,
        location: formData.assignmentName,
        status: 'planning',
        projectsCount: formData.projects.length,
        startDate: formData.projects[0]?.startDate || '',
        endDate: formData.projects[0]?.endDate || '',
        sponsor: formData.sponsor,
        sponsorPhone: formData.sponsorPhone,
        sponsorEmail: formData.sponsorEmail,
        cem: formData.cem
      };
      setAssignments([...assignments, newAssignment]);
    }
    
    setShowModal(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      planning: '#f59e0b',
      in_progress: '#3b82f6',
      completed: '#10b981',
      not_started: '#6b7280'
    };
    return colors[status] || '#6b7280';
  };

  return (
    <div className="assignments-page">
      {/* Header */}
      <div className="page-header-with-search">
        <div className="header-title">
          <h1>
            <Briefcase size={32} />
            Assignments Management
          </h1>
          <p>Manage assignments across all company branches</p>
        </div>
        
        <button className="btn-primary" onClick={handleAddClick}>
          <Plus size={20} />
          Add New Assignment
        </button>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search assignments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'not_started' ? 'active' : ''}`}
            onClick={() => setFilterStatus('not_started')}
          >
            Not Started
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'in_progress' ? 'active' : ''}`}
            onClick={() => setFilterStatus('in_progress')}
          >
            In Progress
          </button>
          <button 
            className={`filter-btn ${filterStatus === 'completed' ? 'active' : ''}`}
            onClick={() => setFilterStatus('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Assignments Grid */}
      <div className="assignments-grid">
        {filteredAssignments.map(assignment => {
          const projects = getAssignmentProjects(assignment.id);
          const completedCount = getCompletedProjectsCount(assignment.id);
          const overallProgress = calculateOverallProgress(assignment.id);
          
          return (
            <div key={assignment.id} className="assignment-card" onClick={() => handleViewClick(assignment)}>
              <div className="assignment-card-header">
                <h3>{assignment.name}</h3>
                <div className="card-actions">
                  <button
                    className="action-btn-small edit"
                    onClick={(e) => { e.stopPropagation(); handleEditClick(assignment); }}
                    title="Edit"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    className="action-btn-small view"
                    onClick={(e) => { e.stopPropagation(); handleViewClick(assignment); }}
                    title="View"
                  >
                    <Eye size={14} />
                  </button>
                </div>
              </div>

              <span 
                className={`status-badge-card ${assignment.status}`}
                style={{ background: `${getStatusColor(assignment.status)}20`, color: getStatusColor(assignment.status) }}
              >
                {assignment.status.replace('_', ' ')}
              </span>

              <div className="assignment-card-body">
                <div className="projects-summary">
                  <div className="summary-header">
                    <FolderKanban size={16} />
                    <span>{completedCount} of {projects.length} projects completed</span>
                  </div>
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar-fill" 
                      style={{ width: `${overallProgress}%` }}
                    >
                      <div className="progress-shine"></div>
                    </div>
                  </div>
                </div>

                <div className="assignment-date">
                  <Calendar size={14} />
                  <span>Started: {assignment.startDate}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredAssignments.length === 0 && (
        <div className="no-results">
          <Briefcase size={48} />
          <h3>No assignments found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content assignment-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {modalMode === 'add' && 'Add New Assignment'}
                {modalMode === 'edit' && 'Edit Assignment'}
                {modalMode === 'view' && selectedAssignment?.name}
              </h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <X size={24} />
              </button>
            </div>

            {modalMode === 'view' ? (
              // View Mode - Show Projects Details
              <div className="assignment-view-details">
                <div className="view-section">
                  <div className="section-title">
                    <Building2 size={20} />
                    <h3>Assignment Information</h3>
                  </div>
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="label">Company:</span>
                      <span className="value">{selectedAssignment.companyName}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Status:</span>
                      <span className={`status-badge ${selectedAssignment.status}`}>
                        {selectedAssignment.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="projects-divider"></div>

                <div className="view-section">
                  <div className="section-title">
                    <FolderKanban size={20} />
                    <h3>Projects ({getAssignmentProjects(selectedAssignment.id).length})</h3>
                  </div>

                  <div className="projects-list-view">
                    {getAssignmentProjects(selectedAssignment.id).map((project, index) => (
                      <div key={project.id} className="project-detail-card">
                        <div className="project-header">
                          <h4>{project.name}</h4>
                          <span className="progress-badge">{project.progress}%</span>
                        </div>
                        
                        <div className="progress-bar-container">
                          <div 
                            className="progress-bar-fill" 
                            style={{ width: `${project.progress}%` }}
                          >
                            <div className="progress-shine"></div>
                          </div>
                        </div>

                        <div className="project-details-grid">
                          <div className="detail-section">
                            <div className="detail-title">
                              <Award size={16} />
                              <span>Senior Consultant</span>
                            </div>
                            <p>{project.consultantNames?.[0] || 'Not assigned'}</p>
                          </div>

                          <div className="detail-section">
                            <div className="detail-title">
                              <User size={16} />
                              <span>Project Coordinator</span>
                            </div>
                            <p>Coordination Team</p>
                          </div>

                          <div className="detail-section">
                            <div className="detail-title">
                              <User size={16} />
                              <span>Project Leader</span>
                            </div>
                            <p>Team Lead</p>
                          </div>

                          <div className="detail-section">
                            <div className="detail-title">
                              <Users size={16} />
                              <span>Consulting Team</span>
                            </div>
                            <div className="team-chips">
                              {project.consultantNames?.map((name, i) => (
                                <span key={i} className="team-chip">{name}</span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="project-meta">
                          <span>
                            <Calendar size={14} />
                            {project.startDate} - {project.endDate}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // Add/Edit Mode - Form
              <form onSubmit={handleSubmit} className="assignment-form">
                {/* Basic Information */}
                <div className="form-section">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Company Name *</label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleFormChange}
                        required
                        placeholder="Enter company name"
                      />
                    </div>

                    <div className="form-group">
                      <label>Assignment Name *</label>
                      <input
                        type="text"
                        name="assignmentName"
                        value={formData.assignmentName}
                        onChange={handleFormChange}
                        required
                        placeholder="Auto-filled from company name"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Sponsor</label>
                      <input
                        type="text"
                        name="sponsor"
                        value={formData.sponsor}
                        onChange={handleFormChange}
                        placeholder="Client Super Admin"
                      />
                    </div>

                    <div className="form-group">
                      <label>Phone No. (Sponsor)</label>
                      <input
                        type="tel"
                        name="sponsorPhone"
                        value={formData.sponsorPhone}
                        onChange={handleFormChange}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Email (Sponsor)</label>
                      <input
                        type="email"
                        name="sponsorEmail"
                        value={formData.sponsorEmail}
                        onChange={handleFormChange}
                        placeholder="sponsor@company.com"
                      />
                    </div>

                    <div className="form-group">
                      <label>CEM</label>
                      <select
                        name="cem"
                        value={formData.cem}
                        onChange={handleFormChange}
                      >
                        <option value="">Company Super Admin</option>
                        {managers.map(manager => (
                          <option key={manager.id} value={manager.id}>
                            {manager.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Projects Section */}
                {formData.projects.map((project, projectIndex) => (
                  <div key={projectIndex} className="project-form-section">
                    <div className="project-section-header">
                      <h3>
                        <FolderKanban size={20} />
                        Project {projectIndex + 1}
                      </h3>
                      {formData.projects.length > 1 && (
                        <button
                          type="button"
                          className="remove-project-btn"
                          onClick={() => removeProject(projectIndex)}
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Project Name *</label>
                      <input
                        type="text"
                        value={project.name}
                        onChange={(e) => handleProjectChange(projectIndex, 'name', e.target.value)}
                        required
                        placeholder="Enter project name"
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Start Date *</label>
                        <input
                          type="date"
                          value={project.startDate}
                          onChange={(e) => handleProjectChange(projectIndex, 'startDate', e.target.value)}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>End Date *</label>
                        <input
                          type="date"
                          value={project.endDate}
                          onChange={(e) => handleProjectChange(projectIndex, 'endDate', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-divider"></div>

                    {/* Senior Consultant & Project Coordinator */}
                    <div className="form-row">
                      <div className="form-group">
                        <label>Senior Consultant</label>
                        <select
                          value={project.seniorConsultant}
                          onChange={(e) => handleProjectChange(projectIndex, 'seniorConsultant', e.target.value)}
                        >
                          <option value="">Company Admin</option>
                          {consultants.filter(c => c.specialization === 'Senior Consultant').map(consultant => (
                            <option key={consultant.id} value={consultant.id}>
                              {consultant.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Project Coordinator</label>
                        <input
                          type="text"
                          value={project.projectCoordinator}
                          onChange={(e) => handleProjectChange(projectIndex, 'projectCoordinator', e.target.value)}
                          placeholder="Client Admin"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Phone No.</label>
                        <input
                          type="tel"
                          value={project.coordinatorPhone}
                          onChange={(e) => handleProjectChange(projectIndex, 'coordinatorPhone', e.target.value)}
                          placeholder="+91 98765 43210"
                        />
                      </div>

                      <div className="form-group">
                        <label>Email</label>
                        <input
                          type="email"
                          value={project.coordinatorEmail}
                          onChange={(e) => handleProjectChange(projectIndex, 'coordinatorEmail', e.target.value)}
                          placeholder="coordinator@company.com"
                        />
                      </div>
                    </div>

                    <div className="form-divider"></div>

                    {/* Project Leader */}
                    <div className="form-row">
                      <div className="form-group">
                        <label>Project Leader</label>
                        <input
                          type="text"
                          value={project.projectLeader}
                          onChange={(e) => handleProjectChange(projectIndex, 'projectLeader', e.target.value)}
                          placeholder="Client Employee"
                        />
                      </div>

                      <div className="form-group">
                        <label>Phone No.</label>
                        <input
                          type="tel"
                          value={project.leaderPhone}
                          onChange={(e) => handleProjectChange(projectIndex, 'leaderPhone', e.target.value)}
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={project.leaderEmail}
                        onChange={(e) => handleProjectChange(projectIndex, 'leaderEmail', e.target.value)}
                        placeholder="leader@company.com"
                      />
                    </div>

                    {/* Consulting Team - Creative Solution */}
                    <div className="form-group">
                      <label>Consulting Team</label>
                      <div className="consulting-team-selector">
                        <div className="team-input-row">
                          <select 
                            className="consultant-dropdown"
                            id={`consultant-select-${projectIndex}`}
                          >
                            <option value="">Select consultant to add</option>
                            {consultants
                              .filter(c => !project.consultingTeam.includes(c.id))
                              .map(consultant => (
                                <option key={consultant.id} value={consultant.id}>
                                  {consultant.name} - {consultant.specialization}
                                </option>
                              ))
                            }
                          </select>
                          <button
                            type="button"
                            className="add-consultant-btn"
                            onClick={() => {
                              const select = document.getElementById(`consultant-select-${projectIndex}`);
                              addConsultantToTeam(projectIndex, select.value);
                              select.value = '';
                            }}
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        {/* Selected Consultants */}
                        {project.consultingTeam.length > 0 && (
                          <div className="selected-consultants">
                            {project.consultingTeam.map(consultantId => {
                              const consultant = consultants.find(c => c.id === consultantId);
                              return (
                                <div key={consultantId} className="selected-consultant-chip">
                                  <User size={14} />
                                  <span>{consultant?.name}</span>
                                  <button
                                    type="button"
                                    onClick={() => removeConsultantFromTeam(projectIndex, consultantId)}
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add Project Button */}
                <button
                  type="button"
                  className="add-project-btn"
                  onClick={addProject}
                >
                  <Plus size={18} />
                  Add Another Project
                </button>

                {/* Form Actions */}
                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {modalMode === 'add' ? 'Create Assignment' : 'Save Changes'}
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

export default Assignments;