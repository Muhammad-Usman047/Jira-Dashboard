export type TeamMember = {
  id: number
  name: string
  email: string
  role: string
  skills: string[]
  jira_id: string | null
  joining_date: string
}