import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
function App() {
  const [expenses, setExpenses] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await fetch(`${API_URL}/expenses`);
      const data = await response.json();
      setExpenses(data);
    } catch (error) {
      console.log("Error fetching expenses:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
  alert("Please enter an expense title");
  return;
}

if (Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
  alert("Please enter a valid amount greater than zero");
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
        },
        body: JSON.stringify(expenseData),
      });

      if (!response.ok) {
        throw new Error("Failed to save expense");
      }

      setTitle("");
      setAmount("");
      setCategory("Food");
      setDate("");
      setEditingId(null);

      await fetchExpenses();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteExpense = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/expenses/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete expense");
      }

      await fetchExpenses();
    } catch (error) {
      alert(error.message);
    }
  };

  const editExpense = (expense) => {
    setEditingId(expense._id);
    setTitle(expense.title);
    setAmount(expense.amount);
    setCategory(expense.category);
    setDate(expense.date.split("T")[0]);
  };

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return (
    <div className="app">
      <h1>Expense Tracker</h1>
      <p>Manage your daily expenses</p>

      <div className="summary">
        <h2>Total Spent</h2>
        <h1>₹{totalSpent}</h1>
      </div>

      <h2>{editingId ? "Edit Expense" : "Add New Expense"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          required
        />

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

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">
          {editingId ? "Update Expense" : "Add Expense"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setTitle("");
              setAmount("");
              setCategory("Food");
              setDate("");
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>Your Expenses</h2>

      {expenses.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        expenses.map((expense) => (
          <div className="expense" key={expense._id}>
            <h3>{expense.title}</h3>
            <p>Category: {expense.category}</p>
            <p>Amount: ₹{expense.amount}</p>

            <button onClick={() => editExpense(expense)}>Edit</button>

            <button onClick={() => deleteExpense(expense._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;