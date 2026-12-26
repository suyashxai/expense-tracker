# MERN Expense Tracker

A full-stack Expense Tracker application developed using the MERN stack. This application allows users to manage their daily expenses through a simple and user-friendly interface. Users can register, log in, add, view, edit, and delete expenses while keeping track of their total spending.

## Live Application

**Frontend:** [Expense Tracker](https://expense-tracker-pi-taupe-39.vercel.app/)

**Backend API:** https://expense-tracker-ci30.onrender.com

**GitHub Repository:** [suyashxai/expense-tracker](https://github.com/suyashxai/expense-tracker)

---

## Features

- User registration and login.
- Password hashing for secure password storage.
- JWT-based authentication and authorization.
- Add new expenses with title, amount, category, and date.
- View all recorded expenses.
- Edit existing expense details.
- Delete expenses.
- Calculate total expenses.
- Display monthly spending and transaction information.
- Store user-specific expense records in MongoDB Atlas.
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
- **JWT (jsonwebtoken)** – User authentication and authorization.
- **bcryptjs** – Password hashing.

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
- It initially highlighted unauthenticated API endpoints, permissive CORS, hard-coded localhost URLs, and file-name casing issues.
- I subsequently implemented JWT authentication and user-specific expense access.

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
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── expenseController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Expense.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── expenseRoutes.js
│   │
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   └── package.json
│
├── screenshots/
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

### 2. Install Dependencies

From the project root:

```bash
npm install
```

### 3. Setup Backend

Create a `.env` file inside the `backend` folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173
PORT=5000
```

Replace the MongoDB connection string and JWT secret with your own values.

Never commit your actual `.env` file to GitHub.

Start the backend from the project root:

```bash
npm start
```

Backend runs locally at:

```text
http://localhost:5000
```

### 4. Setup Frontend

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

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Login an existing user |

### Expenses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/expenses` | Get logged-in user's expenses |
| POST | `/expenses` | Add a new expense |
| PUT | `/expenses/:id` | Update an existing expense |
| DELETE | `/expenses/:id` | Delete an expense |

Expense endpoints require a valid JWT authentication token.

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
- `201` – Resource created successfully.
- `400` – Invalid request or validation error.
- `401` – Unauthorized request.
- `404` – Resource not found.
- `409` – Conflict, such as an already registered email.
- `500` – Server error.

---

## Application Screenshots

## Application Screenshots

### 1. Login Page
![Login Page](screenshots/login%20page.jpeg)

### 2. Sign Up Page
![Sign Up Page](screenshots/sign%20up%20page.jpeg)

### 3. Dashboard
![Dashboard](screenshots/dashboard.jpeg)

### 4. Add Expense
![Add Expense](screenshots/add%20expense.jpeg)

### 5. Edit Expense
![Edit Expense](screenshots/edit%20expense.jpeg)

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

- Improve frontend and backend validation.
- Add better loading indicators and error messages.
- Implement automated testing.
- Add expense filtering and sorting.
- Introduce monthly expense reports and visual analytics.

---

## Conclusion

This project helped me understand full-stack web development using the MERN stack. I gained practical experience in building REST APIs, implementing user authentication, connecting frontend and backend applications, managing data with MongoDB Atlas, testing application functionality, and deploying a full-stack application using cloud platforms.
