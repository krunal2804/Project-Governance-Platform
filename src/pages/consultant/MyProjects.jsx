import React, { useState } from 'react';
import {
  FolderKanban,
  Search,
  Building2,
  Calendar,
  Users,
  TrendingUp,
  CheckCircle,
  Clock,
  Lock,
  SkipForward,
  Flag,
  ChevronRight,
  X,
  User,
  Briefcase,
  BarChart2,
  MessageSquare
} from 'lucide-react';
import { projects, assignments } from '../../data/dummyData';
import './MyProjects.css';

/* ── Consultant's task data ── */
const PROJECT_TASKS = {
  1: [
    { id: 1,  title: 'Initial site assessment',       completed: true,  skipped: false, locked: false, current: false },
    { id: 2,  title: 'Stakeholder interviews',         completed: true,  skipped: false, locked: false, current: false },
    { id: 3,  title: 'Data collection phase 1',        completed: true,  skipped: false, locked: false, current: false },
    { id: 4,  title: 'Process mapping',                completed: true,  skipped: false, locked: false, current: false },
    { id: 5,  title: 'Gap analysis',                   completed: true,  skipped: false, locked: false, current: false },
    { id: 6,  title: 'Inventory audit',                completed: true,  skipped: false, locked: false, current: false },
    { id: 7,  title: 'System requirements',            completed: true,  skipped: false, locked: false, current: false },
    { id: 8,  title: 'Vendor evaluation',              completed: false, skipped: false, locked: false, current: true  },
    { id: 9,  title: 'Implementation planning',        completed: false, skipped: false, locked: true,  current: false },
    { id: 10, title: 'Staff training plan',            completed: false, skipped: false, locked: true,  current: false },
    { id: 11, title: 'Pilot testing',                  completed: false, skipped: false, locked: true,  current: false },
    { id: 12, title: 'Review & feedback',              completed: false, skipped: false, locked: true,  current: false },
    { id: 13, title: 'System deployment',              completed: false, skipped: false, locked: true,  current: false },
    { id: 14, title: 'Post-deployment review',         completed: false, skipped: false, locked: true,  current: false },
    { id: 15, title: 'Final documentation',            completed: false, skipped: false, locked: true,  current: false },
  ],
  2: [
    { id: 1, title: 'Define scope of study',           completed: true,  skipped: false, locked: false, current: false },
    { id: 2, title: 'Identify work elements',          completed: true,  skipped: false, locked: false, current: false },
    { id: 3, title: 'Set up timing tools',             completed: true,  skipped: false, locked: false, current: false },
    { id: 4, title: 'Observe and record cycle times',  completed: true,  skipped: false, locked: false, current: false },
    { id: 5, title: 'Analyze time data',               completed: false, skipped: false, locked: false, current: true  },
    { id: 6, title: 'Calculate standard times',        completed: false, skipped: false, locked: true,  current: false },
    { id: 7, title: 'Identify bottlenecks',            completed: false, skipped: false, locked: true,  current: false },
    { id: 8, title: 'Recommend improvements',          completed: false, skipped: false, locked: true,  current: false },
    { id: 9, title: 'Prepare report',                  completed: false, skipped: false, locked: true,  current: false },
    { id: 10,title: 'Present findings',                completed: false, skipped: false, locked: true,  current: false },
  ],
  3: [
    { id: 1, title: 'Process inventory',               completed: true,  skipped: false, locked: false, current: false },
    { id: 2, title: 'Document workflows',              completed: true,  skipped: false, locked: false, current: false },
    { id: 3, title: 'Interview process owners',        completed: true,  skipped: true,  locked: false, current: false, skipReason: 'Process owner was unavailable, deferred to next phase' },
    { id: 4, title: 'Create process maps',             completed: true,  skipped: false, locked: false, current: false },
    { id: 5, title: 'Review & validate',               completed: true,  skipped: false, locked: false, current: false },
    { id: 6, title: 'Gap identification',              completed: false, skipped: false, locked: false, current: true  },
    { id: 7, title: 'Recommendations report',          completed: false, skipped: false, locked: true,  current: false },
    { id: 8, title: 'Stakeholder sign-off',            completed: false, skipped: false, locked: true,  current: false },
  ],
  4: [
    { id: 1, title: 'Budget baseline review',          completed: false, skipped: false, locked: false, current: true  },
    { id: 2, title: 'Cost center identification',      completed: false, skipped: false, locked: true,  current: false },
    { id: 3, title: 'Variance analysis',               completed: false, skipped: false, locked: true,  current: false },
    { id: 4, title: 'Cost reduction targets',          completed: false, skipped: false, locked: true,  current: false },
    { id: 5, title: 'Action plan creation',            completed: false, skipped: false, locked: true,  current: false },
    { id: 6, title: 'Implementation',                  completed: false, skipped: false, locked: true,  current: false },
    { id: 7, title: 'Monitoring & tracking',           completed: false, skipped: false, locked: true,  current: false },
    { id: 8, title: 'Review meeting',                  completed: false, skipped: false, locked: true,  current: false },
  ],
};

