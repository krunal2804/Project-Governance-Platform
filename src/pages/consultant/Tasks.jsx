import React, { useState } from 'react';
import {
  CheckSquare,
  Search,
  Lock,
  CheckCircle,
  Clock,
  SkipForward,
  AlertCircle,
  X,
  ChevronDown,
  ChevronUp,
  Filter,
  TrendingUp,
  Layers,
  Flag,
  MessageSquare,
  Calendar,
  Building2
} from 'lucide-react';
import { projects, assignments } from '../../data/dummyData';
import './Tasks.css';

/* ── Per-project task data ── */
const ALL_PROJECT_TASKS = {
  1: [
    { id: 1,  title: 'Initial site assessment',       completed: true,  skipped: false, locked: false, current: false },
    { id: 2,  title: 'Stakeholder interviews',         completed: true,  skipped: false, locked: false, current: false },
    { id: 3,  title: 'Data collection phase 1',        completed: true,  skipped: false, locked: false, current: false },
    { id: 4,  title: 'Process mapping',                completed: true,  skipped: false, locked: false, current: false },
    { id: 5,  title: 'Gap analysis',                   completed: true,  skipped: false, locked: false, current: false },
    { id: 6,  title: 'Inventory audit',                completed: true,  skipped: false, locked: false, current: false },
    { id: 7,  title: 'System requirements',            completed: true,  skipped: false, locked: false, current: false },
    { id: 8,  title: 'Vendor evaluation',              completed: false, skipped: false, locked: false, current: true,  skipReason: '' },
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
    { id: 3, title: 'Interview process owners',        completed: true,  skipped: true,  locked: false, current: false, skipReason: 'Process owner unavailable, deferred to next phase' },
    { id: 4, title: 'Create process maps',             completed: true,  skipped: false, locked: false, current: false },
    { id: 5, title: 'Review & validate',               completed: true,  skipped: false, locked: false, current: false },
    { id: 6, title: 'Gap identification',              completed: false, skipped: false, locked: false, current: true  },
    { id: 7, title: 'Recommendations report',          completed: false, skipped: false, locked: true,  current: false },
    { id: 8, title: 'Stakeholder sign-off',            completed: false, skipped: false, locked: true,  current: false },
  ],
};

/* consultant's project IDs (projects where consultantId === 3 — "Amit Patel") */
const CONSULTANT_PROJECT_IDS = [1, 2, 3, 4];

const getTaskStats = (taskList) => {
  const total     = taskList.length;
  const completed = taskList.filter(t => t.completed && !t.skipped).length;
  const skipped   = taskList.filter(t => t.skipped).length;
  const remaining = taskList.filter(t => !t.completed && !t.skipped && !t.locked).length + taskList.filter(t => t.locked).length;
  const pct       = total > 0 ? Math.round(((completed + skipped) / total) * 100) : 0;
  return { total, completed, skipped, remaining, pct };
};

