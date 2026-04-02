import type { TeamMember } from '../types'

type ConfirmModalProps = {
  member: TeamMember
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmModal({ member, onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="modal-icon-wrap">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <div>
            <p className="modal-title">Remove Member</p>
            <p className="modal-subtitle">This cannot be undone.</p>
          </div>
        </div>
        <p className="modal-body">
          Are you sure you want to remove <strong>{member.name}</strong> from the team?
        </p>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button className="btn-danger" onClick={onConfirm}>Remove</button>
        </div>
      </div>
    </div>
  )
}