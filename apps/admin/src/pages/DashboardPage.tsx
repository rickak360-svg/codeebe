import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import type { AdminOverview } from "@codeebe/shared";

const dashboardProfiles = [
  {
    initials: "AD",
    name: "Admin",
    role: "Manage leads, content, and site configuration.",
  },
  {
    initials: "SL",
    name: "Sales",
    role: "Review new enquiries, estimates, and quotation status.",
  },
  {
    initials: "DL",
    name: "Delivery",
    role: "Track roadmap, SRS readiness, and active handovers.",
  },
  {
    initials: "SP",
    name: "Support",
    role: "Monitor client updates, email delivery, and follow-ups.",
  },
];

function parseError(message: string): string {
  try {
    const j = JSON.parse(message) as { message?: string };
    return j.message ?? message;
  } catch {
    return message;
  }
}

export function DashboardPage() {
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showProfilesModal, setShowProfilesModal] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    api
      .getAdminOverview()
      .then(setOverview)
      .catch((e: Error) => setError(parseError(e.message)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="page">
      {showProfilesModal && (
        <div className="modal-backdrop" role="presentation">
          <section
            aria-labelledby="dashboard-profiles-title"
            aria-modal="true"
            className="dashboard-modal"
            role="dialog"
          >
            <div className="dashboard-modal-head">
              <div>
                <p className="eyebrow">Dashboard access</p>
                <h2 id="dashboard-profiles-title">Choose a profile view</h2>
                <p className="muted">
                  Quick overview of the main work areas available in this dashboard.
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close profile modal"
                onClick={() => setShowProfilesModal(false)}
              >
                ×
              </button>
            </div>

            <div className="profile-grid">
              {dashboardProfiles.map((profile) => (
                <button
                  key={profile.name}
                  type="button"
                  className="profile-card"
                  onClick={() => setShowProfilesModal(false)}
                >
                  <span className="profile-avatar">{profile.initials}</span>
                  <span>
                    <strong>{profile.name}</strong>
                    <small>{profile.role}</small>
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      <header className="page-header">
        <h1>Dashboard</h1>
        <p className="muted">
          Overview of leads, portfolio, team, and services.
        </p>
      </header>

      {error && <p className="error banner">{error}</p>}

      {loading && <p className="muted">Loading overview…</p>}

      {overview && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total leads</span>
              <span className="stat-value">{overview.leads.total}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">New leads</span>
              <span className="stat-value">{overview.leads.new}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Hot leads</span>
              <span className="stat-value">{overview.leads.hot}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Portfolio items</span>
              <span className="stat-value">{overview.projects.total}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Team members</span>
              <span className="stat-value">{overview.team.total}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Services</span>
              <span className="stat-value">{overview.services.total}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Published content</span>
              <span className="stat-value">
                {overview.projects.published +
                  overview.team.published +
                  overview.services.published}
              </span>
            </div>
          </div>

          <div className="quick-actions">
            <Link to="/leads" className="action-card">
              <strong>Leads</strong>
              <span className="muted">Status updates & estimates</span>
            </Link>
            <Link to="/portfolio" className="action-card">
              <strong>Portfolio</strong>
              <span className="muted">Case studies & project showcase</span>
            </Link>
            <Link to="/team" className="action-card">
              <strong>Team</strong>
              <span className="muted">Homepage team members</span>
            </Link>
            <Link to="/services" className="action-card">
              <strong>Services</strong>
              <span className="muted">Service cards & trust badges</span>
            </Link>
          </div>

          <section className="panel">
            <div className="panel-head">
              <h2>Recent leads</h2>
              <Link to="/leads" className="btn-ghost">
                View all
              </Link>
            </div>
            {overview.recentLeads.length === 0 ? (
              <p className="muted">No leads yet.</p>
            ) : (
              <ul className="recent-list">
                {overview.recentLeads.map((l) => (
                  <li key={l.id}>
                    <strong>{l.fullName}</strong>
                    <span className="muted">
                      {l.projectType} · {l.status.replace(/_/g, " ")} ·{" "}
                      <span className={`badge badge-${l.scoreLabel}`}>{l.scoreLabel}</span>{" "}
                      ({l.score})
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
