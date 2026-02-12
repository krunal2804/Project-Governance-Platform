import React from 'react';
import {
  Building2,
  Briefcase,
  FolderKanban,
  Users,
  TrendingUp,
  Activity,
  DollarSign,
  CheckCircle
} from 'lucide-react';
import { dashboardStats, activityLog, projects } from '../../data/dummyData';
import './Dashboard.css';

const Dashboard = () => {
  const stats = dashboardStats.system_owner;

  const statsCards = [
    {
      icon: Building2,
      label: 'Total Companies',
      value: stats.totalCompanies,
      color: '#3b82f6',
      bgColor: '#eff6ff',
      trend: '+2 this month'
    },
    {
      icon: Briefcase,
      label: 'Active Assignments',
      value: stats.totalAssignments,
      color: '#8b5cf6',
      bgColor: '#f5f3ff',
      trend: '+1 this week'
    },
    {
      icon: FolderKanban,
      label: 'Total Projects',
      value: stats.totalProjects,
      color: '#10b981',
      bgColor: '#ecfdf5',
      trend: `${stats.activeProjects} active`
    },
    {
      icon: Users,
      label: 'Team Members',
      value: stats.totalConsultants + stats.totalManagers,
      color: '#f59e0b',
      bgColor: '#fffbeb',
      trend: `${stats.totalConsultants} consultants`
    },
    {
      icon: DollarSign,
      label: 'Total Revenue',
      value: `₹${(stats.revenue / 100000).toFixed(1)}L`,
      color: '#06b6d4',
      bgColor: '#ecfeff',
      trend: `₹${(stats.revenueThisMonth / 100000).toFixed(1)}L this month`
    },
    {
      icon: CheckCircle,
      label: 'Completion Rate',
      value: '87%',
      color: '#22c55e',
      bgColor: '#f0fdf4',
      trend: '+5% from last month'
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening with your projects.</p>
        </div>
        <button className="btn-primary">
          <TrendingUp size={18} />
          Generate Report
        </button>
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

      <div className="dashboard-grid">
        {/* Recent Projects */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Projects</h3>
            <button className="btn-text">View All</button>
          </div>
          <div className="projects-list">
            {projects.slice(0, 4).map(project => (
              <div key={project.id} className="project-item">
                <div className="project-info">
                  <h4>{project.name}</h4>
                  <p className="project-meta">
                    {project.companyName} • {project.assignmentName}
                  </p>
                </div>
                <div className="project-progress">
                  <div className="progress-info">
                    <span className="progress-percent">{project.progress}%</span>
                    <span className={`status-badge ${project.status}`}>
                      {project.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="progress-bar">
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
            {activityLog.map(activity => (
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
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <button className="action-card">
            <Building2 size={24} />
            <span>Add New Company</span>
          </button>
          <button className="action-card">
            <Briefcase size={24} />
            <span>Create Assignment</span>
          </button>
          <button className="action-card">
            <FolderKanban size={24} />
            <span>New Project</span>
          </button>
          <button className="action-card">
            <Users size={24} />
            <span>Add User</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;