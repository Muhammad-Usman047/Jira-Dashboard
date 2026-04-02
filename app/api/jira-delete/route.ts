import { NextRequest, NextResponse } from 'next/server'

const JIRA_BASE_URL = process.env.JIRA_BASE_URL!
const JIRA_PAT      = process.env.JIRA_PAT!

export async function DELETE(req: NextRequest) {
  try {
    const { jira_key } = await req.json()

    if (!jira_key) {
      return NextResponse.json({ error: 'jira_key is required' }, { status: 400 })
    }

    // Jira Server: DELETE /rest/api/2/user?key=JIRAUSER10711
    const res = await fetch(
      `${JIRA_BASE_URL}/rest/api/2/user?key=${encodeURIComponent(jira_key)}`,
      {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${JIRA_PAT}`,
        },
      }
    )

    // Jira returns 204 No Content on successful delete
    if (res.status === 204) {
      return NextResponse.json({ success: true, message: `Jira user ${jira_key} deleted.` })
    }

    const errBody = await res.json().catch(() => ({}))
    console.error('Jira delete error:', JSON.stringify(errBody, null, 2))

    const errMsg =
      errBody?.errorMessages?.[0] ??
      `Jira returned status ${res.status}`

    return NextResponse.json({ error: errMsg }, { status: res.status })

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}