const CONSULTANT_PROJECT_IDS = [1, 2, 3, 4];

const getTaskStats = (taskList = []) => {
  const total     = taskList.length;
  const completed = taskList.filter(t => t.completed && !t.skipped).length;
  const skipped   = taskList.filter(t => t.skipped).length;
  const remaining = total - completed - skipped;
  const pct       = total > 0 ? Math.round(((completed + skipped) / total) * 100) : 0;
  return { total, completed, skipped, remaining, pct };
};

const getDaysRemaining = (endDate) => {
  const diff = new Date(endDate) - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

const getUrgency = (days, remaining) => {
  if (days < 0)                              return { color: '#ef4444', bg: '#fee2e2', label: 'Overdue'   };
  if (days <= 7  || (days <= 14 && remaining >= 5)) return { color: '#ef4444', bg: '#fee2e2', label: 'Critical'  };
  if (days <= 21 || remaining >= 5)          return { color: '#f59e0b', bg: '#fef3c7', label: 'Warning'   };
  return                                            { color: '#10b981', bg: '#d1fae5', label: 'On Track'  };
};

const formatDate = (d) => {
  if (!d) return '—';
  const [y, m, day] = d.split('-');
  return `${day}-${m}-${y}`;
};

const MyProjects = () => {
  const [search,      setSearch]      = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal,   setShowModal]   = useState(false);
  const [selected,    setSelected]    = useState(null);

  const myProjects = projects.filter(p => CONSULTANT_PROJECT_IDS.includes(p.id));

  /* Stats */
  const stats = {
    total:      myProjects.length,
    inProgress: myProjects.filter(p => p.status === 'in_progress').length,
    planning:   myProjects.filter(p => p.status === 'planning').length,
    completed:  myProjects.filter(p => p.status === 'completed').length,
  };

  const filtered = myProjects.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.companyName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const getStatusColor = (status) => {
    const m = { planning: '#f59e0b', in_progress: '#3b82f6', completed: '#10b981', on_hold: '#ef4444' };
    return m[status] || '#6b7280';
  };

  const openView = (project) => {
    setSelected(project);
    setShowModal(true);
  };

  return (
    <div className="myprojects-page">

      {/* ── Header ── */}
      <div className="myprojects-header">
        <div>
          <h1><FolderKanban size={28} /> My Projects</h1>
          <p>All projects you are currently assigned to</p>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="myprojects-stats">
        {[
          { label: 'Total',       value: stats.total,      color: '#3b82f6', bg: '#eff6ff',  icon: FolderKanban },
          { label: 'In Progress', value: stats.inProgress, color: '#0891b2', bg: '#ecfeff',  icon: TrendingUp   },
          { label: 'Planning',    value: stats.planning,   color: '#f59e0b', bg: '#fef3c7',  icon: Clock        },
          { label: 'Completed',   value: stats.completed,  color: '#10b981', bg: '#ecfdf5',  icon: CheckCircle  },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="myp-stat-card" style={{ borderLeft: `4px solid ${s.color}` }}>
              <div className="myp-stat-icon" style={{ background: s.bg, color: s.color }}>
                <Icon size={18} />
              </div>
              <div>
                <h3 style={{ color: s.color }}>{s.value}</h3>
                <p>{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Filters ── */}
      <div className="myprojects-filters">
        <div className="myp-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search projects…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="myp-pills">
          {['all', 'in_progress', 'planning', 'completed'].map(s => (
            <button
              key={s}
              className={`myp-pill ${filterStatus === s ? 'active' : ''}`}
              onClick={() => setFilterStatus(s)}
              style={filterStatus === s && s !== 'all'
                ? { background: getStatusColor(s), color: '#fff', borderColor: getStatusColor(s) }
                : {}
              }
            >
              {s === 'all' ? 'All' : s.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* ── Project Cards ── */}
      <div className="myprojects-grid">
        {filtered.map(project => {
          const taskList  = PROJECT_TASKS[project.id] || [];
          const tStats    = getTaskStats(taskList);
          const days      = getDaysRemaining(project.endDate);
          const urgency   = getUrgency(days, tStats.remaining);
          const statusClr = getStatusColor(project.status);
          const currentTask = taskList.find(t => t.current);

          return (
            <div
              key={project.id}
              className="myp-card"
              onClick={() => openView(project)}
            >
              {/* Top stripe */}
              <div className="myp-stripe" style={{ background: statusClr }} />

              <div className="myp-card-inner">
                {/* Header */}
                <div className="myp-card-header">
                  <div className="myp-card-title">
                    <h3>{project.name}</h3>
                    <span className="myp-company">
                      <Building2 size={12} /> {project.companyName}
                    </span>
                  </div>
                  <span
                    className="myp-status-badge"
                    style={{ background: `${statusClr}18`, color: statusClr }}
                  >
                    {project.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Current task hint */}
                {currentTask && (
                  <div className="myp-current-task">
                    <Flag size={13} />
                    <span>Current task: <strong>{currentTask.title}</strong></span>
                    <ChevronRight size={13} />
                  </div>
                )}

                {/* Task progress */}
                <div className="myp-progress-section">
                  <div className="myp-progress-header">
                    <span>{tStats.completed} of {tStats.total} tasks done</span>
                    <span className="myp-pct">{tStats.pct}%</span>
                  </div>
                  <div className="myp-progress-bar">
                    <div
                      className="myp-progress-fill"
                      style={{
                        width: `${tStats.pct}%`,
                        background: `linear-gradient(90deg, ${statusClr}, ${statusClr}bb)`
                      }}
                    >
                      <div className="progress-shine" />
                    </div>
                  </div>
                </div>

                {/* Meta */}
                <div className="myp-meta">
                  <span><Calendar size={13} /> {formatDate(project.startDate)} – {formatDate(project.endDate)}</span>
                  <span><Users size={13} /> {project.consultantNames?.length || 0} consultants</span>
                </div>

                {/* Urgency */}
                <div className="myp-urgency" style={{ background: urgency.bg, color: urgency.color }}>
                  <div className="urgency-dot" style={{ background: urgency.color }} />
                  <span>
                    {days < 0
                      ? `${Math.abs(days)} days overdue`
                      : `${days} days left`
                    } &nbsp;•&nbsp; {tStats.remaining} tasks remaining
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="myp-empty">
          <FolderKanban size={52} />
          <h3>No projects found</h3>
          <p>Try adjusting your search or filter</p>
        </div>
      )}

      {/* ══════════ VIEW MODAL ══════════ */}
      {showModal && selected && (() => {
        const taskList  = PROJECT_TASKS[selected.id] || [];
        const tStats    = getTaskStats(taskList);
        const statusClr = getStatusColor(selected.status);
        const assignment = assignments.find(a => a.id === selected.assignmentId);

        return (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-box myp-modal" onClick={e => e.stopPropagation()}>

              <div className="modal-hdr" style={{ borderBottom: `3px solid ${statusClr}` }}>
                <h2>{selected.name}</h2>
                <button className="modal-close" onClick={() => setShowModal(false)}>
                  <X size={20} />
                </button>
              </div>

              <div className="myp-modal-body">

                {/* Info row */}
                <div className="myp-modal-info">
                  <div className="myp-modal-info-item">
                    <Building2 size={16} />
                    <div>
                      <label>Company & Assignment</label>
                      <p>{selected.companyName} — {selected.assignmentName}</p>
                    </div>
                  </div>
                  <div className="myp-modal-info-item">
                    <Calendar size={16} />
                    <div>
                      <label>Duration</label>
                      <p>{formatDate(selected.startDate)} to {formatDate(selected.endDate)}</p>
                    </div>
                  </div>
                  <div className="myp-modal-info-item">
                    <BarChart2 size={16} />
                    <div>
                      <label>Progress</label>
                      <p>{tStats.completed} / {tStats.total} tasks ({tStats.pct}%)</p>
                    </div>
                  </div>
                  <div className="myp-modal-info-item">
                    <Briefcase size={16} />
                    <div>
                      <label>Status</label>
                      <p style={{ color: statusClr, textTransform: 'capitalize' }}>
                        {selected.status.replace('_', ' ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="modal-divider" />

                {/* Progress bar */}
                <div className="myp-modal-progress">
                  <div className="myp-progress-header">
                    <span>Overall Task Progress</span>
                    <span className="myp-pct">{tStats.pct}%</span>
                  </div>
                  <div className="myp-progress-bar">
                    <div
                      className="myp-progress-fill"
                      style={{ width: `${tStats.pct}%`, background: statusClr }}
                    />
                  </div>
                  <div className="myp-progress-legend">
                    <span className="pl-done"><CheckCircle size={12} /> {tStats.completed} Done</span>
                    <span className="pl-skip"><SkipForward size={12} /> {tStats.skipped} Skipped</span>
                    <span className="pl-left"><Clock size={12} /> {tStats.remaining} Remaining</span>
                  </div>
                </div>

                <div className="modal-divider" />

                {/* Action Plan tasks */}
                <div className="myp-modal-tasks">
                  <h4><Flag size={16} /> Action Plan</h4>
                  <div className="myp-task-list">
                    {taskList.map((task) => (
                      <div
                        key={task.id}
                        className={`myp-task-row
                          ${task.completed && !task.skipped ? 'done'   : ''}
                          ${task.skipped   ? 'skipped' : ''}
                          ${task.current   ? 'current' : ''}
                          ${task.locked    ? 'locked'  : ''}
                        `}
                      >
                        <div className="myp-task-left">
                          <div className="myp-task-icon">
                            {task.locked   && <Lock        size={13} />}
                            {task.skipped  && <SkipForward size={13} />}
                            {task.completed && !task.skipped && <CheckCircle size={13} />}
                            {task.current  && <Flag        size={13} />}
                          </div>
                          <span className="myp-task-num">{task.id}.</span>
                          <div>
                            <span className="myp-task-name">{task.title}</span>
                            {task.skipped && task.skipReason && (
                              <div className="myp-skip-note">
                                <MessageSquare size={11} /> {task.skipReason}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="myp-task-badge-wrap">
                          {task.completed && !task.skipped && <span className="mt-badge done">Done</span>}
                          {task.skipped   && <span className="mt-badge skipped">Skipped</span>}
                          {task.current   && <span className="mt-badge current">Current</span>}
                          {task.locked    && <span className="mt-badge locked">Locked</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="modal-divider" />

                {/* Team */}
                <div className="myp-modal-team">
                  <h4><Users size={16} /> Consulting Team</h4>
                  <div className="myp-team-list">
                    {selected.consultantNames?.map((name, i) => (
                      <div key={i} className="myp-team-item">
                        <div className="myp-team-avatar">{name.charAt(0)}</div>
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default MyProjects;