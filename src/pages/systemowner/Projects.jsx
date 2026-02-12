import React, { useState } from 'react';
import {
  FolderKanban,
  Plus,
  Search,
  Edit2,
  Trash2,
  Building2,
  Calendar,
  Users,
  TrendingUp,
  X,
  User,
  CheckCircle,
  Clock,
  Lock,
  SkipForward,
} from 'lucide-react';
import {
  projects as initialProjects,
  assignments,
  companies,
  users,
} from '../../data/dummyData';
import './Projects.css';

// Dummy tasks per project
const projectTasksData = {
  1: [
    { id: 1, title: 'Initial site assessment', completed: true, locked: false },
    { id: 2, title: 'Stakeholder interviews', completed: true, locked: false },
    { id: 3, title: 'Data collection phase 1', completed: true, locked: false },
    { id: 4, title: 'Process mapping', completed: true, locked: false },
    { id: 5, title: 'Gap analysis', completed: true, locked: false },
    { id: 6, title: 'Inventory audit', completed: true, locked: false },
    { id: 7, title: 'System requirements', completed: true, locked: false },
    {
      id: 8,
      title: 'Vendor evaluation',
      completed: false,
      current: true,
      locked: false,
      skipped: false,
    },
    { id: 9, title: 'Implementation planning', completed: false, locked: true },
    { id: 10, title: 'Staff training plan', completed: false, locked: true },
    { id: 11, title: 'Pilot testing', completed: false, locked: true },
    { id: 12, title: 'Review & feedback', completed: false, locked: true },
    { id: 13, title: 'System deployment', completed: false, locked: true },
    { id: 14, title: 'Post-deployment review', completed: false, locked: true },
    { id: 15, title: 'Final documentation', completed: false, locked: true },
  ],
  2: [
    { id: 1, title: 'Define scope of study', completed: true, locked: false },
    { id: 2, title: 'Identify work elements', completed: true, locked: false },
    { id: 3, title: 'Set up timing tools', completed: true, locked: false },
    {
      id: 4,
      title: 'Observe and record cycle times',
      completed: true,
      locked: false,
    },
    {
      id: 5,
      title: 'Analyze time data',
      completed: false,
      current: true,
      locked: false,
    },
    {
      id: 6,
      title: 'Calculate standard times',
      completed: false,
      locked: true,
    },
    { id: 7, title: 'Identify bottlenecks', completed: false, locked: true },
    { id: 8, title: 'Recommend improvements', completed: false, locked: true },
    { id: 9, title: 'Prepare report', completed: false, locked: true },
    { id: 10, title: 'Present findings', completed: false, locked: true },
  ],
  3: [
    {
      id: 1,
      title: 'Budget baseline review',
      completed: false,
      current: true,
      locked: false,
    },
    {
      id: 2,
      title: 'Cost center identification',
      completed: false,
      locked: true,
    },
    { id: 3, title: 'Variance analysis', completed: false, locked: true },
    { id: 4, title: 'Cost reduction targets', completed: false, locked: true },
    { id: 5, title: 'Action plan creation', completed: false, locked: true },
    { id: 6, title: 'Implementation', completed: false, locked: true },
    { id: 7, title: 'Monitoring & tracking', completed: false, locked: true },
    { id: 8, title: 'Review meeting', completed: false, locked: true },
  ],
  4: [
    { id: 1, title: 'Process inventory', completed: true, locked: false },
    { id: 2, title: 'Document workflows', completed: true, locked: false },
    {
      id: 3,
      title: 'Interview process owners',
      completed: true,
      locked: false,
      skipped: true,
      skipReason: 'Process owner was unavailable, deferred to next phase',
    },
    { id: 4, title: 'Create process maps', completed: true, locked: false },
    { id: 5, title: 'Review & validate', completed: true, locked: false },
    {
      id: 6,
      title: 'Gap identification',
      completed: false,
      current: true,
      locked: false,
    },
    { id: 7, title: 'Recommendations report', completed: false, locked: true },
    { id: 8, title: 'Stakeholder sign-off', completed: false, locked: true },
  ],
  5: [
    { id: 1, title: 'QMS framework design', completed: true, locked: false },
    { id: 2, title: 'Policy development', completed: true, locked: false },
    {
      id: 3,
      title: 'Procedure documentation',
      completed: false,
      current: true,
      locked: false,
    },
    { id: 4, title: 'Internal audit plan', completed: false, locked: true },
    { id: 5, title: 'Training sessions', completed: false, locked: true },
    { id: 6, title: 'Mock audit', completed: false, locked: true },
    { id: 7, title: 'Corrective actions', completed: false, locked: true },
    {
      id: 8,
      title: 'Final certification prep',
      completed: false,
      locked: true,
    },
    { id: 9, title: 'ISO audit', completed: false, locked: true },
    { id: 10, title: 'Certification review', completed: false, locked: true },
  ],
};

