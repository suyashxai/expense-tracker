import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  // Authentication
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [isSignup, setIsSignup] = useState(false);
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");

  // Show or hide password
  const [showPassword, setShowPassword] = useState(false);

  // Expense states
  const [expenses, setExpenses] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Signup and Login
  const handleAuth = async (e) => {
    e.preventDefault();

    try {
      const endpoint = isSignup ? "/auth/signup" : "/auth/login";

      const body = isSignup
        ? {
            name: authName,
            email: authEmail,
            password: authPassword,
          }
        : {
            email: authEmail,
            password: authPassword,
          };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);

      setAuthName("");
      setAuthEmail("");
      setAuthPassword("");
      setShowPassword(false);

    } catch (error) {
      alert(error.message);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken("");
    setUser(null);
    setExpenses([]);
    setShowForm(false);
    setShowPassword(false);
  };

  // Fetch expenses
  const fetchExpenses = async () => {
    try {
      const response = await fetch(`${API_URL}/expenses`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        handleLogout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch expenses");
      }

      setExpenses(data);

    } catch (error) {
      console.log("Error fetching expenses:", error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchExpenses();
    }
  }, [token]);

  // Reset form
  const resetForm = () => {
    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate("");
    setEditingId(null);
    setShowForm(false);
  };

  // Add and Update expense
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter an expense title");
      return;
    }

    if (Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
      alert("Please enter a valid amount");
      return;
    }

    try {
      const expenseData = {
        title,
        amount: Number(amount),
        category,
        date,
      };

      const url = editingId
        ? `${API_URL}/expenses/${editingId}`
        : `${API_URL}/expenses`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(expenseData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save expense");
      }

      resetForm();
      await fetchExpenses();

    } catch (error) {
      alert(error.message);
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/expenses/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete expense");
      }

      await fetchExpenses();

    } catch (error) {
      alert(error.message);
    }
  };

  // Edit expense
  const editExpense = (expense) => {
    setEditingId(expense._id);
    setTitle(expense.title);
    setAmount(expense.amount);
    setCategory(expense.category);
    setDate(expense.date.split("T")[0]);
    setShowForm(true);
  };

  // Dashboard calculations
  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlySpent = expenses
    .filter((expense) => {
      const expenseDate = new Date(expense.date);

      return (
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      );
    })
    .reduce((total, expense) => total + expense.amount, 0);

  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  // Login and Signup page
  if (!token) {
    return (
      <div className="auth-page">
        <div className="auth-card">

          <h1>Expense Tracker</h1>
          <p>Manage your money with ease.</p>

          <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>

          <form onSubmit={handleAuth}>

            {isSignup && (
              <input
                type="text"
                placeholder="Full Name"
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Email Address"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              required
            />

            {/* Password field with Show/Hide button */}
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                minLength="8"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button type="submit" className="primary-btn">
              {isSignup ? "Create Account" : "Login"}
            </button>

          </form>

          <p>
            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              className="text-btn"
              onClick={() => {
                setIsSignup(!isSignup);
                setShowPassword(false);
                setAuthPassword("");
              }}
            >
              {isSignup ? "Login" : "Sign Up"}
            </button>
          </p>

        </div>
      </div>
    );
  }

  // Main dashboard
  return (
    <div className="dashboard">

      <header className="top-header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Welcome back, {user?.name}!</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main>

        <div className="section-heading">
          <div>
            <h2>Expense Overview</h2>
            <p>Here's where your money is going.</p>
          </div>

          <button
            className="primary-btn add-btn"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            + Add Expense
          </button>
        </div>

        {/* Summary cards */}
        <section className="summary-grid">

          <div className="summary-card">
            <div className="card-icon">₹</div>
            <p>Total Spend</p>
            <h2>₹{totalSpent.toFixed(2)}</h2>
          </div>

          <div className="summary-card">
            <div className="card-icon">↗</div>
            <p>This Month</p>
            <h2>₹{monthlySpent.toFixed(2)}</h2>
          </div>

          <div className="summary-card">
            <div className="card-icon">▤</div>
            <p>Total Transactions</p>
            <h2>{expenses.length}</h2>
          </div>

        </section>

        {/* Transactions */}
        <section className="transactions-section">

          <div className="transactions-header">
            <h2>Recent Transactions</h2>
            <span>{expenses.length} transactions</span>
          </div>

          {sortedExpenses.length === 0 ? (
            <p className="empty-message">
              No expenses yet. Add your first expense!
            </p>
          ) : (
            sortedExpenses.map((expense) => (

              <div className="transaction-row" key={expense._id}>

                <div className="transaction-info">

                  <div className={`category-icon ${expense.category.toLowerCase()}`}>
                    {expense.category === "Food" && "🍽"}
                    {expense.category === "Travel" && "✈"}
                    {expense.category === "Shopping" && "🛍"}
                    {expense.category === "Bills" && "▤"}
                    {expense.category === "Other" && "•"}
                  </div>

                  <div>
                    <h3>{expense.title}</h3>
                    <p>
                      {expense.category} ·{" "}
                      {new Date(expense.date).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                </div>

                <div className="transaction-actions">

                  <h3>₹{Number(expense.amount).toFixed(2)}</h3>

                  <div>
                    <button onClick={() => editExpense(expense)}>
                      Edit
                    </button>

                    <button onClick={() => deleteExpense(expense._id)}>
                      Delete
                    </button>
                  </div>

                </div>

              </div>

            ))
          )}

        </section>

      </main>

      {/* Add and Edit popup */}
      {showForm && (
        <div className="modal-overlay">

          <div className="expense-modal">

            <div className="modal-header">
              <h2>{editingId ? "Edit Expense" : "Add Expense"}</h2>

              <button className="close-btn" onClick={resetForm}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Expense Title</label>
              <input
                type="text"
                placeholder="Enter expense title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0.01"
                step="0.01"
                required
              />

              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills</option>
                <option value="Other">Other</option>
              </select>

              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              <button type="submit" className="primary-btn">
                {editingId ? "Update Expense" : "Save Expense"}
              </button>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default App;