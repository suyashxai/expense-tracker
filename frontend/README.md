# MERN Expense Tracker

A full-stack Expense Tracker application developed using the MERN stack. This application allows users to manage their daily expenses through a simple and user-friendly interface. Users can add, view, edit, and delete expenses while keeping track of their total spending.

## Live Application

**Frontend:** [Expense Tracker](https://expense-tracker-pi-taupe-39.vercel.app/)

**Backend API:** https://expense-tracker-ci30.onrender.com

**GitHub Repository:** [suyashxai/expense-tracker](https://github.com/suyashxai/expense-tracker)

---

## Features

- Add new expenses with title, amount, category, and date.
- View all recorded expenses.
- Edit existing expense details.
- Delete expenses.
- Calculate total expenses.
- Store expense records in a cloud database.
- Responsive and user-friendly interface.
- REST API integration between frontend and backend.

## Tech Stack

### Frontend
- **React.js** – Building the user interface.
- **Vite** – Frontend development and build tool.
- **CSS** – Styling and responsive layout.

### Backend
- **Node.js** – JavaScript runtime environment.
- **Express.js** – Creating backend REST APIs.

### Database
- **MongoDB Atlas** – Cloud-hosted database.
- **Mongoose** – Managing MongoDB data and schemas.

### Development Tools
- Visual Studio Code – Code editor.
- Code0 – AI-powered coding assistant.
- Thunder Client – API testing.
- Git and GitHub – Version control and project hosting.

### Deployment Platforms
- Vercel – Frontend deployment.
- Render – Backend deployment.
- MongoDB Atlas – Cloud database hosting.

---

## Code0 AI Development Activities

I used the Code0 VS Code extension to review and analyse my Expense Tracker application during development.

### 1. MERN Application Structure Review
- Asked Code0 to review the overall project structure and CRUD workflow.
- It analysed the React frontend, Express server, expense controller, model, and routes.
- This helped me understand how different parts of the MERN application work together.

### 2. Validation and Error Handling Review
- Asked Code0 to assess frontend and backend validation.
- It identified inconsistent title validation, generic error messages, and missing handling for failed API responses.
- I reviewed these findings to understand possible improvements.

### 3. Security and Reliability Review
- Asked Code0 to identify potential security and deployment concerns.
- It highlighted unauthenticated API endpoints, permissive CORS, hard-coded localhost URLs, and file-name casing issues.

### 4. Production Build and Code Checks
- Used Code0 to review available project checks.
- The frontend production build passed.
- Backend JavaScript syntax checks passed.
- ESLint reported an issue involving `fetchExpenses` being referenced before its declaration.
- The root test script was identified as a placeholder.

### 5. Improvement Recommendations
- Code0 suggested improving validation, API error handling, loading states, authentication, deployment configuration, and automated testing.
- I reviewed these suggestions and identified areas for future improvement.

### My Experience Using Code0

Code0 helped me analyse my application and identify potential problems that I might have overlooked. It provided suggestions rather than directly modifying my source code. I reviewed its findings and used them to better understand code quality, security, reliability, and deployment requirements.

---

## Project Structure

```text
expense-tracker/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── expenseController.js
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── .gitignore
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── screenshots/
│   ├── dashboard.jpeg
│   ├── expense-list.jpeg
│   └── edit-expense.jpeg
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/suyashxai/expense-tracker.git

cd expense-tracker
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the MongoDB connection string with your own database connection string. Never commit your actual `.env` file to GitHub.

Start the backend:

```bash
node server.js
```

Backend runs locally at:

```text
http://localhost:5000
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs locally at:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use the application.

---

## API Endpoints

The backend provides REST API endpoints to manage expenses.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/expenses` | Get all expenses |
| POST | `/expenses` | Add a new expense |
| PUT | `/expenses/:id` | Update an existing expense |
| DELETE | `/expenses/:id` | Delete an expense |

### Expense Data Format

Example JSON for adding an expense:

```json
{
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "date": "2026-12-19"
}
```

### Available Categories

- Food
- Travel
- Shopping
- Bills
- Other

### Response Handling

The API uses HTTP status codes to indicate success or failure, including:

- `200` – Successful request.
- `201` – Expense created.
- `400` – Invalid request or validation error.
- `404` – Expense not found.
- `500` – Server error.

---

## Application Screenshots

### Expense Tracker Dashboard

![Dashboard](screenshots/dashboard.jpeg)

### Expense List

![Expense List](screenshots/expense-list.jpeg)

### Edit Expense

![Edit Expense](screenshots/edit-expense.jpeg)

---

## Deployment

The application is deployed using cloud platforms.

| Component | Platform | Status |
|---|---|---|
| Frontend | Vercel | Deployed |
| Backend | Render | Deployed |
| Database | MongoDB Atlas | Connected |

### Live Demo

**Live Application:** [Open Expense Tracker](https://expense-tracker-pi-taupe-39.vercel.app/)

**Backend API:** https://expense-tracker-ci30.onrender.com

**GitHub Repository:** [View Source Code](https://github.com/suyashxai/expense-tracker)

---

## Future Improvements

- Implement user authentication and authorization.
- Improve frontend and backend validation.
- Add better loading indicators and error messages.
- Implement automated testing.
- Add expense filtering and sorting.
- Introduce monthly expense reports and visual analytics.

---

## Conclusion

This project helped me understand full-stack web development using the MERN stack. I gained practical experience in building REST APIs, connecting frontend and backend applications, managing data with MongoDB Atlas, testing application functionality, and deploying a full-stack application using cloud platforms.