const Projects = () => {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCompany, setFilterCompany] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedProject, setSelectedProject] = useState(null);
  const [tasks] = useState(projectTasksData);

  const [formData, setFormData] = useState({
    name: '',
    companyId: '',
    assignmentId: '',
    startDate: '',
    endDate: '',
    status: 'planning',
    budget: '',
    spent: '',
    consultants: [],
  });

  const consultants = users.filter((u) => u.role === 'consultant');

  // Get tasks for a project
  const getProjectTasks = (projectId) => {
    return tasks[parseInt(projectId)] || [];
  };

  // Calculate task stats
  const getTaskStats = (projectId) => {
    const projectTasks = getProjectTasks(projectId);
    const total = projectTasks.length;
    const completed = projectTasks.filter((t) => t.completed).length;
    const skipped = projectTasks.filter((t) => t.skipped).length;
    const remaining = total - completed - skipped;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, skipped, remaining, percentage };
  };

  // Calculate days remaining
  const getDaysRemaining = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Get urgency color based on days and tasks remaining
  const getUrgencyColor = (daysRemaining, tasksRemaining) => {
    if (daysRemaining < 0)
      return { color: '#ef4444', bg: '#fee2e2', label: 'Overdue' };
    if (daysRemaining <= 3 || (daysRemaining <= 7 && tasksRemaining >= 5)) {
      return { color: '#ef4444', bg: '#fee2e2', label: 'Critical' };
    }
    if (daysRemaining <= 14 || tasksRemaining >= 8) {
      return { color: '#f59e0b', bg: '#fef3c7', label: 'Warning' };
    }
    return { color: '#10b981', bg: '#d1fae5', label: 'On Track' };
  };

  // Filter projects
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === 'all' || project.status === filterStatus;
    const matchesCompany =
      filterCompany === 'all' || project.companyName === filterCompany;
    return matchesSearch && matchesStatus && matchesCompany;
  });

  // Get assignments for selected company
  const getAssignmentsForCompany = (companyId) => {
    return assignments.filter((a) => a.companyId === parseInt(companyId));
  };

  const stats = {
    total: projects.length,
    inProgress: projects.filter((p) => p.status === 'in_progress').length,
    completed: projects.filter((p) => p.status === 'completed').length,
  };

  const handleCardClick = (project) => {
    setSelectedProject(project);
    setModalMode('view');
    setShowModal(true);
  };

  const handleEditClick = (e, project) => {
    e.stopPropagation();
    setModalMode('edit');
    setSelectedProject(project);
    const assignment = assignments.find((a) => a.id === project.assignmentId);
    setFormData({
      name: project.name,
      companyId: assignment?.companyId || '',
      assignmentId: project.assignmentId,
      startDate: project.startDate,
      endDate: project.endDate,
      status: project.status,
      budget: project.budget,
      spent: project.spent,
      consultants: project.consultants || [],
    });
    setShowModal(true);
  };

  const handleDeleteClick = (e, projectId) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter((p) => p.id !== projectId));
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'companyId' ? { assignmentId: '' } : {}),
    }));
  };

  const addConsultant = (consultantId) => {
    if (!consultantId) return;
    setFormData((prev) => ({
      ...prev,
      consultants: prev.consultants.includes(parseInt(consultantId))
        ? prev.consultants
        : [...prev.consultants, parseInt(consultantId)],
    }));
  };

  const removeConsultant = (consultantId) => {
    setFormData((prev) => ({
      ...prev,
      consultants: prev.consultants.filter((id) => id !== consultantId),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const assignment = assignments.find(
      (a) => a.id === parseInt(formData.assignmentId),
    );
    const company = companies.find(
      (c) => c.id === parseInt(formData.companyId),
    );
    const consultantsList = consultants.filter((c) =>
      formData.consultants.includes(c.id),
    );

    if (modalMode === 'add') {
      const newProject = {
        id: projects.length + 1,
        ...formData,
        companyId: parseInt(formData.companyId),
        assignmentId: parseInt(formData.assignmentId),
        companyName: company.name,
        assignmentName: assignment.name,
        consultantNames: consultantsList.map((c) => c.name),
        budget: parseFloat(formData.budget) || 0,
        spent: parseFloat(formData.spent) || 0,
        progress: 0,
        description: '',
      };
      setProjects([...projects, newProject]);
    } else {
      setProjects(
        projects.map((p) =>
          p.id === selectedProject.id
            ? {
                ...p,
                ...formData,
                companyId: parseInt(formData.companyId),
                assignmentId: parseInt(formData.assignmentId),
                companyName: company.name,
                assignmentName: assignment.name,
                consultantNames: consultantsList.map((c) => c.name),
                budget: parseFloat(formData.budget) || 0,
                spent: parseFloat(formData.spent) || 0,
              }
            : p,
        ),
      );
    }
    setShowModal(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      planning: '#f59e0b',
      in_progress: '#3b82f6',
      completed: '#10b981',
      on_hold: '#ef4444',
    };
    return colors[status] || '#6b7280';
  };

  // Format date dd-mm-yyyy
  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const [year, month, day] = dateStr.split('-');
    return `${day}-${month}-${year}`;
  };

  const uniqueCompanies = [...new Set(projects.map((p) => p.companyName))];

  // Get senior consultant for project
  const getSeniorConsultant = (project) => {
    return project.consultantNames?.[0] || 'Not Assigned';
  };

  return (
    <div className="projects-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1>
            <FolderKanban size={32} />
            Projects Management
          </h1>
          <p>Manage all projects across companies and assignments</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setModalMode('add');
            setFormData({
              name: '',
              companyId: '',
              assignmentId: '',
              startDate: '',
              endDate: '',
              status: 'planning',
              budget: '',
              spent: '',
              consultants: [],
            });
            setShowModal(true);
          }}
        >
          <Plus size={20} />
          Add New Project
        </button>
      </div>

      {/* Stats Cards - Only 3 */}
      <div className="projects-stats">
        <div className="stat-card-small">
          <div className="stat-icon-small" style={{ background: '#eff6ff' }}>
            <FolderKanban size={20} style={{ color: '#3b82f6' }} />
          </div>
          <div>
            <h3>{stats.total}</h3>
            <p>Total Projects</p>
          </div>
        </div>
        <div className="stat-card-small">
          <div className="stat-icon-small" style={{ background: '#dbeafe' }}>
            <TrendingUp size={20} style={{ color: '#2563eb' }} />
          </div>
          <div>
            <h3>{stats.inProgress}</h3>
            <p>In Progress</p>
          </div>
        </div>
        <div className="stat-card-small">
          <div className="stat-icon-small" style={{ background: '#d1fae5' }}>
            <CheckCircle size={20} style={{ color: '#10b981' }} />
          </div>
          <div>
            <h3>{stats.completed}</h3>
            <p>Completed</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="filter-select"
          value={filterCompany}
          onChange={(e) => setFilterCompany(e.target.value)}
        >
          <option value="all">All Companies</option>
          {uniqueCompanies.map((company, index) => (
            <option key={index} value={company}>
              {company}
            </option>
          ))}
        </select>

        <div className="filter-buttons">
          {['all', 'planning', 'in_progress', 'completed'].map((status) => (
            <button
              key={status}
              className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
              onClick={() => setFilterStatus(status)}
            >
              {status === 'all'
                ? 'All'
                : status
                    .replace('_', ' ')
                    .replace(/\b\w/g, (l) => l.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => {
          const taskStats = getTaskStats(project.id);
          const daysRemaining = getDaysRemaining(project.endDate);
          const urgency = getUrgencyColor(daysRemaining, taskStats.remaining);

          return (
            <div
              key={project.id}
              className="project-card"
              onClick={() => handleCardClick(project)}
            >
              {/* Card Header */}
              <div className="project-card-header">
                <div className="project-title-section">
                  <h3>{project.name}</h3>
                  <p className="project-company">
                    <Building2 size={13} />
                    {project.companyName}
                  </p>
                </div>
                <div className="project-actions">
                  <button
                    className="action-btn edit"
                    onClick={(e) => handleEditClick(e, project)}
                    title="Edit"
                  >
                    <Edit2 size={15} />
                  </button>
                  <button
                    className="action-btn delete"
                    onClick={(e) => handleDeleteClick(e, project.id)}
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {/* Status Badge */}
              <span
                className="status-badge"
                style={{
                  background: `${getStatusColor(project.status)}20`,
                  color: getStatusColor(project.status),
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  textTransform: 'capitalize',
                }}
              >
                {project.status.replace('_', ' ')}
              </span>

              {/* Task Progress */}
              <div className="task-progress-section">
                <div className="task-progress-header">
                  <span className="task-progress-label">
                    {taskStats.completed} tasks completed from {taskStats.total}
                  </span>
                  <span className="task-progress-percent">
                    {taskStats.percentage}%
                  </span>
                </div>
                <div className="progress-bar-container">
                  <div
                    className="progress-bar-fill"
                    style={{
                      width: `${taskStats.percentage}%`,
                      background: `linear-gradient(90deg, ${getStatusColor(project.status)}, ${getStatusColor(project.status)}cc)`,
                    }}
                  >
                    <div className="progress-shine"></div>
                  </div>
                </div>
              </div>

              {/* Meta Info */}
              <div className="project-meta">
                <div className="meta-item">
                  <Calendar size={14} />
                  <span>
                    {formatDate(project.startDate)} -{' '}
                    {formatDate(project.endDate)}
                  </span>
                  <User size={14} />
                  <span>
                    {project.consultantNames?.length || 0} Consultants
                  </span>
                </div>
              </div>

              {/* Urgency Indicator */}
              <div
                className="urgency-indicator"
                style={{ background: urgency.bg, color: urgency.color }}
              >
                <div
                  className="urgency-dot"
                  style={{ background: urgency.color }}
                />
                <span>
                  {daysRemaining < 0
                    ? `${Math.abs(daysRemaining)} days overdue`
                    : `${daysRemaining} days left`}{' '}
                  | {taskStats.remaining} tasks remaining
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="no-results">
          <FolderKanban size={48} />
          <h3>No projects found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-content project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>
                {modalMode === 'add' && 'Add New Project'}
                {modalMode === 'edit' && 'Edit Project'}
                {modalMode === 'view' && selectedProject?.name}
              </h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <X size={24} />
              </button>
            </div>

            {modalMode === 'view' && selectedProject ? (
              // View Mode
              <div className="project-view-details">
                {/* Basic Info */}
                <div className="view-basic-info">
                  <div className="view-info-row">
                    <Building2 size={18} />
                    <div>
                      <label>Company & Assignment</label>
                      <p>
                        {selectedProject.companyName || 'N/A'} —{' '}
                        {selectedProject.assignmentName || 'N/A'}
                      </p>
                    </div>
                  </div>
                  <div className="view-info-row">
                    <Calendar size={18} />
                    <div>
                      <label>Duration</label>
                      <p>
                        {formatDate(selectedProject.startDate)} to{' '}
                        {formatDate(selectedProject.endDate)}
                      </p>
                    </div>
                  </div>
                  <div className="view-info-row">
                    <User size={18} />
                    <div>
                      <label>Senior Consultant</label>
                      <p>{getSeniorConsultant(selectedProject)}</p>
                    </div>
                  </div>
                  <div className="view-info-row">
                    <User size={18} />
                    <div>
                      <label>Project Coordinator</label>
                      <p>Coordination Team</p>
                    </div>
                  </div>
                  <div className="view-info-row">
                    <User size={18} />
                    <div>
                      <label>Project Leader</label>
                      <p>Team Lead</p>
                    </div>
                  </div>
                </div>

                <div className="view-divider"></div>

                {/* Action Plan */}
                <div className="view-action-plan">
                  <h4>
                    <CheckCircle size={18} />
                    Action Plan
                  </h4>
                  <div className="tasks-readonly-list">
                    {getProjectTasks(selectedProject.id).map((task, index) => (
                      <div
                        key={task.id}
                        className={`task-readonly-item ${task.completed ? 'completed' : ''} ${task.skipped ? 'skipped' : ''} ${task.locked ? 'locked' : ''} ${task.current ? 'current' : ''}`}
                      >
                        <div className="task-readonly-left">
                          {task.locked ? (
                            <div className="task-icon-locked">
                              <Lock size={14} />
                            </div>
                          ) : task.skipped ? (
                            <div className="task-icon-skipped">
                              <SkipForward size={14} />
                            </div>
                          ) : task.completed ? (
                            <div className="task-icon-completed">
                              <CheckCircle size={14} />
                            </div>
                          ) : (
                            <div className="task-icon-current">
                              <Clock size={14} />
                            </div>
                          )}
                          <span className="task-seq">{index + 1}.</span>
                          <span className="task-readonly-title">
                            {task.title}
                          </span>
                        </div>

                        <div className="task-readonly-right">
                          {task.completed && !task.skipped && (
                            <span className="task-status-badge completed">
                              Done
                            </span>
                          )}
                          {task.skipped && (
                            <span className="task-status-badge skipped">
                              Skipped
                            </span>
                          )}
                          {task.current && (
                            <span className="task-status-badge current">
                              Current
                            </span>
                          )}
                          {task.locked && (
                            <span className="task-status-badge locked">
                              Locked
                            </span>
                          )}
                        </div>

                        {/* Skip Reason */}
                        {task.skipped && task.skipReason && (
                          <div className="skip-reason-view">
                            <span>Reason: {task.skipReason}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="view-divider"></div>

                {/* Consulting Team */}
                <div className="view-consulting-team">
                  <h4>
                    <Users size={18} />
                    Consulting Team
                  </h4>
                  <div className="view-team-list">
                    {selectedProject.consultantNames?.map((name, index) => (
                      <div key={index} className="view-team-member">
                        <div className="view-team-avatar">
                          <User size={16} />
                        </div>
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // Add/Edit Mode
              <form onSubmit={handleSubmit} className="project-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Project Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      required
                      placeholder="Enter project name"
                    />
                  </div>

                  <div className="form-group">
                    <label>Company *</label>
                    <select
                      name="companyId"
                      value={formData.companyId}
                      onChange={handleFormChange}
                      required
                    >
                      <option value="">Select Company</option>
                      {companies.map((company) => (
                        <option key={company.id} value={company.id}>
                          {company.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Assignment *</label>
                    <select
                      name="assignmentId"
                      value={formData.assignmentId}
                      onChange={handleFormChange}
                      required
                      disabled={!formData.companyId}
                    >
                      <option value="">
                        {formData.companyId
                          ? 'Select Assignment'
                          : 'Select Company First'}
                      </option>
                      {formData.companyId &&
                        getAssignmentsForCompany(formData.companyId).map(
                          (a) => (
                            <option key={a.id} value={a.id}>
                              {a.name}
                            </option>
                          ),
                        )}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleFormChange}
                    >
                      <option value="planning">Planning</option>
                      <option value="in_progress">In Progress</option>
                      <option value="on_hold">On Hold</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Start Date *</label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>End Date *</label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Budget (₹)</label>
                    <input
                      type="number"
                      name="budget"
                      value={formData.budget}
                      onChange={handleFormChange}
                      placeholder="Enter budget"
                    />
                  </div>
                  <div className="form-group">
                    <label>Spent (₹)</label>
                    <input
                      type="number"
                      name="spent"
                      value={formData.spent}
                      onChange={handleFormChange}
                      placeholder="Enter spent"
                    />
                  </div>
                </div>

                {/* Consulting Team */}
                <div className="form-group">
                  <label>Consulting Team</label>
                  <div className="consulting-team-selector">
                    <div className="team-input-row">
                      <select
                        className="consultant-dropdown"
                        id="consultant-select-proj"
                      >
                        <option value="">Select consultant to add</option>
                        {consultants
                          .filter((c) => !formData.consultants.includes(c.id))
                          .map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name} - {c.specialization}
                            </option>
                          ))}
                      </select>
                      <button
                        type="button"
                        className="add-consultant-btn"
                        onClick={() => {
                          const sel = document.getElementById(
                            'consultant-select-proj',
                          );
                          addConsultant(sel.value);
                          sel.value = '';
                        }}
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {formData.consultants.length > 0 && (
                      <div className="selected-consultants">
                        {formData.consultants.map((consultantId) => {
                          const consultant = consultants.find(
                            (c) => c.id === consultantId,
                          );
                          return (
                            <div
                              key={consultantId}
                              className="selected-consultant-chip"
                            >
                              <User size={14} />
                              <span>{consultant?.name}</span>
                              <button
                                type="button"
                                onClick={() => removeConsultant(consultantId)}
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

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {modalMode === 'add' ? 'Add Project' : 'Save Changes'}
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

export default Projects;
