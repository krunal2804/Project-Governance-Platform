import React, { useState } from 'react';
import {
  Users as UsersIcon,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  X,
  User,
  Mail,
  Phone,
  Shield,
  Briefcase,
  Building2,
  ChevronDown,
  Check
} from 'lucide-react';

import { users as initialUsers, companies, assignments } from '../../data/dummyData';
// eslint-disable-next-line
import './Users.css';

const ROLES = [
  { value: 'system_owner', label: 'System Owner', color: '#7c3aed', bg: '#f5f3ff' },
  { value: 'manager',      label: 'Manager',      color: '#0369a1', bg: '#e0f2fe' },
  { value: 'consultant',   label: 'Consultant',   color: '#0891b2', bg: '#ecfeff' },
  { value: 'client',       label: 'Client',       color: '#059669', bg: '#ecfdf5' },
];

const getRoleInfo = (role) =>
  ROLES.find(r => r.value === role) || { label: role, color: '#6b7280', bg: '#f3f4f6' };

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  role: 'consultant',
  password: '',
  companyId: '',
  specialization: '',
  experience: '',
};

const Users = () => {
  const [users, setUsers]           = useState(initialUsers);
  const [search, setSearch]         = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showModal, setShowModal]   = useState(false);
  const [modalMode, setModalMode]   = useState('add'); // 'add' | 'edit' | 'view'
  const [selected, setSelected]     = useState(null);
  const [form, setForm]             = useState(emptyForm);
  const [showPass, setShowPass]     = useState(false);

  /* ── derived data ── */
  const stats = {
    total:       users.length,
    systemOwner: users.filter(u => u.role === 'system_owner').length,
    managers:    users.filter(u => u.role === 'manager').length,
    consultants: users.filter(u => u.role === 'consultant').length,
    clients:     users.filter(u => u.role === 'client').length,
  };

  const filtered = users.filter(u => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  /* ── helpers ── */
  const openAdd = () => {
    setForm(emptyForm);
    setModalMode('add');
    setShowModal(true);
  };

  const openEdit = (e, user) => {
    e.stopPropagation();
    setSelected(user);
    setForm({
      name:           user.name,
      email:          user.email,
      phone:          user.phone || '',
      role:           user.role,
      password:       user.password || '',
      companyId:      user.companyId || '',
      specialization: user.specialization || '',
      experience:     user.experience || '',
    });
    setModalMode('edit');
    setShowModal(true);
  };

  const openView = (user) => {
    setSelected(user);
    setModalMode('view');
    setShowModal(true);
  };

  const handleDelete = (e, userId) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const company = companies.find(c => c.id === parseInt(form.companyId));

    if (modalMode === 'add') {
      const newUser = {
        id:             users.length + 1,
        ...form,
        companyId:      form.companyId ? parseInt(form.companyId) : undefined,
        companyName:    company?.name || '',
      };
      setUsers([...users, newUser]);
    } else {
      setUsers(users.map(u =>
        u.id === selected.id
          ? { ...u, ...form, companyId: form.companyId ? parseInt(form.companyId) : undefined, companyName: company?.name || u.companyName }
          : u
      ));
    }
    setShowModal(false);
  };

  /* assignments for a user */
  const getUserAssignments = (user) => {
    if (user.role === 'client') {
      return assignments.filter(a => a.companyId === user.companyId);
    }
    return assignments.filter(a =>
      a.teamConsultants?.includes(user.id) || a.principalConsultantId === user.id
    );
  };

  return (
    <div className="users-page">
      {/* ── Header ── */}
      <div className="users-page-header">
        <div>
          <h1><UsersIcon size={30} /> Users Management</h1>
          <p>Manage all platform users and their roles</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>
          <Plus size={18} /> Add New User
        </button>
      </div>

      {/* ── Stats ── */}
      <div className="users-stats-row">
        {[
          { label: 'Total Users',    value: stats.total,       color: '#3b82f6', bg: '#eff6ff' },
          { label: 'System Owners',  value: stats.systemOwner, color: '#7c3aed', bg: '#f5f3ff' },
          { label: 'Managers',       value: stats.managers,    color: '#0369a1', bg: '#e0f2fe' },
          { label: 'Consultants',    value: stats.consultants, color: '#0891b2', bg: '#ecfeff' },
          { label: 'Clients',        value: stats.clients,     color: '#059669', bg: '#ecfdf5' },
        ].map((s, i) => (
          <div key={i} className="users-stat-card" style={{ borderTop: `3px solid ${s.color}` }}>
            <div className="users-stat-icon" style={{ background: s.bg, color: s.color }}>
              <User size={20} />
            </div>
            <div>
              <h3 style={{ color: s.color }}>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Filters ── */}
      <div className="users-filters">
        <div className="users-search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="role-filter-pills">
          {['all', ...ROLES.map(r => r.value)].map(r => (
            <button
              key={r}
              className={`role-pill ${roleFilter === r ? 'active' : ''}`}
              onClick={() => setRoleFilter(r)}
              style={roleFilter === r && r !== 'all'
                ? { background: getRoleInfo(r).color, color: '#fff', borderColor: getRoleInfo(r).color }
                : {}
              }
            >
              {r === 'all' ? 'All' : getRoleInfo(r).label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Table ── */}
      <div className="users-table-wrap">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Contact</th>
              <th>Company / Info</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => {
              const roleInfo = getRoleInfo(user.role);
              return (
                <tr key={user.id} onClick={() => openView(user)} className="user-row">
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar" style={{ background: roleInfo.bg, color: roleInfo.color }}>
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <strong>{user.name}</strong>
                        <span className="user-email">{user.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="role-badge" style={{ background: roleInfo.bg, color: roleInfo.color }}>
                      {roleInfo.label}
                    </span>
                  </td>
                  <td>
                    <div className="contact-cell">
                      <span><Phone size={13} /> {user.phone || '—'}</span>
                    </div>
                  </td>
                  <td>
                    <div className="info-cell">
                      {user.role === 'client' && (
                        <span><Building2 size={13} /> {user.company || user.companyName || '—'}</span>
                      )}
                      {(user.role === 'consultant' || user.role === 'manager') && (
                        <span><Briefcase size={13} /> {user.specialization || user.role}</span>
                      )}
                      {user.role === 'system_owner' && (
                        <span><Shield size={13} /> Full Access</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="action-btns" onClick={e => e.stopPropagation()}>
                      <button className="act-btn view"   onClick={() => openView(user)}   title="View"><Eye   size={15} /></button>
                      <button className="act-btn edit"   onClick={e => openEdit(e, user)} title="Edit"><Edit2 size={15} /></button>
                      <button className="act-btn delete" onClick={e => handleDelete(e, user.id)} title="Delete"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="users-empty">
            <UsersIcon size={48} />
            <h3>No users found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        )}
      </div>

      {/* ── Modal ── */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>

            {/* Modal Header */}
            <div className="modal-hdr">
              <h2>
                {modalMode === 'add'  && 'Add New User'}
                {modalMode === 'edit' && 'Edit User'}
                {modalMode === 'view' && selected?.name}
              </h2>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={22} /></button>
            </div>

            {/* ── VIEW MODE ── */}
            {modalMode === 'view' && selected && (() => {
              const roleInfo = getRoleInfo(selected.role);
              const userAssignments = getUserAssignments(selected);
              return (
                <div className="view-body">
                  {/* Avatar + name */}
                  <div className="view-hero">
                    <div className="view-avatar" style={{ background: roleInfo.bg, color: roleInfo.color }}>
                      {selected.name.charAt(0)}
                    </div>
                    <div>
                      <h3>{selected.name}</h3>
                      <span className="role-badge" style={{ background: roleInfo.bg, color: roleInfo.color }}>
                        {roleInfo.label}
                      </span>
                    </div>
                  </div>

                  <div className="view-divider" />

                  {/* Info grid */}
                  <div className="view-grid">
                    <div className="view-item">
                      <Mail size={16} />
                      <div><label>Email</label><p>{selected.email}</p></div>
                    </div>
                    <div className="view-item">
                      <Phone size={16} />
                      <div><label>Phone</label><p>{selected.phone || '—'}</p></div>
                    </div>
                    {selected.specialization && (
                      <div className="view-item">
                        <Briefcase size={16} />
                        <div><label>Specialization</label><p>{selected.specialization}</p></div>
                      </div>
                    )}
                    {selected.experience && (
                      <div className="view-item">
                        <Shield size={16} />
                        <div><label>Experience</label><p>{selected.experience}</p></div>
                      </div>
                    )}
                    {(selected.company || selected.companyName) && (
                      <div className="view-item">
                        <Building2 size={16} />
                        <div><label>Company</label><p>{selected.company || selected.companyName}</p></div>
                      </div>
                    )}
                  </div>

                  {/* Assignments */}
                  {userAssignments.length > 0 && (
                    <>
                      <div className="view-divider" />
                      <div className="view-section">
                        <h4><Briefcase size={16} /> Assignments ({userAssignments.length})</h4>
                        <div className="view-assignment-list">
                          {userAssignments.map(a => (
                            <div key={a.id} className="view-assignment-item">
                              <div className="va-left">
                                <strong>{a.name}</strong>
                                <span>{a.companyName}</span>
                              </div>
                              <span className={`status-dot ${a.status}`}>
                                {a.status.replace('_', ' ')}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })()}

            {/* ── ADD / EDIT FORM ── */}
            {(modalMode === 'add' || modalMode === 'edit') && (
              <form className="user-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Enter full name" />
                  </div>
                  <div className="form-group">
                    <label>Role *</label>
                    <select name="role" value={form.role} onChange={handleChange} required>
                      {ROLES.map(r => (
                        <option key={r.value} value={r.value}>{r.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="user@email.com" />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group pass-group">
                    <label>{modalMode === 'add' ? 'Password *' : 'New Password'}</label>
                    <div className="pass-wrap">
                      <input
                        name="password"
                        type={showPass ? 'text' : 'password'}
                        value={form.password}
                        onChange={handleChange}
                        required={modalMode === 'add'}
                        placeholder="Enter password"
                      />
                      <button type="button" className="pass-toggle" onClick={() => setShowPass(p => !p)}>
                        {showPass ? 'Hide' : 'Show'}
                      </button>
                    </div>
                  </div>

                  {/* Company — only for clients */}
                  {form.role === 'client' && (
                    <div className="form-group">
                      <label>Company</label>
                      <select name="companyId" value={form.companyId} onChange={handleChange}>
                        <option value="">Select Company</option>
                        {companies.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Specialization — consultants & managers */}
                  {(form.role === 'consultant' || form.role === 'manager') && (
                    <div className="form-group">
                      <label>Specialization</label>
                      <input name="specialization" value={form.specialization} onChange={handleChange} placeholder="e.g. Senior Consultant" />
                    </div>
                  )}
                </div>

                {(form.role === 'consultant' || form.role === 'manager') && (
                  <div className="form-group">
                    <label>Experience</label>
                    <input name="experience" value={form.experience} onChange={handleChange} placeholder="e.g. 5 years" />
                  </div>
                )}

                <div className="form-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">
                    <Check size={16} />
                    {modalMode === 'add' ? 'Create User' : 'Save Changes'}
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

export default Users;