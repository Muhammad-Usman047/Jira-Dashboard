'use client'

import { useState } from 'react'
import { Field } from './Field'
import { addTeamMember } from '../lib/team'
import { ROLES } from '@/app/roles'

type TeamFormProps = {
  onSuccess: (name: string, jiraKey: string | null) => void
  onError:   (msg: string) => void
  onJiraError: (msg: string) => void
  onRefresh: () => void
}

export function TeamForm({ onSuccess, onError, onJiraError, onRefresh }: TeamFormProps) {
  const [name,         setName]         = useState('')
  const [email,        setEmail]        = useState('')
  const [role,         setRole]         = useState('')
  const [skills,       setSkills]       = useState('')
  const [joiningDate,  setJoiningDate]  = useState('')
  const [submitting,   setSubmitting]   = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const { error, jiraError, jiraKey } = await addTeamMember({
      name,
      email,
      role,
      skills:       skills.split(',').map(s => s.trim()).filter(Boolean),
      joining_date: joiningDate,
      jira_id:      null, // Jira key gets stored separately if needed
    })

    if (error) {
      onError('Error adding member: ' + error)
    } else {
      if (jiraError) onJiraError(`⚠️ Saved to DB but Jira failed: ${jiraError}`)
      onSuccess(name, jiraKey)
      setName(''); setEmail(''); setRole(''); setSkills(''); setJoiningDate('')
      onRefresh()
    }

    setSubmitting(false)
  }

  return (
    <div className="card">
      <div className="section-header">
        <div className="section-icon">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <span className="section-title">Add New Member</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <Field label="Full Name"    placeholder="Jane Smith"          value={name}        onChange={setName}        required />
          <Field label="Email"        placeholder="jane@company.com"    value={email}       onChange={setEmail}       required />

          {/* ── Role Dropdown ── */}
          <div className="field">
            <label className="field-label">Role <span>*</span></label>
            <select
              className="field-select"
              value={role}
              onChange={e => setRole(e.target.value)}
              required
            >
              <option value="" disabled>Select a role…</option>
              {ROLES.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* ── Joining Date ── */}
          <div className="field">
            <label className="field-label">Joining Date <span>*</span></label>
            <input
              type="date"
              className="field-date"
              value={joiningDate}
              onChange={e => setJoiningDate(e.target.value)}
              required
            />
          </div>

          <Field label="Skills" placeholder="React, TypeScript" value={skills} onChange={setSkills} required hint="Separate with commas" />
        </div>

        <div className="form-footer">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? (
              <>
                <svg className="spin" fill="none" viewBox="0 0 24 24" style={{ width: 16, height: 16 }}>
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" style={{ opacity: 0.25 }} />
                  <path fill="currentColor" style={{ opacity: 0.75 }} d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Adding…
              </>
            ) : (
              <>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Member
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}