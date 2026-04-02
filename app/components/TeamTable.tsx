"use client";

import { useState } from "react";
import type { TeamMember } from "../types";
import { ConfirmModal } from "./ConfirmModal";
import { deleteTeamMember } from "../lib/team";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const AVATAR_CLASSES = [
  "avatar-navy",
  "avatar-ocean",
  "avatar-sky",
  "avatar-teal",
  "avatar-deep",
];

function getAvatarClass(name: string) {
  return AVATAR_CLASSES[name.charCodeAt(0) % AVATAR_CLASSES.length];
}

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function getRoleClass(role: string) {
  if (role.includes("Engineer")) return "role-engineer";
  if (role.includes("Design"))   return "role-designer";
  if (role.includes("Manager"))  return "role-manager";
  if (role.includes("QA"))       return "role-qa";
  if (role.includes("DevOps"))   return "role-devops";
  return "role-default";
}

// ─── Experience calculation ───────────────────────────────────────────────────
// Returns { label: "2y 3m", cssClass: "exp-junior" }
function getExperience(joiningDate: string): { label: string; cssClass: string } {
  const start = new Date(joiningDate);
  const now   = new Date();

  if (isNaN(start.getTime())) return { label: "—", cssClass: "exp-new" };

  const totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());

  const years  = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  let label = "";
  if (years > 0 && months > 0) label = `${years}y ${months}m`;
  else if (years > 0)          label = `${years}y`;
  else if (months > 0)         label = `${months}m`;
  else                         label = "< 1m";

  let cssClass = "exp-new";
  if (years >= 6)      cssClass = "exp-senior";
  else if (years >= 3) cssClass = "exp-mid";
  else if (years >= 1) cssClass = "exp-junior";

  return { label, cssClass };
}

// ─── Props ────────────────────────────────────────────────────────────────────
type TeamTableProps = {
  members: TeamMember[];
  loading: boolean;
  onSuccess: (msg: string) => void;
  onError: (msg: string) => void;
  onRefresh: () => void;
};

export function TeamTable({ members, loading, onSuccess, onError, onRefresh }: TeamTableProps) {
  const [search, setSearch]               = useState("");
  const [confirmDelete, setConfirmDelete] = useState<TeamMember | null>(null);

  const filtered = members.filter((m) =>
    [m.name, m.role, m.email ?? "", ...(m.skills ?? [])]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleDelete = async () => {
    if (!confirmDelete) return;
    const { error, jiraError } = await deleteTeamMember(confirmDelete.id, confirmDelete.jira_id);
    if (error) { onError("Error removing member."); }
    else {
      if (jiraError) onError(`Removed from DB but Jira delete failed: ${jiraError}`); else onSuccess(`${confirmDelete.name} removed from DB and Jira.`);
      onRefresh();
    }
    setConfirmDelete(null);
  };

  return (
    <>
      {confirmDelete && (
        <ConfirmModal
          member={confirmDelete}
          onConfirm={handleDelete}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      <div className="card">
        {/* Toolbar */}
        <div className="table-toolbar">
          <span className="table-toolbar-title">All Members</span>
          <div className="search-wrap">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search members…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="state-box">
            <svg className="spin" fill="none" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" style={{ opacity: 0.25 }} />
              <path fill="currentColor" style={{ opacity: 0.75 }} d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <p>Loading team…</p>
          </div>

        ) : filtered.length === 0 ? (
          <div className="state-box">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p>{search ? "No members match your search." : "No team members yet. Add one above!"}</p>
          </div>

        ) : (
          <>
            {/* ── Desktop Table ── */}
            <div className="desktop-table">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Role</th>
                    <th>Skills</th>
                    <th>Jira ID</th>
                    <th>Joining</th>
                    <th>Exp</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((member) => {
                    const exp = getExperience(member.joining_date);
                    return (
                      <tr key={member.id}>

                        {/* Member */}
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div className={`avatar ${getAvatarClass(member.name)}`}>
                              {getInitials(member.name)}
                            </div>
                            <div>
                              <p className="member-name">{member.name}</p>
                              <p className="member-email">{member.email}</p>
                              <p className="member-id">#{member.id}</p>
                            </div>
                          </div>
                        </td>

                        {/* Role */}
                        <td>
                          <span className={`role-badge ${getRoleClass(member.role)}`}>
                            {member.role}
                          </span>
                        </td>

                        {/* Skills */}
                        <td>
                          <div className="skills-wrap">
                            {member.skills.map((s) => (
                              <span key={s} className="skill-chip">{s}</span>
                            ))}
                          </div>
                        </td>

                        {/* Jira */}
                        <td>
                          {member.jira_id ? (
                            <span className="jira-badge">
                              <svg fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z" />
                              </svg>
                              {member.jira_id}
                            </span>
                          ) : (
                            <span style={{ color: "#c0dce8", fontSize: "0.8rem" }}>—</span>
                          )}
                        </td>

                        {/* Joining date */}
                        <td>
                          <p className="joining-date">
                            {member.joining_date
                              ? new Date(member.joining_date).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })
                              : "—"}
                          </p>
                        </td>

                        {/* Experience — calculated from joining_date */}
                        <td>
                          <span className={`exp-badge ${exp.cssClass}`}>
                            {exp.label}
                          </span>
                        </td>

                        {/* Remove */}
                        <td style={{ textAlign: "right" }}>
                          <button className="btn-ghost-danger" onClick={() => setConfirmDelete(member)}>
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ── Mobile Cards ── */}
            <div className="mobile-cards">
              {filtered.map((member) => {
                const exp = getExperience(member.joining_date);
                return (
                  <div key={member.id} className="mobile-card">
                    <div className="mobile-card-top">
                      <div className="mobile-card-info">
                        <div className={`avatar ${getAvatarClass(member.name)}`}>
                          {getInitials(member.name)}
                        </div>
                        <div>
                          <p className="member-name">{member.name}</p>
                          <p className="member-email">{member.email}</p>
                          <span className={`role-badge ${getRoleClass(member.role)}`}
                            style={{ marginTop: 4, display: "inline-flex" }}>
                            {member.role}
                          </span>
                          <p className="joining-date-sub" style={{ marginTop: 4 }}>
                            Joined:{" "}
                            {member.joining_date
                              ? new Date(member.joining_date).toLocaleDateString("en-US", {
                                  month: "short", day: "numeric", year: "numeric",
                                })
                              : "—"}
                          </p>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                        <button className="mobile-delete-btn" onClick={() => setConfirmDelete(member)}>
                          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                        <span className={`exp-badge ${exp.cssClass}`}>{exp.label}</span>
                      </div>
                    </div>

                    <div className="skills-wrap">
                      {member.skills.map((s) => (
                        <span key={s} className="skill-chip">{s}</span>
                      ))}
                    </div>

                    {member.jira_id && (
                      <span className="jira-badge">{member.jira_id}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Footer */}
        {!loading && filtered.length > 0 && (
          <div className="table-footer">
            <span>Showing {filtered.length} of {members.length} members</span>
            {search && (
              <button className="clear-search-btn" onClick={() => setSearch("")}>
                Clear search
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}