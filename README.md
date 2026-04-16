# TaskFlow — Personal Task & Productivity Tracker

A full-stack productivity app built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and **SQLite**. Track your daily tasks, plan your week, and visualize your productivity — all in one place.

---

## Screenshots

| Today View | Weekly Planner |
|---|---|
| ![Today View](screenshots/today.png) | ![Weekly View](screenshots/weekly.png) |

| Analytics Dashboard | Add Task |
|---|---|
| ![Analytics](screenshots/analytics.png) | ![Add Task](screenshots/add-task.png) |

---

## Features

- **Daily View** — See everything due today at a glance with a live progress bar
- **Weekly Planner** — Plan and manage tasks across the next 7 days
- **Analytics Dashboard** — Visual charts for completion rate, category breakdown, priority breakdown, and 7-day activity
- **Search & Filter** — Filter tasks by priority (High / Medium / Low) and category (Work / School / Personal) in real time
- **Smart Overdue Detection** — Overdue tasks are flagged automatically with visual indicators
- **Quick Date Picker** — Set due dates instantly with Today / Tomorrow / In 3 days / Next week shortcuts
- **Keyboard Shortcuts** — Press `N` to add a task, `1` `2` `3` to switch tabs, `Esc` to close modal
- **Persistent Storage** — All data stored in a local SQLite database via `better-sqlite3`
- **Fully Responsive** — Works on desktop and mobile

---

## Tech Stack

| Layer     | Technology |
|-----------|-----------|
| Framework | Next.js 16 (App Router) |
| Language  | TypeScript |
| Styling   | Tailwind CSS v4 |
| Database  | SQLite via `better-sqlite3` |
| API       | Next.js Route Handlers (REST) |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/SalimMahmoodi015/taskflow.git
cd taskflow
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── tasks/
│   │       ├── route.ts          # GET all tasks, POST new task
│   │       └── [id]/route.ts     # PUT update, DELETE task
│   ├── layout.tsx
│   └── page.tsx                  # Main app page
├── components/
│   ├── TaskCard.tsx              # Individual task card
│   ├── AddTaskModal.tsx          # New task modal with quick dates
│   ├── WeeklyView.tsx            # 7-day planner
│   ├── AnalyticsView.tsx         # Charts and stats
│   └── SearchFilter.tsx          # Search bar and filter chips
├── lib/
│   └── db.ts                     # SQLite database connection & schema
└── types/
    └── task.ts                   # TypeScript interfaces
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Fetch all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task (toggle complete, edit fields) |
| DELETE | `/api/tasks/:id` | Delete a task |

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `N` | Open new task modal |
| `1` | Switch to Today view |
| `2` | Switch to Week view |
| `3` | Switch to Analytics |
| `Esc` | Close modal |

---

## Author

**Salim Mahmoodi**  
Computer Engineering Technology Graduate · CS Student at Sheridan College  
[LinkedIn](https://linkedin.com/in/salim-mahmoodi-ba23b3231) · [GitHub](https://github.com/SalimMahmoodi015)
