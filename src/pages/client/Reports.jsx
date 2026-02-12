import React, { useState } from 'react';
import {
  FileText,
  Download,
  Eye,
  Search,
  Filter,
  Calendar,
  TrendingUp,
  CheckCircle,
  Clock,
  BarChart2,
  PieChart,
  Activity,
  FileBarChart,
  X,
  Building2,
  User,
  ArrowUpRight,
  Briefcase
} from 'lucide-react';
import { projects, assignments } from '../../data/dummyData';
import './Reports.css';

/* ── Dummy report data ── */
const REPORTS = [
  {
    id: 1,
    title: 'Project Progress Report',
    type: 'progress',
    description: 'Detailed progress overview of all active projects including task completion rates and milestones.',
    projectId: 1,
    projectName: 'Assembly Line Optimization',
    assignmentName: 'TATA Gujarat',
    generatedDate: '2026-02-01',
    period: 'January 2026',
    status: 'ready',
    pages: 12,
    size: '2.4 MB',
    highlights: ['68% tasks completed', '3 milestones achieved', '2 tasks pending'],
  },
  {
    id: 2,
    title: 'Time & Motion Analysis',
    type: 'analysis',
    description: 'Comprehensive time and motion study analysis with bottleneck identification and recommendations.',
    projectId: 2,
    projectName: 'Quality Control Enhancement',
    assignmentName: 'TATA Gujarat',
    generatedDate: '2026-01-28',
    period: 'Q4 2025',
    status: 'ready',
    pages: 28,
    size: '5.1 MB',
    highlights: ['15% cycle time reduction identified', '4 bottlenecks found', '8 recommendations'],
  },
  {
    id: 3,
    title: 'Monthly Summary Report',
    type: 'summary',
    description: 'High-level monthly summary of all project activities, team performance, and budget utilization.',
    projectId: null,
    projectName: 'All Projects',
    assignmentName: 'TATA Gujarat & Pune',
    generatedDate: '2026-02-05',
    period: 'January 2026',
    status: 'ready',
    pages: 8,
    size: '1.8 MB',
    highlights: ['Overall 54% completion', 'Budget on track', '5 active projects'],
  },
  {
    id: 4,
    title: 'Process Documentation Report',
    type: 'documentation',
    description: 'Complete documentation of mapped processes, workflows, and standard operating procedures.',
    projectId: 3,
    projectName: 'Process Documentation',
    assignmentName: 'TATA Pune',
    generatedDate: '2026-01-20',
    period: 'Dec 2025 – Jan 2026',
    status: 'ready',
    pages: 45,
    size: '8.3 MB',
    highlights: ['23 processes documented', '100% SOP coverage', 'Approved by stakeholders'],
  },
  {
    id: 5,
    title: 'Budget Utilization Report',
    type: 'financial',
    description: 'Detailed breakdown of budget allocation, spending patterns, and cost efficiency across projects.',
    projectId: null,
    projectName: 'All Projects',
    assignmentName: 'All Assignments',
    generatedDate: '2026-02-08',
    period: 'Q4 2025',
    status: 'ready',
    pages: 16,
    size: '3.2 MB',
    highlights: ['72% budget utilized', 'Under budget by ₹1.2L', 'ROI projected at 3.4x'],
  },
  {
    id: 6,
    title: 'Q1 2026 Executive Summary',
    type: 'executive',
    description: 'Strategic executive-level summary for C-suite stakeholders covering KPIs and business impact.',
    projectId: null,
    projectName: 'All Projects',
    assignmentName: 'All Assignments',
    generatedDate: null,
    period: 'Q1 2026',
    status: 'upcoming',
    pages: null,
    size: null,
    highlights: ['Will cover all Q1 activities', 'Expected March 31, 2026'],
  },
];

const REPORT_TYPES = [
  { value: 'all',           label: 'All Types',      icon: FileText,    color: '#6b7280' },
  { value: 'progress',      label: 'Progress',        icon: TrendingUp,  color: '#3b82f6' },
  { value: 'analysis',      label: 'Analysis',        icon: BarChart2,   color: '#8b5cf6' },
  { value: 'summary',       label: 'Summary',         icon: FileBarChart,color: '#10b981' },
  { value: 'financial',     label: 'Financial',       icon: PieChart,    color: '#f59e0b' },
  { value: 'documentation', label: 'Documentation',   icon: FileText,    color: '#06b6d4' },
  { value: 'executive',     label: 'Executive',       icon: Activity,    color: '#ec4899' },
];

