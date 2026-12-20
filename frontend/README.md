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

## Tech Stack

### Frontend
- React.js – Building the user interface.
- Vite – Frontend development and build tool.
- CSS – Styling and responsive layout.

### Backend
- Node.js – JavaScript runtime.
- Express.js – Creating REST APIs.

### Database
- MongoDB Atlas – Cloud database.
- Mongoose – Managing MongoDB data and schemas.

### Development Tools
- Visual Studio Code – Code editor.
- Code0 – AI-powered coding assistant.
- Thunder Client – API testing.
- Git and GitHub – Version control and project hosting.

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
│   ├── dashboard.webp
│   ├── expense-list.webp
│   └── edit-expense.webp
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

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
```

Start the backend:

```bash
node server.js
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use the application.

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

- `200` – Successful request
- `201` – Expense created
- `400` – Invalid request or validation error
- `404` – Expense not found
- `500` – Server error


## Application Screenshots

### Expense Tracker Dashboard
![Dashboard](screenshots/dashboard.jpeg)

### Expense List
![Expense List](screenshots/expense-list.jpeg)

### Edit Expense
![Edit Expense](screenshots/edit-expense.jpeg)


## Live Demo

The Expense Tracker application is deployed and accessible online.

**Live Application:** [Open Expense Tracker](https://expense-tracker-pi-taupe-39.vercel.app/)

**GitHub Repository:** https://github.com/suyashxai/expense-tracker

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
