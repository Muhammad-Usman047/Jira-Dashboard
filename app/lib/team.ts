import { supabase } from './supabase'
import type { TeamMember } from '../types'

export async function fetchTeamMembers(): Promise<{
  data: TeamMember[] | null
  error: string | null
}> {
  const { data, error } = await supabase
    .from('team_members')
    .select('*')
    .order('id', { ascending: true })

  if (error) return { data: null, error: error.message }
  return { data: data as TeamMember[], error: null }
}

export async function addTeamMember(member: {
  name: string
  email: string
  role: string
  skills: string[]
  joining_date: string
  jira_id: string | null
}): Promise<{
  error: string | null
  jiraError: string | null
  jiraKey: string | null
}> {
  // ── Step 1: Create Jira user first to get the key ──────────────────────────
  let jiraKey: string | null = null
  let jiraError: string | null = null

  try {
    const jiraRes  = await fetch('/api/jira', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ name: member.name, email: member.email }),
    })
    const jiraData = await jiraRes.json()

    if (jiraRes.ok) {
      jiraKey = jiraData.jira_key  // e.g. "JIRAUSER10711"
    } else {
      jiraError = jiraData.error ?? 'Jira user creation failed'
    }
  } catch (err: unknown) {
    jiraError = err instanceof Error ? err.message : 'Jira request failed'
  }

  // ── Step 2: Insert into Supabase — include jira_id if we got it ───────────
  const { error: dbError } = await supabase.from('team_members').insert([{
    ...member,
    jira_id: jiraKey ?? member.jira_id,  // save the key (e.g. JIRAUSER10711) or null
  }])

  if (dbError) return { error: dbError.message, jiraError, jiraKey }

  return { error: null, jiraError, jiraKey }
}

export async function deleteTeamMember(id: number, jira_id: string | null): Promise<{
  error: string | null
  jiraError: string | null
}> {
  // ── Step 1: Delete from Supabase ───────────────────────────────────────────
  const { error: dbError } = await supabase.from('team_members').delete().eq('id', id)
  if (dbError) return { error: dbError.message, jiraError: null }

  // ── Step 2: Delete from Jira if jira_id exists ────────────────────────────
  if (!jira_id) return { error: null, jiraError: null }

  try {
    const res  = await fetch('/api/jira-delete', {
      method:  'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ jira_key: jira_id }),
    })
    const data = await res.json()

    if (!res.ok) {
      return { error: null, jiraError: data.error ?? 'Jira delete failed' }
    }

    return { error: null, jiraError: null }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Jira delete request failed'
    return { error: null, jiraError: msg }
  }
}