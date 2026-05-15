"use client";

import { useEffect, useState } from "react";
import { Toast } from "./components/Toast";
import { TeamForm } from "./components/TeamForm";
import { TeamTable } from "./components/TeamTable";
import { fetchTeamMembers } from "./lib/team";
import type { TeamMember } from "./types";
import Cards from "./components/cards";

export default function Page() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | "warn";
  } | null>(null);

  const showToast = (
    message: string,
    type: "success" | "error" | "warn" = "success",
  ) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const refresh = async () => {
    setLoading(true);
    const { data, error } = await fetchTeamMembers();
    if (error) showToast("Failed to load team members.", "error");
    else setMembers(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <main>
      {toast && <Toast message={toast.message} type={toast.type} />}

      {/* ── Header ── */}
      <header className="header">
        <div className="header-inner">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="logo-mark">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <span className="logo-text">TeamBoard</span>
          </div>
          <div className="member-count-badge">
            <span className="dot" />
            {members.length} members
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <div className="page-wrapper">
        <section>
          <h1 className="page-title">Team Members</h1>
          <p className="page-subtitle">
            Manage your team, roles, and skills in one place.
          </p>
        </section>

        <TeamForm
          onSuccess={(name, jiraKey) =>
            showToast(
              jiraKey
                ? `${name} added! Jira user '${jiraKey}' created.`
                : `${name} added to the team!`,
            )
          }
          onError={(msg) => showToast(msg, "error")}
          onJiraError={(msg) => showToast(msg, "warn")}
          onRefresh={refresh}
        />

        <Cards totalMembers={members.length} />

        <TeamTable
          members={members}
          loading={loading}
          onSuccess={(msg) => showToast(msg)}
          onError={(msg) => showToast(msg, "error")}
          onRefresh={refresh}
        />
      </div>
    </main>
  );
}
