import React, { useState } from 'react';
import {
  FolderKanban,
  TrendingUp,
  CheckCircle,
  Clock,
  Building2,
  ChevronDown,
  ChevronRight,
  Calendar,
  Users,
  User,
  Award,
  DollarSign,
  Activity,
  FileText
} from 'lucide-react';
import { 
  dashboardStats, 
  assignments,
  projects as allProjects,
  users
} from '../../data/dummyData';
import './ClientDashboard.css';

const ClientDashboard = () => {
  const stats = dashboardStats.client;
  
  // Client company (assuming client is from TATA - company ID 1)
  const clientCompanyId = 1;
  const clientCompanyName = "TATA";
  
  // State for expandable assignments
  const [expandedAssignments, setExpandedAssignments] = useState({});

  // Get assignments for client's company
  const clientAssignments = assignments.filter(assignment => 
    assignment.companyId === clientCompanyId
  );

  // Get projects for an assignment
  const getProjectsForAssignment = (assignmentId) => {
    return allProjects.filter(p => p.assignmentId === assignmentId);
  };

  // Get all projects for client
  const allClientProjects = allProjects.filter(p => 
    clientAssignments.some(a => a.id === p.assignmentId)
  );

  // Calculate overall progress
  const calculateOverallProgress = () => {
    if (allClientProjects.length === 0) return 0;
    const totalProgress = allClientProjects.reduce((sum, p) => sum + p.progress, 0);
    return Math.round(totalProgress / allClientProjects.length);
  };

  // Calculate total budget and spent
  const calculateFinancials = () => {
    const totalBudget = allClientProjects.reduce((sum, p) => sum + (p.budget || 0), 0);
    const totalSpent = allClientProjects.reduce((sum, p) => sum + (p.spent || 0), 0);
    return { totalBudget, totalSpent };
  };

  const { totalBudget, totalSpent } = calculateFinancials();
  const overallProgress = calculateOverallProgress();

  // Toggle assignment expansion
  const toggleAssignment = (assignmentId) => {
    setExpandedAssignments(prev => ({
      ...prev,
      [assignmentId]: !prev[assignmentId]
    }));
  };

  // Get unique consultants across all projects
  const getAllConsultants = () => {
    const consultantIds = new Set();
    allClientProjects.forEach(project => {
      if (project.consultants) {
        project.consultants.forEach(id => consultantIds.add(id));
      }
    });
    return Array.from(consultantIds).map(id => 
      users.find(u => u.id === id)
    ).filter(Boolean);
  };

  const consultants = getAllConsultants();

  const statsCards = [
    {
      icon: FolderKanban,
      label: 'Active Projects',
      value: allClientProjects.filter(p => p.status === 'in_progress').length,
      color: '#3b82f6',
      bgColor: '#eff6ff',
      trend: `${allClientProjects.length} total`
    },
    {
      icon: CheckCircle,
      label: 'Completed Projects',
      value: allClientProjects.filter(p => p.status === 'completed').length,
      color: '#10b981',
      bgColor: '#ecfdf5',
      trend: `${stats.completedProjects} finished`
    },
    {
      icon: TrendingUp,
      label: 'Overall Progress',
      value: `${overallProgress}%`,
      color: '#f59e0b',
      bgColor: '#fffbeb',
      trend: stats.nextMilestone
    },
    {
      icon: Building2,
      label: 'Active Locations',
      value: clientAssignments.filter(a => a.status === 'in_progress').length,
      color: '#8b5cf6',
      bgColor: '#f5f3ff',
      trend: `${clientAssignments.length} total branches`
    }
  ];

  return (
    <div className="dashboard client-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {clientCompanyName}</h1>
          <p>Track your projects across all locations</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ background: stat.bgColor }}>
                <Icon size={24} style={{ color: stat.color }} />
              </div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <h2 className="stat-value">{stat.value}</h2>
                <span className="stat-trend">{stat.trend}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Financial Overview
      <div className="financial-overview-card">
        <div className="financial-header">
          <h3>
            <DollarSign size={20} />
            Financial Overview
          </h3>
        </div>
        <div className="financial-content">
          <div className="financial-item">
            <span className="financial-label">Total Budget</span>
            <span className="financial-value budget">₹{(totalBudget / 100000).toFixed(2)}L</span>
          </div>
          <div className="financial-item">
            <span className="financial-label">Total Spent</span>
            <span className="financial-value spent">₹{(totalSpent / 100000).toFixed(2)}L</span>
          </div>
          <div className="financial-item">
            <span className="financial-label">Remaining</span>
            <span className="financial-value remaining">₹{((totalBudget - totalSpent) / 100000).toFixed(2)}L</span>
          </div>
          <div className="financial-item wide">
            <span className="financial-label">Budget Utilization</span>
            <div className="budget-progress-container">
              <div className="budget-progress-bar">
                <div 
                  className="budget-progress-fill" 
                  style={{ 
                    width: `${(totalSpent / totalBudget) * 100}%`,
                    background: (totalSpent / totalBudget) > 0.9 ? '#ef4444' : 
                               (totalSpent / totalBudget) > 0.7 ? '#f59e0b' : '#10b981'
                  }}
                />
              </div>
              <span className="budget-percentage">{((totalSpent / totalBudget) * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Content */}
      <div className="client-main-grid">
        {/* Assignments & Projects */}
        <div className="dashboard-card client-projects-card">
          <div className="card-header">
            <h3>
              <FolderKanban size={20} />
              Projects by Location
            </h3>
          </div>
          
          <div className="assignments-accordion">
            {clientAssignments.map(assignment => {
              const isExpanded = expandedAssignments[assignment.id];
              const assignmentProjects = getProjectsForAssignment(assignment.id);
              const assignmentProgress = assignmentProjects.length > 0
                ? Math.round(assignmentProjects.reduce((sum, p) => sum + p.progress, 0) / assignmentProjects.length)
                : 0;
              
              return (
                <div key={assignment.id} className="assignment-accordion-item">
                  <div 
                    className="assignment-accordion-header"
                    onClick={() => toggleAssignment(assignment.id)}
                  >
                    <div className="assignment-info">
                      {isExpanded ? (
                        <ChevronDown size={20} className="chevron-icon" />
                      ) : (
                        <ChevronRight size={20} className="chevron-icon" />
                      )}
                      <div className="assignment-details">
                        <h4>{assignment.name}</h4>
                        <p className="assignment-meta">
                          {assignmentProjects.length} Projects • {assignmentProgress}% Complete
                        </p>
                      </div>
                    </div>
                    <div className="assignment-badges">
                      <span className={`status-badge ${assignment.status}`}>
                        {assignment.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="assignment-accordion-content">
                      {assignmentProjects.length > 0 ? (
                        <div className="projects-list-client">
                          {assignmentProjects.map(project => (
                            <div key={project.id} className="project-card-client">
                              <div className="project-card-header">
                                <div>
                                  <h5>{project.name}</h5>
                                  <p className="project-description">{project.description}</p>
                                </div>
                                <span className={`status-badge-small ${project.status}`}>
                                  {project.status.replace('_', ' ')}
                                </span>
                              </div>

                              <div className="project-progress-section">
                                <div className="progress-header">
                                  <span className="progress-label">Progress</span>
                                  <span className="progress-percent">{project.progress}%</span>
                                </div>
                                <div className="progress-bar-container">
                                  <div 
                                    className="progress-bar-fill" 
                                    style={{ 
                                      width: `${project.progress}%`,
                                      background: project.status === 'completed' ? '#10b981' : 
                                                project.status === 'in_progress' ? '#3b82f6' : '#f59e0b'
                                    }}
                                  >
                                    <div className="progress-shine"></div>
                                  </div>
                                </div>
                              </div>

                              <div className="project-meta-grid">
                                <div className="meta-item">
                                  <Calendar size={14} />
                                  <span>{project.startDate} - {project.endDate}</span>
                                </div>
                                <div className="meta-item">
                                  <DollarSign size={14} />
                                  <span>₹{(project.budget / 100000).toFixed(1)}L Budget</span>
                                </div>
                              </div>

                              <div className="project-team">
                                <Users size={14} />
                                <span>Team: {project.consultantNames?.join(', ')}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="no-projects-message">
                          <p>No projects in this location yet</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Consulting Team */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>
              <Users size={20} />
              Consulting Team
            </h3>
          </div>
          
          <div className="consultants-list">
            {consultants.map(consultant => (
              <div key={consultant.id} className="consultant-card">
                <div className="consultant-avatar">
                  <User size={20} />
                </div>
                <div className="consultant-info">
                  <h4>{consultant.name}</h4>
                  <p className="consultant-role">{consultant.specialization || 'Consultant'}</p>
                  <span className="consultant-experience">{consultant.experience}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Milestones & Timeline */}
      <div className="dashboard-card">
        <div className="card-header">
          <h3>
            <Activity size={20} />
            Recent Milestones
          </h3>
        </div>
        
        <div className="milestones-timeline">
          <div className="milestone-item completed">
            <div className="milestone-icon">
              <CheckCircle size={16} />
            </div>
            <div className="milestone-content">
              <h4>Initial Assessment Completed</h4>
              <p>All baseline data collected and analyzed</p>
              <span className="milestone-date">2 weeks ago</span>
            </div>
          </div>

          <div className="milestone-item completed">
            <div className="milestone-icon">
              <CheckCircle size={16} />
            </div>
            <div className="milestone-content">
              <h4>Stakeholder Workshops Done</h4>
              <p>Conducted workshops with all department heads</p>
              <span className="milestone-date">1 week ago</span>
            </div>
          </div>

          <div className="milestone-item current">
            <div className="milestone-icon">
              <Clock size={16} />
            </div>
            <div className="milestone-content">
              <h4>Implementation Phase</h4>
              <p>Rolling out recommendations across departments</p>
              <span className="milestone-date">In Progress</span>
            </div>
          </div>

          <div className="milestone-item upcoming">
            <div className="milestone-icon">
              <Calendar size={16} />
            </div>
            <div className="milestone-content">
              <h4>Final Review Scheduled</h4>
              <p>Comprehensive review with senior management</p>
              <span className="milestone-date">In 2 weeks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reports Section */}
      <div className="dashboard-card">
        <div className="card-header">
          <h3>
            <FileText size={20} />
            Available Reports
          </h3>
        </div>
        
        <div className="reports-grid">
          <div className="report-card">
            <div className="report-icon">
              <FileText size={24} />
            </div>
            <div className="report-info">
              <h4>Monthly Progress Report</h4>
              <p>January 2024</p>
              <button className="download-btn">Download PDF</button>
            </div>
          </div>

          <div className="report-card">
            <div className="report-icon">
              <FileText size={24} />
            </div>
            <div className="report-info">
              <h4>Cost Analysis Report</h4>
              <p>Q4 2023</p>
              <button className="download-btn">Download PDF</button>
            </div>
          </div>

          <div className="report-card">
            <div className="report-icon">
              <FileText size={24} />
            </div>
            <div className="report-info">
              <h4>Implementation Summary</h4>
              <p>December 2023</p>
              <button className="download-btn">Download PDF</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;