import React, { useState } from 'react';
import {
  FolderKanban,
  CheckCircle,
  Clock,
  AlertCircle,
  ChevronDown,
  ChevronRight,
  Lock,
  Calendar,
  ListTodo,
  Bell,
  Activity,
  Users,
  User
} from 'lucide-react';
import { 
  dashboardStats, 
  activityLog, 
  assignments,
  projects as allProjects,
  announcements,
  users
} from '../../data/dummyData';
import './Dashboard.css';

const ConsultantDashboard = () => {
  const stats = dashboardStats.consultant;
  
  // State for expandable assignments
  const [expandedAssignments, setExpandedAssignments] = useState({});
  
  // State for selected project (to show its tasks)
  const [selectedProject, setSelectedProject] = useState(null);
  
  // State for tasks - organized by project
  const [projectTasks, setProjectTasks] = useState({
    1: [ // Project ID 1: Inventory Management System
      { id: 1, title: 'Complete project kickoff meeting', completed: true, locked: false },
      { id: 2, title: 'Submit initial assessment report', completed: true, locked: false },
      { id: 3, title: 'Conduct stakeholder interviews', completed: false, current: true, locked: false },
      { id: 4, title: 'Analyze workflow data', completed: false, locked: true },
      { id: 5, title: 'Prepare recommendation document', completed: false, locked: true },
      { id: 6, title: 'Present findings to client', completed: false, locked: true },
    ],
    2: [ // Project ID 2: Time and Motion Study
      { id: 1, title: 'Review current processes', completed: true, locked: false },
      { id: 2, title: 'Set up measurement tools', completed: false, current: true, locked: false },
      { id: 3, title: 'Collect baseline data', completed: false, locked: true },
      { id: 4, title: 'Analyze efficiency metrics', completed: false, locked: true },
      { id: 5, title: 'Create optimization plan', completed: false, locked: true },
    ],
    3: [ // Project ID 3: Cost Control Implementation
      { id: 1, title: 'Initial cost audit', completed: false, current: true, locked: false },
      { id: 2, title: 'Identify cost centers', completed: false, locked: true },
      { id: 3, title: 'Develop control measures', completed: false, locked: true },
      { id: 4, title: 'Implementation review', completed: false, locked: true },
    ]
  });

  const [showSkipModal, setShowSkipModal] = useState(false);
  const [skipTaskId, setSkipTaskId] = useState(null);
  const [skipReason, setSkipReason] = useState('');

  // Get assignments for current consultant (consultant ID 3 - Amit Patel)
  const consultantId = 3;
  const consultantAssignments = assignments.filter(assignment => 
    assignment.teamConsultants && assignment.teamConsultants.includes(consultantId)
  );

  // Get projects for an assignment
  const getProjectsForAssignment = (assignmentId) => {
    return allProjects.filter(p => p.assignmentId === assignmentId);
  };

  // Get team members for current consultant
  const getTeamMembers = () => {
    const teamMemberIds = new Set();
    
    // Get all assignments this consultant is part of
    consultantAssignments.forEach(assignment => {
      if (assignment.teamConsultants) {
        assignment.teamConsultants.forEach(id => {
          if (id !== consultantId) { // Exclude self
            teamMemberIds.add(id);
          }
        });
      }
    });

    // Get user details for team members
    return Array.from(teamMemberIds).map(id => 
      users.find(u => u.id === id)
    ).filter(Boolean);
  };

  const teamMembers = getTeamMembers();

  // Toggle assignment expansion
  const toggleAssignment = (assignmentId) => {
    setExpandedAssignments(prev => ({
      ...prev,
      [assignmentId]: !prev[assignmentId]
    }));
  };

  // Select project to show its tasks
  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  // Mark task as completed
  const handleTaskComplete = (taskId) => {
    if (!selectedProject) return;

    setProjectTasks(prev => {
      const tasks = prev[selectedProject.id] || [];
      const taskIndex = tasks.findIndex(t => t.id === taskId);
      
      const updatedTasks = tasks.map((task, index) => {
        if (task.id === taskId) {
          return { ...task, completed: true, current: false };
        }
        // Unlock and mark next task as current
        if (index === taskIndex + 1) {
          return { ...task, locked: false, current: true };
        }
        return task;
      });

      return {
        ...prev,
        [selectedProject.id]: updatedTasks
      };
    });
  };

  // Open skip modal
  const handleSkipClick = (taskId) => {
    setSkipTaskId(taskId);
    setShowSkipModal(true);
  };

  // Submit skip with reason
  const handleSkipSubmit = () => {
    if (skipReason.trim() && selectedProject) {
      setProjectTasks(prev => {
        const tasks = prev[selectedProject.id] || [];
        const taskIndex = tasks.findIndex(t => t.id === skipTaskId);
        
        const updatedTasks = tasks.map((task, index) => {
          if (task.id === skipTaskId) {
            return { 
              ...task, 
              completed: false, 
              current: false, 
              skipped: true, 
              skipReason: skipReason 
            };
          }
          // Unlock and mark next task as current
          if (index === taskIndex + 1) {
            return { ...task, locked: false, current: true };
          }
          return task;
        });

        return {
          ...prev,
          [selectedProject.id]: updatedTasks
        };
      });
      
      setShowSkipModal(false);
      setSkipReason('');
      setSkipTaskId(null);
    }
  };

  const statsCards = [
    {
      icon: FolderKanban,
      label: 'Assigned Projects',
      value: stats.assignedProjects,
      color: '#3b82f6',
      bgColor: '#eff6ff',
      trend: '3 active'
    },
    {
      icon: CheckCircle,
      label: 'Completed Tasks',
      value: stats.completedTasks,
      color: '#10b981',
      bgColor: '#ecfdf5',
      trend: '+4 this week'
    },
    {
      icon: Clock,
      label: 'Pending Tasks',
      value: stats.pendingTasks,
      color: '#f59e0b',
      bgColor: '#fffbeb',
      trend: '2 urgent'
    },
    {
      icon: AlertCircle,
      label: 'Upcoming Deadlines',
      value: stats.upcomingDeadlines,
      color: '#ef4444',
      bgColor: '#fee2e2',
      trend: 'Next: 3 days'
    }
  ];

  // Get current tasks for selected project
  const currentProjectTasks = selectedProject ? (projectTasks[selectedProject.id] || []) : [];

  return (
    <div className="dashboard consultant-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Consultant Dashboard</h1>
          <p>Track your assignments, projects, and tasks</p>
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

      {/* Main Content: Side by Side Layout */}
      <div className="consultant-main-grid">
        {/* Left: My Assignments & Projects */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>
              <FolderKanban size={20} />
              My Assignments & Projects
            </h3>
          </div>
          
          <div className="assignments-accordion">
            {consultantAssignments.map(assignment => {
              const isExpanded = expandedAssignments[assignment.id];
              const assignmentProjects = getProjectsForAssignment(assignment.id);
              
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
                      <div>
                        <h4>{assignment.name}</h4>
                        <p className="assignment-meta">
                          {assignment.companyName} • {assignmentProjects.length} Projects
                        </p>
                      </div>
                    </div>
                    <span className={`status-badge ${assignment.status}`}>
                      {assignment.status.replace('_', ' ')}
                    </span>
                  </div>

                  {isExpanded && (
                    <div className="assignment-accordion-content">
                      {assignmentProjects.length > 0 ? (
                        <div className="projects-list-consultant">
                          {assignmentProjects.map(project => (
                            <div 
                              key={project.id} 
                              className={`project-item-consultant ${selectedProject?.id === project.id ? 'selected' : ''}`}
                              onClick={() => handleProjectClick(project)}
                            >
                              <div className="project-header-consultant">
                                <div className="project-title-section">
                                  <h5>{project.name}</h5>
                                  <p className="project-description">{project.description}</p>
                                </div>
                                <div className="project-progress-section">
                                  <span className="progress-percent">{project.progress}%</span>
                                  <div className="progress-bar-mini">
                                    <div 
                                      className="progress-fill" 
                                      style={{ 
                                        width: `${project.progress}%`,
                                        background: project.status === 'completed' ? '#10b981' : 
                                                  project.status === 'in_progress' ? '#3b82f6' : '#f59e0b'
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>
                              
                              <div className="project-footer-consultant">
                                <div className="project-dates">
                                  <Calendar size={14} />
                                  <span>{project.startDate} - {project.endDate}</span>
                                </div>
                                <span className={`status-badge-small ${project.status}`}>
                                  {project.status.replace('_', ' ')}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="no-projects-message">
                          <p>No projects assigned yet</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {consultantAssignments.length === 0 && (
              <div className="no-assignments-message">
                <FolderKanban size={48} />
                <h4>No Assignments Yet</h4>
                <p>You haven't been assigned to any assignments yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Action Plan for Selected Project */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>
              <ListTodo size={20} />
              Action Plan
              {selectedProject && (
                <span className="selected-project-name">• {selectedProject.name}</span>
              )}
            </h3>
          </div>
          
          {selectedProject ? (
            <div className="tasks-list">
              {currentProjectTasks.map((task, index) => (
                <div 
                  key={task.id} 
                  className={`task-item ${task.completed ? 'completed' : ''} ${task.current ? 'current' : ''} ${task.skipped ? 'skipped' : ''}`}
                >
                  <div className="task-checkbox-section">
                    {task.locked ? (
                      <div className="task-lock">
                        <Lock size={16} />
                      </div>
                    ) : (
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleTaskComplete(task.id)}
                        disabled={task.completed || task.skipped}
                        className="task-checkbox"
                      />
                    )}
                  </div>
                  
                  <div className="task-content">
                    <p className="task-title">{task.title}</p>
                    {task.current && !task.completed && !task.skipped && (
                      <span className="current-badge">Current Task</span>
                    )}
                    {task.skipped && (
                      <div className="skip-info">
                        <span className="skipped-badge">Skipped</span>
                        <p className="skip-reason">Reason: {task.skipReason}</p>
                      </div>
                    )}
                  </div>

                  {task.current && !task.completed && !task.skipped && (
                    <button 
                      className="skip-btn"
                      onClick={() => handleSkipClick(task.id)}
                    >
                      Skip
                    </button>
                  )}

                  {task.completed && (
                    <CheckCircle size={20} className="completed-icon" />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="no-project-selected">
              <ListTodo size={48} />
              <h4>Select a Project</h4>
              <p>Click on any project to view its action plan</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Grid: Announcements, Activity, Team */}
      <div className="dashboard-grid consultant-bottom-grid">
        {/* Recent Announcements */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>
              <Bell size={20} />
              Recent Announcements
            </h3>
          </div>
          
          <div className="announcements-list">
            {announcements.filter(a => a.to.includes(consultantId)).map(announcement => (
              <div key={announcement.id} className="announcement-item">
                <div className={`announcement-priority ${announcement.priority}`}>
                  <AlertCircle size={16} />
                </div>
                <div className="announcement-content">
                  <h4>{announcement.title}</h4>
                  <p>{announcement.message}</p>
                  <span className="announcement-time">{announcement.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>
              <Activity size={20} />
              Recent Activity
            </h3>
          </div>
          
          <div className="activity-list">
            {activityLog.slice(0, 5).map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  <Activity size={16} />
                </div>
                <div className="activity-content">
                  <p>
                    <strong>{activity.user}</strong> {activity.action}{' '}
                    <span className="activity-target">{activity.target}</span>
                  </p>
                  <span className="activity-time">{activity.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>
              <Users size={20} />
              My Team
            </h3>
          </div>
          
          <div className="team-members-list">
            {teamMembers.length > 0 ? (
              teamMembers.map(member => (
                <div key={member.id} className="team-member-item">
                  <div className="member-avatar">
                    <User size={18} />
                  </div>
                  <div className="member-info">
                    <h4>{member.name}</h4>
                    <p>{member.specialization || member.role}</p>
                    <span className="member-experience">
                      {member.experience || 'Team Member'}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-team-message">
                <Users size={36} />
                <p>No team members yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Skip Task Modal */}
      {showSkipModal && (
        <div className="modal-overlay" onClick={() => setShowSkipModal(false)}>
          <div className="modal-content skip-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Skip Task</h2>
              <button className="close-btn" onClick={() => setShowSkipModal(false)}>
                <span>×</span>
              </button>
            </div>
            
            <div className="modal-body">
              <p className="skip-modal-description">
                Please provide a reason for skipping this task. This will help maintain transparency.
              </p>
              
              <div className="form-group">
                <label>Reason for Skipping *</label>
                <textarea
                  value={skipReason}
                  onChange={(e) => setSkipReason(e.target.value)}
                  placeholder="Enter your reason here..."
                  rows={4}
                  className="skip-reason-input"
                />
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="btn-secondary" 
                onClick={() => setShowSkipModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-primary" 
                onClick={handleSkipSubmit}
                disabled={!skipReason.trim()}
              >
                Skip Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsultantDashboard;