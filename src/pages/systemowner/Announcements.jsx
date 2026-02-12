import React, { useState } from 'react';
import {
  Bell,
  Plus,
  Search,
  Trash2,
  Eye,
  X,
  Send,
  User,
  Users,
  AlertCircle,
  Info,
  CheckCircle,
  Calendar,
  ChevronDown,
  Filter
} from 'lucide-react';
import { announcements as initialAnnouncements, users } from '../../data/dummyData';
import './Announcements.css';

const PRIORITIES = [
  { value: 'high',   label: 'High',   color: '#ef4444', bg: '#fee2e2', icon: AlertCircle },
  { value: 'medium', label: 'Medium', color: '#f59e0b', bg: '#fef3c7', icon: Info        },
  { value: 'low',    label: 'Low',    color: '#3b82f6', bg: '#eff6ff', icon: CheckCircle },
];

const getPriority = (val) =>
  PRIORITIES.find(p => p.value === val) || PRIORITIES[1];

const RECIPIENTS = [
  { value: 'all',        label: 'Everyone'    },
  { value: 'consultant', label: 'All Consultants' },
  { value: 'manager',    label: 'All Managers'    },
  { value: 'client',     label: 'All Clients'     },
  { value: 'custom',     label: 'Select Users…'   },
];

const emptyForm = {
  title:        '',
  message:      '',
  priority:     'medium',
  recipientType: 'all',
  customTo:     [],
};

const Announcements = ({ currentUser }) => {
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [search,        setSearch]        = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [showModal,     setShowModal]     = useState(false);
  const [modalMode,     setModalMode]     = useState('compose'); // 'compose' | 'view'
  const [selected,      setSelected]      = useState(null);
  const [form,          setForm]          = useState(emptyForm);
  const [showUserDrop,  setShowUserDrop]  = useState(false);
  const [userSearch,    setUserSearch]    = useState('');

  const consultants = users.filter(u => u.role === 'consultant');
  const managers    = users.filter(u => u.role === 'manager');
  const clients     = users.filter(u => u.role === 'client');

  /* ── Stats ── */
  const stats = {
    total:  announcements.length,
    high:   announcements.filter(a => a.priority === 'high').length,
    medium: announcements.filter(a => a.priority === 'medium').length,
    low:    announcements.filter(a => a.priority === 'low').length,
    unread: announcements.filter(a => !a.read).length,
  };

  /* ── Filtered list ── */
  const filtered = announcements.filter(a => {
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.message.toLowerCase().includes(search.toLowerCase());
    const matchPriority = filterPriority === 'all' || a.priority === filterPriority;
    return matchSearch && matchPriority;
  });

  /* ── Handlers ── */
  const openCompose = () => {
    setForm(emptyForm);
    setModalMode('compose');
    setShowModal(true);
  };

  const openView = (a) => {
    // mark as read
    setAnnouncements(prev =>
      prev.map(ann => ann.id === a.id ? { ...ann, read: true } : ann)
    );
    setSelected(a);
    setModalMode('view');
    setShowModal(true);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Delete this announcement?')) {
      setAnnouncements(announcements.filter(a => a.id !== id));
    }
  };

  const handleFormChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleCustomUser = (userId) => {
    setForm(prev => ({
      ...prev,
      customTo: prev.customTo.includes(userId)
        ? prev.customTo.filter(id => id !== userId)
        : [...prev.customTo, userId],
    }));
  };

  /* build recipients list based on type */
  const buildRecipients = () => {
    switch (form.recipientType) {
      case 'all':        return users.map(u => u.id);
      case 'consultant': return consultants.map(u => u.id);
      case 'manager':    return managers.map(u => u.id);
      case 'client':     return clients.map(u => u.id);
      case 'custom':     return form.customTo;
      default:           return [];
    }
  };

  const getRecipientNames = (toIds) => {
    return toIds
      .map(id => users.find(u => u.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const toIds = buildRecipients();
    const newAnn = {
      id:      announcements.length + 1,
      title:   form.title,
      message: form.message,
      priority: form.priority,
      from:    currentUser?.name || 'System',
      fromId:  currentUser?.id   || 1,
      to:      toIds,
      toNames: getRecipientNames(toIds),
      date:    new Date().toISOString().split('T')[0],
      read:    false,
    };
    setAnnouncements([newAnn, ...announcements]);
    setShowModal(false);
  };

  /* users available for custom picker */
  const pickableUsers = users.filter(u =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) &&
    u.role !== 'system_owner'
  );

  return (
    <div className="ann-page">

      {/* ── Header ── */}
      <div className="ann-header">
        <div>
          <h1><Bell size={30} /> Announcements</h1>
          <p>Send and manage announcements to your team</p>
        </div>
        <button className="btn-primary" onClick={openCompose}>
          <Plus size={18} /> New Announcement
        </button>
      </div>

      {/* ── Stats ── */}
      <div className="ann-stats">
        <div className="ann-stat-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="ann-stat-icon" style={{ background: '#eff6ff', color: '#3b82f6' }}>
            <Bell size={20} />
          </div>
          <div>
            <h3>{stats.total}</h3>
            <p>Total</p>
          </div>
        </div>
        <div className="ann-stat-card" style={{ borderLeft: '4px solid #ef4444' }}>
          <div className="ann-stat-icon" style={{ background: '#fee2e2', color: '#ef4444' }}>
            <AlertCircle size={20} />
          </div>
          <div>
            <h3>{stats.high}</h3>
            <p>High Priority</p>
          </div>
        </div>
        <div className="ann-stat-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="ann-stat-icon" style={{ background: '#fef3c7', color: '#f59e0b' }}>
            <Info size={20} />
          </div>
          <div>
            <h3>{stats.medium}</h3>
            <p>Medium Priority</p>
          </div>
        </div>
        <div className="ann-stat-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="ann-stat-icon" style={{ background: '#eff6ff', color: '#3b82f6' }}>
            <CheckCircle size={20} />
          </div>
          <div>
            <h3>{stats.low}</h3>
            <p>Low Priority</p>
          </div>
        </div>
        <div className="ann-stat-card" style={{ borderLeft: '4px solid #8b5cf6' }}>
          <div className="ann-stat-icon" style={{ background: '#f5f3ff', color: '#7c3aed' }}>
            <Bell size={20} />
          </div>
          <div>
            <h3>{stats.unread}</h3>
            <p>Unread</p>
          </div>
        </div>
      </div>

      {/* ── Filters ── */}
      <div className="ann-filters">
        <div className="ann-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search announcements…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="priority-pills">
          <Filter size={16} />
          {['all', 'high', 'medium', 'low'].map(p => {
            const info = p === 'all' ? null : getPriority(p);
            return (
              <button
                key={p}
                className={`priority-pill ${filterPriority === p ? 'active' : ''}`}
                onClick={() => setFilterPriority(p)}
                style={filterPriority === p && p !== 'all'
                  ? { background: info.color, color: '#fff', borderColor: info.color }
                  : {}
                }
              >
                {p === 'all' ? 'All' : info.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Announcements List ── */}
      <div className="ann-list">
        {filtered.map(ann => {
          const pInfo = getPriority(ann.priority);
          const PIcon = pInfo.icon;
          return (
            <div
              key={ann.id}
              className={`ann-card ${!ann.read ? 'unread' : ''}`}
              onClick={() => openView(ann)}
            >
              {/* Priority stripe */}
              <div className="ann-stripe" style={{ background: pInfo.color }} />

              <div className="ann-card-body">
                {/* Top row */}
                <div className="ann-card-top">
                  <div className="ann-priority-icon" style={{ background: pInfo.bg, color: pInfo.color }}>
                    <PIcon size={18} />
                  </div>

                  <div className="ann-card-content">
                    <div className="ann-card-title-row">
                      <h3>{ann.title}</h3>
                      {!ann.read && <span className="unread-dot" />}
                    </div>
                    <p className="ann-card-message">{ann.message}</p>
                  </div>
                </div>

                {/* Bottom meta */}
                <div className="ann-card-meta">
                  <div className="ann-meta-left">
                    <span className="ann-from">
                      <User size={13} /> {ann.from}
                    </span>
                    <span className="ann-date">
                      <Calendar size={13} /> {ann.date}
                    </span>
                    <span className="ann-recipients">
                      <Users size={13} /> {ann.to?.length || 0} recipients
                    </span>
                  </div>

                  <div className="ann-card-actions" onClick={e => e.stopPropagation()}>
                    <span
                      className="priority-badge"
                      style={{ background: pInfo.bg, color: pInfo.color }}
                    >
                      {pInfo.label}
                    </span>
                    <button
                      className="act-btn delete"
                      onClick={e => handleDelete(e, ann.id)}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="ann-empty">
            <Bell size={52} />
            <h3>No announcements found</h3>
            <p>Try adjusting your search or compose a new one</p>
          </div>
        )}
      </div>

      {/* ══════════════════ MODAL ══════════════════ */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box ann-modal" onClick={e => e.stopPropagation()}>

            {/* Header */}
            <div className="modal-hdr">
              <h2>
                {modalMode === 'compose' ? (
                  <><Send size={20} /> New Announcement</>
                ) : (
                  <><Bell size={20} /> {selected?.title}</>
                )}
              </h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <X size={22} />
              </button>
            </div>

            {/* ── VIEW MODE ── */}
            {modalMode === 'view' && selected && (() => {
              const pInfo = getPriority(selected.priority);
              const PIcon = pInfo.icon;
              return (
                <div className="ann-view-body">
                  {/* Priority banner */}
                  <div className="ann-view-banner" style={{ background: pInfo.bg, color: pInfo.color }}>
                    <PIcon size={20} />
                    <span>{pInfo.label} Priority</span>
                  </div>

                  <div className="ann-view-message">
                    <p>{selected.message}</p>
                  </div>

                  <div className="ann-view-divider" />

                  <div className="ann-view-meta">
                    <div className="ann-view-meta-item">
                      <User size={16} />
                      <div>
                        <label>Sent By</label>
                        <p>{selected.from}</p>
                      </div>
                    </div>
                    <div className="ann-view-meta-item">
                      <Calendar size={16} />
                      <div>
                        <label>Date</label>
                        <p>{selected.date}</p>
                      </div>
                    </div>
                    <div className="ann-view-meta-item full-width">
                      <Users size={16} />
                      <div>
                        <label>Recipients ({selected.to?.length || 0})</label>
                        <p>{getRecipientNames(selected.to || []) || '—'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* ── COMPOSE MODE ── */}
            {modalMode === 'compose' && (
              <form className="ann-form" onSubmit={handleSubmit}>

                {/* Title */}
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleFormChange}
                    required
                    placeholder="Announcement title…"
                  />
                </div>

                {/* Message */}
                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleFormChange}
                    required
                    rows={5}
                    placeholder="Write your announcement here…"
                  />
                </div>

                <div className="form-row-2">
                  {/* Priority */}
                  <div className="form-group">
                    <label>Priority</label>
                    <div className="priority-selector">
                      {PRIORITIES.map(p => (
                        <button
                          key={p.value}
                          type="button"
                          className={`priority-opt ${form.priority === p.value ? 'selected' : ''}`}
                          style={form.priority === p.value
                            ? { background: p.color, color: '#fff', borderColor: p.color }
                            : { borderColor: p.color, color: p.color }
                          }
                          onClick={() => setForm(prev => ({ ...prev, priority: p.value }))}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Send To */}
                  <div className="form-group">
                    <label>Send To</label>
                    <select name="recipientType" value={form.recipientType} onChange={handleFormChange}>
                      {RECIPIENTS.map(r => (
                        <option key={r.value} value={r.value}>{r.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Custom user picker */}
                {form.recipientType === 'custom' && (
                  <div className="form-group">
                    <label>Select Users ({form.customTo.length} selected)</label>
                    <div className="custom-user-picker">
                      <div className="cup-search">
                        <Search size={15} />
                        <input
                          type="text"
                          placeholder="Search users…"
                          value={userSearch}
                          onChange={e => setUserSearch(e.target.value)}
                        />
                      </div>
                      <div className="cup-list">
                        {pickableUsers.map(u => (
                          <div
                            key={u.id}
                            className={`cup-item ${form.customTo.includes(u.id) ? 'selected' : ''}`}
                            onClick={() => toggleCustomUser(u.id)}
                          >
                            <div className="cup-avatar">
                              {u.name.charAt(0)}
                            </div>
                            <div className="cup-info">
                              <strong>{u.name}</strong>
                              <span>{u.role}</span>
                            </div>
                            {form.customTo.includes(u.id) && (
                              <CheckCircle size={16} className="cup-check" />
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Selected chips */}
                      {form.customTo.length > 0 && (
                        <div className="cup-selected-chips">
                          {form.customTo.map(id => {
                            const u = users.find(usr => usr.id === id);
                            return (
                              <div key={id} className="cup-chip">
                                <span>{u?.name}</span>
                                <button type="button" onClick={() => toggleCustomUser(id)}>
                                  <X size={12} />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Recipient count preview */}
                <div className="recipient-preview">
                  <Users size={15} />
                  <span>
                    This will be sent to{' '}
                    <strong>{buildRecipients().length} user{buildRecipients().length !== 1 ? 's' : ''}</strong>
                  </span>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    <Send size={16} />
                    Send Announcement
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

export default Announcements;