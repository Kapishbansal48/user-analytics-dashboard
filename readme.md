# User Analytics Dashboard

A full-stack web analytics application that tracks visitor activity across a multi-page website and presents actionable insights through an interactive analytics dashboard.

Built as part of the **Ritz Media World Full Stack Development Assessment** using React.js, Node.js, Express.js, MongoDB, and Socket.IO.

---

## Overview

The User Analytics Dashboard collects website activity, stores visitor and session information, processes analytics, and displays the results in a centralized dashboard.

It tracks page visits, time spent on individual pages, navigation between pages, traffic entry sources, and currently connected users.

## Key Features

### Website Activity Tracking
- Automatically tracks page visits across the website.
- Generates unique visitor and session identifiers.
- Records the visitor's entry source.
- Tracks previous and current pages to understand navigation flow.
- Records page entry and exit timestamps.
- Calculates time spent on individual pages.
- Uses session storage and a configurable inactivity timeout for session management.

### Analytics Dashboard
- Total page views.
- Unique visitors.
- Total sessions.
- Average time spent on pages.
- Bounce rate based on single-page sessions.
- Most visited pages.
- Traffic source statistics.
- Page-to-page navigation statistics.
- Automatic analytics refresh every 30 seconds.
- Manual refresh functionality.

### Real-Time Active Users
- Uses Socket.IO for real-time client connections.
- Updates the active connection count when clients connect or disconnect.
- Displays the current number of connected browser sockets.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| HTTP Requests | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Real-time Communication | Socket.IO |
| Development Tools | Git, npm, VS Code |

---

## Application Architecture

The application follows a client-server architecture.

```text
                  USER
                    |
                    v
          React.js Frontend
                    |
          +---------+---------+
          |                   |
          v                   v
     Analytics API       Socket.IO
          |                   |
          v                   v
    Express.js Server   Active User Updates
          |
          v
     Analytics Controller
          |
          v
       Mongoose
          |
          v
        MongoDB
          |
          v
   Analytics Aggregation
          |
          v
    Dashboard Statistics
```

### Data Flow

1. A visitor opens a website page.
2. The React analytics tracker generates or retrieves visitor and session identifiers.
3. A page-visit event is sent to the Express backend.
4. The backend stores the activity in MongoDB.
5. When the visitor leaves the page or navigates elsewhere, a page-exit event records the exit timestamp and duration.
6. The dashboard requests aggregated analytics through the API.
7. Socket.IO independently updates the active connection count.

---

## Project Structure

```text
ritzMedia/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── analytics/
│   │   │   └── useAnalyticsTracker.js
│   │   │
│   │   ├── components/
│   │   │   ├── ActiveUsers.jsx
│   │   │   └── Navbar.jsx
│   │   │
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── socket/
│   │   │   └── socket.js
│   │   │
│   │   ├── App.jsx
│   │   └── index.css
│   │
│   ├── .env
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   └── analytics.controller.js
│   │   │
│   │   ├── models/
│   │   │   ├── Session.js
│   │   │   └── PageVisit.js
│   │   │
│   │   ├── routes/
│   │   │   └── analytics.routes.js
│   │   │
│   │   └── socket.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Getting Started

Follow these instructions to run the application locally.

### Prerequisites

Install the following before starting:

- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- npm (included with Node.js)
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ritzMedia
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/user_analytics_dashboard
CLIENT_URL=http://localhost:5173
```

Make sure MongoDB is running.

Start the backend development server:

```bash
npm run dev
```

The backend should be available at:

`http://localhost:5000`

Check the health endpoint:

`http://localhost:5000/api/health`

Expected response:

```json
{
  "success": true,
  "message": "Analytics API is running"
}
```

### 3. Frontend Setup

Open a separate terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

Open the application:

`http://localhost:5173`

---

## API Documentation

Base URL:

```text
http://localhost:5000/api
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks backend availability |
| POST | `/analytics/page-visit` | Records a page visit |
| POST | `/analytics/page-exit` | Records a page exit and duration |
| GET | `/analytics/dashboard` | Retrieves aggregated dashboard statistics |

### 1. Track Page Visit

**Endpoint:** `POST /analytics/page-visit`

Example request:

```json
{
  "visitorId": "visitor-123",
  "sessionId": "session-123",
  "page": "/products",
  "previousPage": "/about",
  "entrySource": "direct",
  "enteredAt": "2026-12-14T10:00:00.000Z"
}
```

This endpoint creates a page-visit record and updates the associated session.

### 2. Track Page Exit

**Endpoint:** `POST /analytics/page-exit`

Example request:

```json
{
  "sessionId": "session-123",
  "page": "/products",
  "exitedAt": "2026-12-14T10:00:30.000Z",
  "durationSeconds": 30
}
```

This endpoint updates the active page-visit record with its exit timestamp and duration.

### 3. Get Dashboard Analytics

**Endpoint:** `GET /analytics/dashboard`

Returns aggregated statistics, including:

- Overview metrics.
- Page-wise visit statistics.
- Navigation flow.
- Traffic source statistics.

Example response structure:

```json
{
  "success": true,
  "data": {
    "overview": {
      "totalPageViews": 100,
      "uniqueVisitors": 25,
      "totalSessions": 30,
      "bounceRate": 40,
      "averageDurationSeconds": 45
    },
    "pageStats": [],
    "navigationStats": [],
    "sourceStats": []
  }
}
```

The numbers above are illustrative, not live application data.

---

## Database Design

The application uses MongoDB with Mongoose models.

### Session Collection

Stores visitor session information.

| Field | Description |
|---|---|
| sessionId | Unique session identifier |
| visitorId | Associated visitor identifier |
| entrySource | Source through which the visitor arrived |
| entryPage | First page visited in the session |
| lastPage | Most recently visited page |
| startedAt | Session start timestamp |
| lastActivityAt | Most recent recorded activity |
| endedAt | Session end timestamp, when recorded |

### PageVisit Collection

Stores individual page-visit events.

| Field | Description |
|---|---|
| sessionId | Associated session identifier |
| visitorId | Associated visitor identifier |
| page | Current page path |
| previousPage | Previously visited page |
| entrySource | Recorded entry source |
| enteredAt | Page entry timestamp |
| exitedAt | Page exit timestamp |
| durationSeconds | Time spent on the page |

---

## Real-Time Communication

Socket.IO is used to track currently connected browser clients.

The server listens for client connections and disconnections and broadcasts the updated active connection count.

This is separate from visitor and session analytics: multiple tabs belonging to one visitor can count as multiple active connections.

---

## Testing the Application

Use the following workflow to verify the main features:

1. Start MongoDB.
2. Start the backend server.
3. Start the frontend application.
4. Open the website in a browser.
5. Navigate between Home, About, Products, Services, and Contact.
6. Verify that page visits are stored in MongoDB.
7. Verify that page exits record the duration.
8. Open the Dashboard and check the analytics.
9. Navigate through additional pages and verify automatic dashboard refresh.
10. Open another browser tab and verify the active connection count.

### Expected Results

- Page visits are recorded.
- Visitor and session identifiers are generated.
- Page durations are calculated for successfully recorded exits.
- Navigation transitions are available in dashboard analytics.
- Traffic sources are grouped.
- Dashboard metrics refresh automatically.
- Active socket connections update in real time.

---

## Environment Variables and Security

Environment variables are used to configure the application.

**Important:**
- Never commit `.env` files.
- Never upload database credentials or secrets to GitHub.
- Add `.env` and `node_modules` to `.gitignore`.
- Use environment variables for production API and Socket.IO URLs.

---

## Future Enhancements

Potential improvements include:

- Date-range and time-period filters.
- Interactive analytics charts.
- Export reports as CSV.
- Improved abandoned-session detection.
- More reliable page-exit tracking using browser lifecycle APIs.
- Unique active visitor tracking across multiple tabs.
- Authentication and role-based dashboard access.

---

## Author

**Kapish Bansal**

Full Stack Developer

Built with React.js, Node.js, Express.js, MongoDB, and Socket.IO.

---

## License

This project was developed as part of a technical assessment.