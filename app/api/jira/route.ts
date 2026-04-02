import { NextRequest, NextResponse } from 'next/server'

const JIRA_BASE_URL = process.env.JIRA_BASE_URL!
const JIRA_PAT      = process.env.JIRA_PAT!

export async function POST(req: NextRequest) {
  try {
    const { name, email } = await req.json()

    if (!name || !email) {
      return NextResponse.json({ error: 'name and email are required' }, { status: 400 })
    }

    const res = await fetch(`${JIRA_BASE_URL}/rest/api/2/user`, {
      method: 'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${JIRA_PAT}`,
      },
      body: JSON.stringify({
        name:         name,      // ← username = name from form
        emailAddress: email,
        displayName:  name,
        password:     name,      // ← password = same name
        notification: false,
      }),
    })

    if (res.status === 201) {
      const data = await res.json()
      return NextResponse.json({
        success:  true,
        jira_key: data.key,
        message:  `Jira user created: ${data.key}`,
      })
    }

    const errBody = await res.json().catch(() => ({}))
    console.error('Jira create error:', JSON.stringify(errBody, null, 2))

    const errMsg =
      errBody?.errorMessages?.[0] ??
      errBody?.errors?.username ??
      errBody?.errors?.emailAddress ??
      `Jira returned status ${res.status}`

    return NextResponse.json({ error: errMsg }, { status: res.status })

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}