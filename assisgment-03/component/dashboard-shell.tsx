"use client";

import type { ReactNode } from "react";

export default function DashboardShell({
  children,
  counter,
}: {
  children: ReactNode;
  counter: ReactNode;
}) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/Students" aria-label="Northstar University home">
          <span className="brand-mark">N</span>
          <span>northstar<span className="brand-light">.edu</span></span>
        </a>

        <div className="sidebar-label">Workspace</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-link" href="#overview">
            <span className="nav-icon">⌂</span> Overview
          </a>
          <a className="nav-link active" href="/Students" aria-current="page">
            <span className="nav-icon">▦</span> Students
            <span className="nav-count">06</span>
          </a>
          <a className="nav-link" href="#courses">
            <span className="nav-icon">▤</span> Courses
          </a>
          <a className="nav-link" href="#reports">
            <span className="nav-icon">◷</span> Reports
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon">?</span>
            <div>
              <strong>Need a hand?</strong>
              <span>Visit the help center</span>
            </div>
            <span className="help-arrow">↗</span>
          </div>
          <div className="profile">
            <div className="profile-avatar">AM</div>
            <div className="profile-copy">
              <strong>Alex Morgan</strong>
              <span>Administrator</span>
            </div>
            <span className="profile-menu">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Workspace</span><span className="crumb-slash">/</span><strong>Students</strong>
          </div>
          <div className="topbar-actions">
            <span className="term-pill"><span className="status-dot" /> Fall semester 2025</span>
            {counter}
            <button className="icon-button notification-button" aria-label="Notifications">
              ♧<span className="notification-dot" />
            </button>
          </div>
        </header>

        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}
