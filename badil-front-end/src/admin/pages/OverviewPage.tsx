import {
  ClipboardList,
  AlertTriangle,
  CheckCircle2,
  Timer,
  Filter,
  Download,
  FileText,
  Check,
  X,
  ArrowRight,
  MessageSquare,
  Shield,
} from 'lucide-react'
import {
  kpiStats,
  pendingFactoryVerifications,
  activeDisputes,
  highPriorityCount,
} from '../data/mockData'

function KpiDelta({ delta, trend }: { delta: string; trend: 'up' | 'coral' }) {
  const cls =
    trend === 'coral'
      ? 'admin-kpi-card__delta admin-kpi-card__delta--coral'
      : 'admin-kpi-card__delta admin-kpi-card__delta--up'
  return <span className={cls}>{delta}</span>
}

export function OverviewPage() {
  return (
    <>
      <header className="admin-page-header">
        <div>
          <h1>Verification &amp; Dispute Overview</h1>
          <p className="admin-subtitle">
            Manage pending factory approvals and mediate active marketplace
            disputes.
          </p>
        </div>
        <div className="admin-header-actions">
          <button type="button" className="admin-btn">
            <Filter size={16} strokeWidth={2} aria-hidden />
            Filters
          </button>
          <button type="button" className="admin-btn admin-btn--primary">
            <Download size={16} strokeWidth={2} aria-hidden />
            Export Report
          </button>
        </div>
      </header>

      <section className="admin-kpi-grid" aria-label="Key metrics">
        <article className="admin-kpi-card">
          <KpiDelta
            delta={kpiStats.pendingVerifications.delta}
            trend={kpiStats.pendingVerifications.trend}
          />
          <div className="admin-kpi-card__icon">
            <ClipboardList size={20} strokeWidth={2} />
          </div>
          <p className="admin-kpi-card__label">Pending Verifications</p>
          <p className="admin-kpi-card__value">{kpiStats.pendingVerifications.value}</p>
        </article>
        <article className="admin-kpi-card">
          <KpiDelta
            delta={kpiStats.activeDisputes.delta}
            trend={kpiStats.activeDisputes.trend}
          />
          <div
            className="admin-kpi-card__icon"
            style={{
              color: 'var(--admin-coral)',
              background: 'var(--admin-coral-dim)',
            }}
          >
            <AlertTriangle size={20} strokeWidth={2} />
          </div>
          <p className="admin-kpi-card__label">Active Disputes</p>
          <p className="admin-kpi-card__value">{kpiStats.activeDisputes.value}</p>
        </article>
        <article className="admin-kpi-card">
          <KpiDelta
            delta={kpiStats.resolvedToday.delta}
            trend={kpiStats.resolvedToday.trend}
          />
          <div className="admin-kpi-card__icon">
            <CheckCircle2 size={20} strokeWidth={2} />
          </div>
          <p className="admin-kpi-card__label">Resolved Today</p>
          <p className="admin-kpi-card__value">{kpiStats.resolvedToday.value}</p>
        </article>
        <article className="admin-kpi-card">
          <KpiDelta
            delta={kpiStats.avgResponseHrs.delta}
            trend={kpiStats.avgResponseHrs.trend}
          />
          <div className="admin-kpi-card__icon">
            <Timer size={20} strokeWidth={2} />
          </div>
          <p className="admin-kpi-card__label">Avg Response Time</p>
          <p className="admin-kpi-card__value">{kpiStats.avgResponseHrs.value}</p>
        </article>
      </section>

      <section className="admin-panel" aria-labelledby="pending-factory-title">
        <div className="admin-panel__head">
          <h2 id="pending-factory-title">Pending Factory Verifications</h2>
          <div className="admin-panel__head-actions">
            <button type="button" className="admin-btn admin-btn--ghost">
              View All History
            </button>
          </div>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Factory Name</th>
                <th>Industry Type</th>
                <th>Submitted Doc</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingFactoryVerifications.map((row) => (
                <tr key={row.id}>
                  <td>
                    <p className="admin-cell-title">{row.factoryName}</p>
                    <p className="admin-cell-sub">{row.id}</p>
                  </td>
                  <td>{row.industry}</td>
                  <td>
                    <a href="#doc" className="admin-link-doc">
                      <FileText size={14} strokeWidth={2} aria-hidden />
                      {row.documentName}
                    </a>
                  </td>
                  <td>{row.submittedAt}</td>
                  <td>
                    <span
                      className={
                        row.status === 'Pending'
                          ? 'admin-pill admin-pill--pending'
                          : 'admin-pill admin-pill--reviewing'
                      }
                    >
                      {row.status}
                    </span>
                  </td>
                  <td>
                    <div className="admin-actions-row">
                      <button
                        type="button"
                        className="admin-icon-btn"
                        title="Approve"
                        aria-label={`Approve ${row.factoryName}`}
                      >
                        <Check size={18} strokeWidth={2.5} />
                      </button>
                      <button
                        type="button"
                        className="admin-icon-btn admin-icon-btn--danger"
                        title="Reject"
                        aria-label={`Reject ${row.factoryName}`}
                      >
                        <X size={18} strokeWidth={2.5} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-panel" aria-labelledby="disputes-queue-title">
        <div className="admin-panel__head">
          <h2 id="disputes-queue-title">Active Disputes Queue</h2>
          <div className="admin-panel__head-actions">
            <span className="admin-badge admin-badge--coral">
              HIGH PRIORITY: {highPriorityCount}
            </span>
          </div>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Dispute ID</th>
                <th>Parties Involved</th>
                <th>Issue Type</th>
                <th>Value</th>
                <th>Priority</th>
                <th>Resolution</th>
              </tr>
            </thead>
            <tbody>
              {activeDisputes.map((d) => (
                <tr key={d.id}>
                  <td>
                    <p className="admin-cell-title">{d.id}</p>
                    <p className="admin-cell-sub">Opened: {d.openedAgo} ago</p>
                  </td>
                  <td>
                    <div className="admin-parties">
                      <span>{d.partyA}</span>
                      <ArrowRight className="admin-arrow" aria-hidden />
                      <span>{d.partyB}</span>
                    </div>
                  </td>
                  <td>{d.issueType}</td>
                  <td>{d.value}</td>
                  <td>
                    <span
                      className={
                        d.priority === 'CRITICAL'
                          ? 'admin-pill admin-pill--critical'
                          : d.priority === 'HIGH'
                            ? 'admin-pill admin-pill--high'
                            : 'admin-pill admin-pill--medium'
                      }
                    >
                      {d.priority}
                    </span>
                  </td>
                  <td>
                    <div className="admin-actions-row">
                      <button
                        type="button"
                        className="admin-btn admin-btn--primary admin-btn--sm"
                      >
                        <Shield size={14} strokeWidth={2} aria-hidden />
                        Mediate
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn--dark admin-btn--sm"
                      >
                        <MessageSquare size={14} strokeWidth={2} aria-hidden />
                        Review Chat
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
