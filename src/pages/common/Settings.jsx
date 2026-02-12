import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Lock,
  Bell,
  Shield,
  Palette,
  Save,
  Eye,
  EyeOff,
  Check,
  Camera,
  Mail,
  Phone,
  Building2,
  Globe,
  Moon,
  Sun,
  Monitor,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { users } from '../../data/dummyData';
import './Settings.css';

const TABS = [
  { id: 'profile',       label: 'Profile',        icon: User       },
  { id: 'security',      label: 'Security',        icon: Lock       },
  { id: 'notifications', label: 'Notifications',   icon: Bell       },
  { id: 'appearance',    label: 'Appearance',      icon: Palette    },
];

const Settings = ({ currentUser }) => {
  const user = users.find(u => u.id === currentUser?.id) || users[0];

  const [activeTab, setActiveTab]   = useState('profile');
  const [saved,     setSaved]       = useState(false);
  const [showOldPw, setShowOldPw]   = useState(false);
  const [showNewPw, setShowNewPw]   = useState(false);
  const [showConPw, setShowConPw]   = useState(false);

  /* ── Profile form ── */
  const [profile, setProfile] = useState({
    name:           user.name        || '',
    email:          user.email       || '',
    phone:          user.phone       || '',
    specialization: user.specialization || '',
    experience:     user.experience  || '',
    company:        user.company     || user.companyName || '',
    bio:            user.bio         || '',
    location:       user.location    || 'Ahmedabad, Gujarat',
    website:        user.website     || '',
  });

  /* ── Security form ── */
  const [security, setSecurity] = useState({
    oldPassword: '',
    newPassword: '',
    conPassword: '',
  });
  const [pwError, setPwError] = useState('');

  /* ── Notifications ── */
  const [notifs, setNotifs] = useState({
    emailAnnouncements:  true,
    emailProjectUpdates: true,
    emailTaskReminders:  false,
    emailDeadlines:      true,
    browserAnnouncements: true,
    browserTaskUpdates:  false,
    browserDeadlines:    true,
    whatsappUpdates:     false,
    whatsappDeadlines:   false,
  });

  /* ── Appearance ── */
  const [appearance, setAppearance] = useState({
    theme:    'light',   // 'light' | 'dark' | 'system'
    accent:   '#3b82f6',
    density:  'comfortable', // 'compact' | 'comfortable' | 'spacious'
    language: 'en',
  });

  /* ── Save handler ── */
  const handleSave = (e) => {
    e?.preventDefault();
    setPwError('');

    if (activeTab === 'security') {
      if (!security.oldPassword) { setPwError('Please enter your current password.'); return; }
      if (security.newPassword.length < 6) { setPwError('New password must be at least 6 characters.'); return; }
      if (security.newPassword !== security.conPassword) { setPwError('Passwords do not match.'); return; }
      setSecurity({ oldPassword: '', newPassword: '', conPassword: '' });
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const getRoleLabel = (role) => {
    const map = {
      system_owner: 'System Owner',
      manager:      'Manager',
      consultant:   'Consultant',
      client:       'Client',
    };
    return map[role] || role;
  };

  const getRoleColor = (role) => {
    const map = {
      system_owner: { color: '#7c3aed', bg: '#f5f3ff' },
      manager:      { color: '#0369a1', bg: '#e0f2fe' },
      consultant:   { color: '#0891b2', bg: '#ecfeff' },
      client:       { color: '#059669', bg: '#ecfdf5' },
    };
    return map[role] || { color: '#6b7280', bg: '#f3f4f6' };
  };

  const roleStyle = getRoleColor(user.role);

  const ACCENT_COLORS = [
    '#3b82f6', '#8b5cf6', '#10b981',
    '#f59e0b', '#ef4444', '#ec4899',
    '#06b6d4', '#84cc16',
  ];

  return (
    <div className="settings-page">

      {/* ── Page Header ── */}
      <div className="settings-header">
        <h1><SettingsIcon size={28} /> Settings</h1>
        <p>Manage your account preferences and profile</p>
      </div>

      <div className="settings-layout">

        {/* ── Sidebar Tabs ── */}
        <aside className="settings-sidebar">
          {/* User card */}
          <div className="settings-user-card">
            <div className="settings-avatar" style={{ background: roleStyle.bg, color: roleStyle.color }}>
              {user.name.charAt(0)}
            </div>
            <div className="settings-user-info">
              <strong>{user.name}</strong>
              <span style={{ background: roleStyle.bg, color: roleStyle.color }}>
                {getRoleLabel(user.role)}
              </span>
            </div>
          </div>

          <nav className="settings-nav">
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`settings-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => { setActiveTab(tab.id); setPwError(''); }}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                  <ChevronRight size={16} className="nav-chevron" />
                </button>
              );
            })}
          </nav>
        </aside>

        {/* ── Main Content ── */}
        <main className="settings-main">

          {/* ════════════ PROFILE ════════════ */}
          {activeTab === 'profile' && (
            <form className="settings-panel" onSubmit={handleSave}>
              <div className="panel-header">
                <h2><User size={20} /> Profile Information</h2>
                <p>Update your personal details and public profile</p>
              </div>

              {/* Avatar upload area */}
              <div className="avatar-upload-section">
                <div className="avatar-large" style={{ background: roleStyle.bg, color: roleStyle.color }}>
                  {user.name.charAt(0)}
                </div>
                <div className="avatar-upload-info">
                  <button type="button" className="avatar-upload-btn">
                    <Camera size={16} /> Change Photo
                  </button>
                  <p>JPG, PNG up to 5MB</p>
                </div>
              </div>

              <div className="panel-divider" />

              <div className="form-grid">
                <div className="form-group">
                  <label><User size={14} /> Full Name</label>
                  <input
                    value={profile.name}
                    onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                    placeholder="Your full name"
                  />
                </div>

                <div className="form-group">
                  <label><Mail size={14} /> Email Address</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                    placeholder="your@email.com"
                  />
                </div>

                <div className="form-group">
                  <label><Phone size={14} /> Phone Number</label>
                  <input
                    value={profile.phone}
                    onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="form-group">
                  <label><Globe size={14} /> Location</label>
                  <input
                    value={profile.location}
                    onChange={e => setProfile(p => ({ ...p, location: e.target.value }))}
                    placeholder="City, State"
                  />
                </div>

                {(user.role === 'consultant' || user.role === 'manager') && (
                  <>
                    <div className="form-group">
                      <label><Shield size={14} /> Specialization</label>
                      <input
                        value={profile.specialization}
                        onChange={e => setProfile(p => ({ ...p, specialization: e.target.value }))}
                        placeholder="e.g. Senior Consultant"
                      />
                    </div>
                    <div className="form-group">
                      <label><Building2 size={14} /> Experience</label>
                      <input
                        value={profile.experience}
                        onChange={e => setProfile(p => ({ ...p, experience: e.target.value }))}
                        placeholder="e.g. 5 years"
                      />
                    </div>
                  </>
                )}

                {user.role === 'client' && (
                  <div className="form-group">
                    <label><Building2 size={14} /> Company</label>
                    <input
                      value={profile.company}
                      onChange={e => setProfile(p => ({ ...p, company: e.target.value }))}
                      placeholder="Your company name"
                    />
                  </div>
                )}

                <div className="form-group full-span">
                  <label>Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                    placeholder="Write a short bio about yourself…"
                    rows={3}
                  />
                </div>
              </div>

              <div className="panel-actions">
                <button type="submit" className={`btn-save ${saved ? 'saved' : ''}`}>
                  {saved ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Save Changes</>}
                </button>
              </div>
            </form>
          )}

          {/* ════════════ SECURITY ════════════ */}
          {activeTab === 'security' && (
            <form className="settings-panel" onSubmit={handleSave}>
              <div className="panel-header">
                <h2><Lock size={20} /> Security Settings</h2>
                <p>Change your password and manage account security</p>
              </div>

              <div className="security-section">
                <h3>Change Password</h3>

                {pwError && (
                  <div className="pw-error">
                    <AlertCircle size={16} />
                    <span>{pwError}</span>
                  </div>
                )}

                <div className="form-group">
                  <label>Current Password</label>
                  <div className="pw-input-wrap">
                    <input
                      type={showOldPw ? 'text' : 'password'}
                      value={security.oldPassword}
                      onChange={e => setSecurity(p => ({ ...p, oldPassword: e.target.value }))}
                      placeholder="Enter current password"
                    />
                    <button type="button" onClick={() => setShowOldPw(p => !p)}>
                      {showOldPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label>New Password</label>
                  <div className="pw-input-wrap">
                    <input
                      type={showNewPw ? 'text' : 'password'}
                      value={security.newPassword}
                      onChange={e => setSecurity(p => ({ ...p, newPassword: e.target.value }))}
                      placeholder="Enter new password"
                    />
                    <button type="button" onClick={() => setShowNewPw(p => !p)}>
                      {showNewPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {/* Strength bar */}
                  {security.newPassword && (
                    <div className="pw-strength">
                      <div className="pw-strength-bar">
                        {[1,2,3,4].map(i => (
                          <div
                            key={i}
                            className="pw-bar-seg"
                            style={{
                              background: security.newPassword.length >= i * 3
                                ? i <= 1 ? '#ef4444'
                                : i <= 2 ? '#f59e0b'
                                : i <= 3 ? '#3b82f6'
                                : '#10b981'
                                : '#e5e7eb'
                            }}
                          />
                        ))}
                      </div>
                      <span className="pw-strength-label">
                        {security.newPassword.length < 4  ? 'Weak'
                          : security.newPassword.length < 7  ? 'Fair'
                          : security.newPassword.length < 10 ? 'Good'
                          : 'Strong'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Confirm New Password</label>
                  <div className="pw-input-wrap">
                    <input
                      type={showConPw ? 'text' : 'password'}
                      value={security.conPassword}
                      onChange={e => setSecurity(p => ({ ...p, conPassword: e.target.value }))}
                      placeholder="Confirm new password"
                    />
                    <button type="button" onClick={() => setShowConPw(p => !p)}>
                      {showConPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {security.conPassword && security.newPassword !== security.conPassword && (
                    <span className="pw-mismatch">Passwords do not match</span>
                  )}
                  {security.conPassword && security.newPassword === security.conPassword && security.newPassword && (
                    <span className="pw-match"><Check size={13} /> Passwords match</span>
                  )}
                </div>
              </div>

              <div className="panel-divider" />

              {/* Two-factor placeholder */}
              <div className="security-section">
                <h3>Two-Factor Authentication</h3>
                <div className="tfa-card">
                  <div className="tfa-info">
                    <Shield size={24} />
                    <div>
                      <strong>Enhance your account security</strong>
                      <p>Add an extra layer of security by enabling two-factor authentication</p>
                    </div>
                  </div>
                  <button type="button" className="tfa-btn">Enable 2FA</button>
                </div>
              </div>

              <div className="panel-actions">
                <button type="submit" className={`btn-save ${saved ? 'saved' : ''}`}>
                  {saved ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Update Password</>}
                </button>
              </div>
            </form>
          )}

          {/* ════════════ NOTIFICATIONS ════════════ */}
          {activeTab === 'notifications' && (
            <div className="settings-panel">
              <div className="panel-header">
                <h2><Bell size={20} /> Notification Preferences</h2>
                <p>Choose how and when you receive notifications</p>
              </div>

              {/* Email */}
              <div className="notif-section">
                <div className="notif-section-header">
                  <Mail size={18} />
                  <h3>Email Notifications</h3>
                </div>
                {[
                  { key: 'emailAnnouncements',  label: 'New Announcements',     desc: 'Get notified when new announcements are sent' },
                  { key: 'emailProjectUpdates', label: 'Project Updates',        desc: 'Updates on projects you are part of' },
                  { key: 'emailTaskReminders',  label: 'Task Reminders',         desc: 'Reminders for upcoming task deadlines' },
                  { key: 'emailDeadlines',      label: 'Deadline Alerts',        desc: 'Alerts when project deadlines are approaching' },
                ].map(item => (
                  <div key={item.key} className="notif-row">
                    <div className="notif-row-info">
                      <strong>{item.label}</strong>
                      <span>{item.desc}</span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={notifs[item.key]}
                        onChange={() => setNotifs(p => ({ ...p, [item.key]: !p[item.key] }))}
                      />
                      <span className="toggle-slider" />
                    </label>
                  </div>
                ))}
              </div>

              <div className="panel-divider" />

              {/* Browser */}
              <div className="notif-section">
                <div className="notif-section-header">
                  <Monitor size={18} />
                  <h3>Browser Notifications</h3>
                </div>
                {[
                  { key: 'browserAnnouncements', label: 'Announcements',   desc: 'Show browser pop-up for new announcements' },
                  { key: 'browserTaskUpdates',   label: 'Task Updates',    desc: 'Notify when task status changes' },
                  { key: 'browserDeadlines',     label: 'Deadlines',       desc: 'Notify before deadlines' },
                ].map(item => (
                  <div key={item.key} className="notif-row">
                    <div className="notif-row-info">
                      <strong>{item.label}</strong>
                      <span>{item.desc}</span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={notifs[item.key]}
                        onChange={() => setNotifs(p => ({ ...p, [item.key]: !p[item.key] }))}
                      />
                      <span className="toggle-slider" />
                    </label>
                  </div>
                ))}
              </div>

              <div className="panel-divider" />

              {/* WhatsApp */}
              <div className="notif-section">
                <div className="notif-section-header">
                  <Phone size={18} />
                  <h3>WhatsApp Notifications</h3>
                </div>
                {[
                  { key: 'whatsappUpdates',   label: 'Project Updates', desc: 'Receive project updates via WhatsApp' },
                  { key: 'whatsappDeadlines', label: 'Deadline Alerts', desc: 'Deadline reminders via WhatsApp' },
                ].map(item => (
                  <div key={item.key} className="notif-row">
                    <div className="notif-row-info">
                      <strong>{item.label}</strong>
                      <span>{item.desc}</span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={notifs[item.key]}
                        onChange={() => setNotifs(p => ({ ...p, [item.key]: !p[item.key] }))}
                      />
                      <span className="toggle-slider" />
                    </label>
                  </div>
                ))}
              </div>

              <div className="panel-actions">
                <button className={`btn-save ${saved ? 'saved' : ''}`} onClick={handleSave}>
                  {saved ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Save Preferences</>}
                </button>
              </div>
            </div>
          )}

          {/* ════════════ APPEARANCE ════════════ */}
          {activeTab === 'appearance' && (
            <div className="settings-panel">
              <div className="panel-header">
                <h2><Palette size={20} /> Appearance</h2>
                <p>Customize how the platform looks for you</p>
              </div>

              {/* Theme */}
              <div className="appearance-section">
                <h3>Theme</h3>
                <div className="theme-options">
                  {[
                    { value: 'light',  label: 'Light',  Icon: Sun     },
                    { value: 'dark',   label: 'Dark',   Icon: Moon    },
                    { value: 'system', label: 'System', Icon: Monitor },
                  ].map(({ value, label, Icon }) => (
                    <button
                      key={value}
                      className={`theme-opt ${appearance.theme === value ? 'active' : ''}`}
                      onClick={() => setAppearance(p => ({ ...p, theme: value }))}
                      type="button"
                    >
                      <div className="theme-preview" data-theme={value}>
                        <div className="tp-sidebar" />
                        <div className="tp-content">
                          <div className="tp-line" />
                          <div className="tp-line short" />
                        </div>
                      </div>
                      <Icon size={16} />
                      <span>{label}</span>
                      {appearance.theme === value && <Check size={14} className="theme-check" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-divider" />

              {/* Accent color */}
              <div className="appearance-section">
                <h3>Accent Color</h3>
                <div className="accent-colors">
                  {ACCENT_COLORS.map(color => (
                    <button
                      key={color}
                      className={`accent-swatch ${appearance.accent === color ? 'active' : ''}`}
                      style={{ background: color }}
                      onClick={() => setAppearance(p => ({ ...p, accent: color }))}
                      type="button"
                    >
                      {appearance.accent === color && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-divider" />

              {/* Density */}
              <div className="appearance-section">
                <h3>Display Density</h3>
                <div className="density-options">
                  {['compact', 'comfortable', 'spacious'].map(d => (
                    <button
                      key={d}
                      className={`density-opt ${appearance.density === d ? 'active' : ''}`}
                      onClick={() => setAppearance(p => ({ ...p, density: d }))}
                      type="button"
                    >
                      <div className={`density-preview dp-${d}`}>
                        {[1,2,3].map(i => <div key={i} className="dp-row" />)}
                      </div>
                      <span>{d.charAt(0).toUpperCase() + d.slice(1)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-divider" />

              {/* Language */}
              <div className="appearance-section">
                <h3>Language</h3>
                <select
                  className="language-select"
                  value={appearance.language}
                  onChange={e => setAppearance(p => ({ ...p, language: e.target.value }))}
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="gu">Gujarati</option>
                </select>
              </div>

              <div className="panel-actions">
                <button className={`btn-save ${saved ? 'saved' : ''}`} onClick={handleSave}>
                  {saved ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Save Appearance</>}
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default Settings;