const getTypeInfo = (type) =>
  REPORT_TYPES.find(t => t.value === type) || REPORT_TYPES[0];

const Reports = () => {
  const [search,      setSearch]      = useState('');
  const [typeFilter,  setTypeFilter]  = useState('all');
  const [showModal,   setShowModal]   = useState(false);
  const [selected,    setSelected]    = useState(null);
  const [downloading, setDownloading] = useState(null);

  /* Stats */
  const stats = {
    total:     REPORTS.length,
    ready:     REPORTS.filter(r => r.status === 'ready').length,
    upcoming:  REPORTS.filter(r => r.status === 'upcoming').length,
    totalPages: REPORTS.filter(r => r.pages).reduce((s, r) => s + r.pages, 0),
  };

  /* Filtered */
  const filtered = REPORTS.filter(r => {
    const matchSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      r.projectName.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'all' || r.type === typeFilter;
    return matchSearch && matchType;
  });

  /* Simulate download */
  const handleDownload = (e, reportId) => {
    e.stopPropagation();
    setDownloading(reportId);
    setTimeout(() => setDownloading(null), 2000);
  };

  const openView = (report) => {
    setSelected(report);
    setShowModal(true);
  };

  const formatDate = (d) => {
    if (!d) return '—';
    const [y, m, day] = d.split('-');
    return `${day}-${m}-${y}`;
  };

  return (
    <div className="reports-page">

      {/* ── Header ── */}
      <div className="reports-header">
        <div>
          <h1><FileText size={28} /> Reports</h1>
          <p>View and download project reports and analysis documents</p>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="reports-stats">
        {[
          { label: 'Total Reports',  value: stats.total,      icon: FileText,    color: '#3b82f6', bg: '#eff6ff' },
          { label: 'Ready to Download', value: stats.ready,   icon: CheckCircle, color: '#10b981', bg: '#ecfdf5' },
          { label: 'Upcoming',       value: stats.upcoming,   icon: Clock,       color: '#f59e0b', bg: '#fef3c7' },
          { label: 'Total Pages',    value: stats.totalPages, icon: FileBarChart,color: '#8b5cf6', bg: '#f5f3ff' },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="reports-stat-card" style={{ borderTop: `3px solid ${s.color}` }}>
              <div className="reports-stat-icon" style={{ background: s.bg, color: s.color }}>
                <Icon size={20} />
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
      <div className="reports-filters">
        <div className="reports-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search reports…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="type-filter-pills">
          <Filter size={15} />
          {REPORT_TYPES.map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.value}
                className={`type-pill ${typeFilter === t.value ? 'active' : ''}`}
                onClick={() => setTypeFilter(t.value)}
                style={typeFilter === t.value && t.value !== 'all'
                  ? { background: t.color, color: '#fff', borderColor: t.color }
                  : {}
                }
              >
                <Icon size={13} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Reports Grid ── */}
      <div className="reports-grid">
        {filtered.map(report => {
          const typeInfo = getTypeInfo(report.type);
          const TypeIcon = typeInfo.icon;
          const isDownloading = downloading === report.id;

          return (
            <div
              key={report.id}
              className={`report-card ${report.status === 'upcoming' ? 'upcoming' : ''}`}
              onClick={() => openView(report)}
            >
              {/* Card top stripe */}
              <div className="report-card-stripe" style={{ background: typeInfo.color }} />

              <div className="report-card-inner">
                {/* Header */}
                <div className="report-card-header">
                  <div className="report-type-icon" style={{ background: `${typeInfo.color}18`, color: typeInfo.color }}>
                    <TypeIcon size={22} />
                  </div>
                  <div className="report-status-badge" data-status={report.status}>
                    {report.status === 'ready' ? (
                      <><CheckCircle size={12} /> Ready</>
                    ) : (
                      <><Clock size={12} /> Upcoming</>
                    )}
                  </div>
                </div>

                {/* Title & description */}
                <div className="report-card-body">
                  <h3>{report.title}</h3>
                  <p>{report.description}</p>
                </div>

                {/* Highlights */}
                {report.highlights && (
                  <div className="report-highlights">
                    {report.highlights.map((h, i) => (
                      <span key={i} className="highlight-chip">
                        <ArrowUpRight size={11} /> {h}
                      </span>
                    ))}
                  </div>
                )}

                {/* Meta */}
                <div className="report-meta">
                  <span><Briefcase size={13} /> {report.assignmentName}</span>
                  <span><Calendar size={13} /> {report.period}</span>
                  {report.pages && <span><FileText size={13} /> {report.pages} pages</span>}
                  {report.size  && <span><Activity size={13} /> {report.size}</span>}
                </div>

                {/* Actions */}
                <div className="report-card-actions" onClick={e => e.stopPropagation()}>
                  <button className="report-view-btn" onClick={() => openView(report)}>
                    <Eye size={15} /> Preview
                  </button>
                  {report.status === 'ready' && (
                    <button
                      className={`report-download-btn ${isDownloading ? 'downloading' : ''}`}
                      onClick={e => handleDownload(e, report.id)}
                    >
                      {isDownloading ? (
                        <><span className="dl-spinner" /> Preparing…</>
                      ) : (
                        <><Download size={15} /> Download PDF</>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="reports-empty">
          <FileText size={52} />
          <h3>No reports found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* ══════════════════ PREVIEW MODAL ══════════════════ */}
      {showModal && selected && (() => {
        const typeInfo = getTypeInfo(selected.type);
        const TypeIcon = typeInfo.icon;
        return (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-box reports-modal" onClick={e => e.stopPropagation()}>

              <div className="modal-hdr" style={{ borderBottom: `3px solid ${typeInfo.color}` }}>
                <h2>
                  <TypeIcon size={20} style={{ color: typeInfo.color }} />
                  {selected.title}
                </h2>
                <button className="modal-close" onClick={() => setShowModal(false)}>
                  <X size={22} />
                </button>
              </div>

              <div className="report-preview-body">
                {/* Status banner */}
                <div
                  className="preview-status-banner"
                  style={{
                    background: selected.status === 'ready' ? '#ecfdf5' : '#fef3c7',
                    color:      selected.status === 'ready' ? '#065f46' : '#92400e',
                    border:     `1px solid ${selected.status === 'ready' ? '#bbf7d0' : '#fde68a'}`
                  }}
                >
                  {selected.status === 'ready'
                    ? <><CheckCircle size={16} /> This report is ready to download</>
                    : <><Clock size={16} /> This report is not yet available — {selected.highlights?.[1]}</>
                  }
                </div>

                {/* Description */}
                <div className="preview-description">
                  <p>{selected.description}</p>
                </div>

                <div className="preview-divider" />

                {/* Info grid */}
                <div className="preview-info-grid">
                  <div className="preview-info-item">
                    <TypeIcon size={16} style={{ color: typeInfo.color }} />
                    <div>
                      <label>Report Type</label>
                      <p style={{ color: typeInfo.color, textTransform: 'capitalize' }}>{selected.type}</p>
                    </div>
                  </div>
                  <div className="preview-info-item">
                    <Briefcase size={16} />
                    <div>
                      <label>Assignment</label>
                      <p>{selected.assignmentName}</p>
                    </div>
                  </div>
                  <div className="preview-info-item">
                    <Building2 size={16} />
                    <div>
                      <label>Project</label>
                      <p>{selected.projectName}</p>
                    </div>
                  </div>
                  <div className="preview-info-item">
                    <Calendar size={16} />
                    <div>
                      <label>Period Covered</label>
                      <p>{selected.period}</p>
                    </div>
                  </div>
                  {selected.generatedDate && (
                    <div className="preview-info-item">
                      <Clock size={16} />
                      <div>
                        <label>Generated On</label>
                        <p>{formatDate(selected.generatedDate)}</p>
                      </div>
                    </div>
                  )}
                  {selected.pages && (
                    <div className="preview-info-item">
                      <FileText size={16} />
                      <div>
                        <label>Document Size</label>
                        <p>{selected.pages} pages • {selected.size}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Highlights */}
                {selected.highlights && (
                  <>
                    <div className="preview-divider" />
                    <div className="preview-highlights-section">
                      <h4><TrendingUp size={16} /> Key Highlights</h4>
                      <div className="preview-highlights-list">
                        {selected.highlights.map((h, i) => (
                          <div key={i} className="preview-highlight-item">
                            <div className="highlight-bullet" style={{ background: typeInfo.color }} />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Download CTA */}
                {selected.status === 'ready' && (
                  <div className="preview-download-section">
                    <button
                      className={`preview-download-btn ${downloading === selected.id ? 'downloading' : ''}`}
                      onClick={e => handleDownload(e, selected.id)}
                    >
                      {downloading === selected.id ? (
                        <><span className="dl-spinner" /> Preparing your PDF…</>
                      ) : (
                        <><Download size={18} /> Download Full Report (PDF)</>
                      )}
                    </button>
                    <p>PDF • {selected.pages} pages • {selected.size}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default Reports;