const Tasks = () => {
  const [taskData, setTaskData]       = useState(ALL_PROJECT_TASKS);
  const [search,   setSearch]         = useState('');
  const [filter,   setFilter]         = useState('all'); // all | pending | completed
  const [expanded, setExpanded]       = useState(1);    // which project accordion is open
  const [skipModal, setSkipModal]     = useState(null); // { projectId, taskId }
  const [skipReason, setSkipReason]   = useState('');

  /* get my projects */
  const myProjects = projects.filter(p => CONSULTANT_PROJECT_IDS.includes(p.id));

  /* overall stats across all my projects */
  const allTasks   = Object.values(taskData).flat();
  const overallStats = getTaskStats(allTasks);

  /* complete a task */
  const completeTask = (projectId, taskId) => {
    setTaskData(prev => {
      const list = prev[projectId] ? [...prev[projectId]] : [];
      const idx  = list.findIndex(t => t.id === taskId);
      if (idx === -1) return prev;
      list[idx] = { ...list[idx], completed: true, current: false };
      // unlock next
      const nextIdx = list.findIndex((t, i) => i > idx && t.locked);
      if (nextIdx !== -1) {
        list[nextIdx] = { ...list[nextIdx], locked: false, current: true };
      }
      return { ...prev, [projectId]: list };
    });
  };

  /* open skip modal */
  const openSkip = (projectId, taskId) => {
    setSkipReason('');
    setSkipModal({ projectId, taskId });
  };

  /* confirm skip */
  const confirmSkip = () => {
    if (!skipModal) return;
    const { projectId, taskId } = skipModal;
    setTaskData(prev => {
      const list = prev[projectId] ? [...prev[projectId]] : [];
      const idx  = list.findIndex(t => t.id === taskId);
      if (idx === -1) return prev;
      list[idx] = { ...list[idx], completed: true, skipped: true, current: false, skipReason };
      const nextIdx = list.findIndex((t, i) => i > idx && t.locked);
      if (nextIdx !== -1) {
        list[nextIdx] = { ...list[nextIdx], locked: false, current: true };
      }
      return { ...prev, [projectId]: list };
    });
    setSkipModal(null);
  };

  const formatDate = (d) => {
    if (!d) return '—';
    const [y, m, day] = d.split('-');
    return `${day}-${m}-${y}`;
  };

  const getProgressColor = (pct) => {
    if (pct >= 75) return '#10b981';
    if (pct >= 40) return '#3b82f6';
    return '#f59e0b';
  };

  /* filter tasks for display */
  const getFilteredTasks = (projectId) => {
    const list = taskData[projectId] || [];
    if (filter === 'pending')   return list.filter(t => !t.completed);
    if (filter === 'completed') return list.filter(t => t.completed);
    return list;
  };

  return (
    <div className="tasks-page">

      {/* ── Header ── */}
      <div className="tasks-header">
        <div>
          <h1><CheckSquare size={28} /> My Tasks</h1>
          <p>Track and complete your assigned action plan tasks</p>
        </div>
      </div>

      {/* ── Overall Stats ── */}
      <div className="tasks-stats">
        {[
          { label: 'Total Tasks',    value: overallStats.total,     color: '#3b82f6', bg: '#eff6ff',  icon: Layers       },
          { label: 'Completed',      value: overallStats.completed,  color: '#10b981', bg: '#ecfdf5',  icon: CheckCircle  },
          { label: 'Skipped',        value: overallStats.skipped,    color: '#f59e0b', bg: '#fef3c7',  icon: SkipForward  },
          { label: 'Remaining',      value: overallStats.remaining,  color: '#ef4444', bg: '#fee2e2',  icon: Clock        },
          { label: 'Overall Progress',value: `${overallStats.pct}%`, color: '#8b5cf6', bg: '#f5f3ff',  icon: TrendingUp   },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="tasks-stat-card" style={{ borderTop: `3px solid ${s.color}` }}>
              <div className="tasks-stat-icon" style={{ background: s.bg, color: s.color }}>
                <Icon size={19} />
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
      <div className="tasks-filters">
        <div className="tasks-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search projects…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="task-filter-pills">
          <Filter size={15} />
          {[
            { value: 'all',       label: 'All Tasks'  },
            { value: 'pending',   label: 'Pending'    },
            { value: 'completed', label: 'Completed'  },
          ].map(f => (
            <button
              key={f.value}
              className={`task-pill ${filter === f.value ? 'active' : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Project Accordions ── */}
      <div className="tasks-accordion-list">
        {myProjects
          .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
          .map(project => {
            const taskList   = getFilteredTasks(project.id);
            const stats      = getTaskStats(taskData[project.id] || []);
            const isOpen     = expanded === project.id;
            const progColor  = getProgressColor(stats.pct);
            const assignment = assignments.find(a => a.id === project.assignmentId);
            const currentTask = (taskData[project.id] || []).find(t => t.current);

          return (
            <div key={project.id} className={`project-accordion ${isOpen ? 'open' : ''}`}>

              {/* Accordion Header */}
              <div
                className="accordion-header"
                onClick={() => setExpanded(isOpen ? null : project.id)}
              >
                <div className="accordion-left">
                  <div className="accordion-progress-ring">
                    <svg width="44" height="44" viewBox="0 0 44 44">
                      <circle cx="22" cy="22" r="18" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                      <circle
                        cx="22" cy="22" r="18"
                        fill="none"
                        stroke={progColor}
                        strokeWidth="4"
                        strokeDasharray={`${2 * Math.PI * 18}`}
                        strokeDashoffset={`${2 * Math.PI * 18 * (1 - stats.pct / 100)}`}
                        strokeLinecap="round"
                        transform="rotate(-90 22 22)"
                        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                      />
                      <text x="22" y="27" textAnchor="middle" fontSize="10" fontWeight="700" fill={progColor}>
                        {stats.pct}%
                      </text>
                    </svg>
                  </div>
                  <div className="accordion-info">
                    <h3>{project.name}</h3>
                    <div className="accordion-meta">
                      <span><Building2 size={12} /> {project.companyName}</span>
                      <span><Calendar size={12} /> {formatDate(project.startDate)} – {formatDate(project.endDate)}</span>
                    </div>
                    {currentTask && (
                      <div className="accordion-current-task">
                        <Clock size={12} />
                        <span>Current: <strong>{currentTask.title}</strong></span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="accordion-right">
                  <div className="accordion-task-counts">
                    <span className="tc done">{stats.completed} done</span>
                    <span className="tc left">{stats.remaining} left</span>
                  </div>
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>

              {/* Accordion Body */}
              {isOpen && (
                <div className="accordion-body">
                  {taskList.length === 0 ? (
                    <div className="tasks-empty-inner">
                      <CheckCircle size={32} />
                      <p>No tasks in this view</p>
                    </div>
                  ) : (
                    <div className="task-items-list">
                      {taskList.map((task, idx) => (
                        <div
                          key={task.id}
                          className={`task-item
                            ${task.completed && !task.skipped ? 'done'    : ''}
                            ${task.skipped                   ? 'skipped'  : ''}
                            ${task.current                   ? 'current'  : ''}
                            ${task.locked                    ? 'locked'   : ''}
                          `}
                        >
                          <div className="task-item-left">
                            {/* Status icon */}
                            <div className="task-status-icon">
                              {task.locked      && <Lock        size={15} />}
                              {task.skipped     && <SkipForward size={15} />}
                              {task.completed && !task.skipped && <CheckCircle size={15} />}
                              {task.current     && <Flag        size={15} />}
                            </div>

                            <span className="task-seq">{task.id}.</span>
                            <div className="task-text">
                              <span className="task-title">{task.title}</span>
                              {task.skipped && task.skipReason && (
                                <span className="task-skip-reason">
                                  <MessageSquare size={11} /> {task.skipReason}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="task-item-right">
                            {/* Badge */}
                            {task.completed && !task.skipped && (
                              <span className="task-badge done">Done</span>
                            )}
                            {task.skipped && (
                              <span className="task-badge skipped">Skipped</span>
                            )}
                            {task.current && (
                              <span className="task-badge current">Current</span>
                            )}
                            {task.locked && (
                              <span className="task-badge locked">Locked</span>
                            )}

                            {/* Action buttons — only for current task */}
                            {task.current && (
                              <div className="task-actions">
                                <button
                                  className="task-complete-btn"
                                  onClick={() => completeTask(project.id, task.id)}
                                >
                                  <CheckCircle size={14} /> Complete
                                </button>
                                <button
                                  className="task-skip-btn"
                                  onClick={() => openSkip(project.id, task.id)}
                                >
                                  <SkipForward size={14} /> Skip
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ══════════ SKIP REASON MODAL ══════════ */}
      {skipModal && (
        <div className="modal-overlay" onClick={() => setSkipModal(null)}>
          <div className="modal-box skip-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-hdr">
              <h2><SkipForward size={18} /> Skip Task</h2>
              <button className="modal-close" onClick={() => setSkipModal(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="skip-modal-body">
              <div className="skip-warning">
                <AlertCircle size={18} />
                <p>Please provide a reason for skipping this task. This will be visible to managers and the system owner.</p>
              </div>

              <div className="form-group">
                <label>Reason for skipping *</label>
                <textarea
                  value={skipReason}
                  onChange={e => setSkipReason(e.target.value)}
                  placeholder="Explain why this task is being skipped…"
                  rows={4}
                  autoFocus
                />
              </div>

              <div className="skip-modal-actions">
                <button className="btn-secondary" onClick={() => setSkipModal(null)}>
                  Cancel
                </button>
                <button
                  className="btn-skip-confirm"
                  onClick={confirmSkip}
                  disabled={!skipReason.trim()}
                >
                  <SkipForward size={15} /> Confirm Skip
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;