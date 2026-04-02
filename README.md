Jira Dashboard

A simple and efficient dashboard application built with Next.js to manage users both locally in a Supabase database and remotely in Jira.

Features
Add users to a Supabase database
Sync users automatically with Jira via API
Modern React-based UI with Next.js
Clean and modular component architecture
Secure environment variable management with .env.local

Tech Stack
Frontend: Next.js (React framework)
Database: Supabase (PostgreSQL backend with real-time features)
API: Jira REST API integration
Styling: CSS Modules and global CSS
Language: TypeScript
Getting Started

Prerequisites
Node.js (v16 or higher recommended)
A Supabase project with API keys
Jira API access credentials

Git Installation
Clone this repository:
git clone https://github.com/Muhammad-Usman047/Jira-Dashboard.git
cd Jira-Dashboard
Install dependencies:
npm install

Create a .env.local file at the root with:
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
JIRA_BASE_URL=your-jira-instance-url
JIRA_PAT=your-jira-api-token
JIRA_ADMIN_EMAIL=

Run the development server:
npm run dev

Open http://localhost:3000
 to see the app.

Project Structure
/app — contains pages and React components
/app/api — API routes for Jira integration and database operations
/app/components — reusable UI components like forms and tables
/app/lib — utility functions and Supabase client setup
/public — static assets
.env.local — environment variables (not committed to Git)
Usage
Use the dashboard UI to add users
Users are saved in Supabase and simultaneously pushed to Jira
Manage users via the intuitive interface
Contributing

Contributions are welcome! Please fork the repo and open a pull request.

License

This project is licensed under the MIT License.

Contact

Created by Muhammad Usman
GitHub: Muhammad-Usman047
