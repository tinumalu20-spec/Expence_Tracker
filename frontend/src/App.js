import React, { useEffect, useState } from "react"; // Import React and hooks for state + lifecycle
import axios from "axios"; // Import axios for HTTP API requests
import "./App.css"; // Import component styles

function App() { // Main functional component
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Tracks login status
  const [loginEmail, setLoginEmail] = useState(""); // Stores login email input
  const [loginPassword, setLoginPassword] = useState(""); // Stores login password input
  const [loginError, setLoginError] = useState(""); // Stores login validation error message

  const [expenses, setExpenses] = useState([]); // Stores all expense records fetched from backend
  const [title, setTitle] = useState(""); // Stores new expense title input
  const [amount, setAmount] = useState(""); // Stores new expense amount input
  const [category, setCategory] = useState("Food"); // Stores selected category for new expense
  const [filter, setFilter] = useState("All"); // Stores selected filter category for list view

  const fetchExpenses = () => { // Function to load expenses from backend API
    axios // Start HTTP request chain
      .get("http://127.0.0.1:8000/api/expenses/") // Send GET request to fetch all expenses
      .then((res) => setExpenses(res.data)) // Save returned data into expenses state
      .catch((err) => console.log(err)); // Log error if request fails
  }; // End fetchExpenses function

  useEffect(() => { // Run side effect when dependencies change
    if (isAuthenticated) { // Fetch data only after user logs in
      fetchExpenses(); // Call API fetch function
    } // End condition block
  }, [isAuthenticated]); // Re-run effect when login status changes

  const addExpense = () => { // Function to create a new expense
    if (!title || !amount) { // Validate required fields
      alert("Please enter title and amount"); // Show validation message
      return; // Stop execution if fields are missing
    } // End validation block

    axios // Start POST request chain
      .post("http://127.0.0.1:8000/api/expenses/", { // Send new expense data to API
        title, // Include expense title
        amount, // Include expense amount
        category, // Include selected category
      }) // End request payload
      .then(() => { // Execute after successful creation
        setTitle(""); // Clear title input
        setAmount(""); // Clear amount input
        setCategory("Food"); // Reset category dropdown
        fetchExpenses(); // Refresh expense list from backend
      }); // End success handler
  }; // End addExpense function

  const deleteExpense = (id) => { // Function to delete a specific expense by id
    axios // Start DELETE request chain
      .delete(`http://127.0.0.1:8000/api/expenses/${id}/`) // Send delete request for selected record
      .then(() => fetchExpenses()); // Refresh list after deletion
  }; // End deleteExpense function

  const totalAmount = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0); // Calculate grand total from all expenses

  const filteredExpenses = // Build list based on selected category filter
    filter === "All" // Check if filter is set to all categories
      ? expenses // If yes, return all expenses
      : expenses.filter((exp) => exp.category === filter); // Otherwise return only matching category

  const categoryTotals = expenses.reduce((acc, exp) => { // Group and sum expenses by category
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount); // Add each amount under its category key
    return acc; // Return accumulator for next iteration
  }, {}); // Start with empty object

  const monthlySummary = expenses.reduce((acc, exp) => { // Group and sum expenses by month
    const month = new Date(exp.date).toLocaleString("default", { // Convert expense date into readable month-year text
      month: "long", // Display full month name
      year: "numeric", // Display full year number
    }); // End date formatting

    acc[month] = (acc[month] || 0) + Number(exp.amount); // Add amount to corresponding month total
    return acc; // Return accumulator for next iteration
  }, {}); // Start with empty object

  const handleLogin = (e) => { // Handle login form submit
    e.preventDefault(); // Prevent full page reload on form submit

    if (!loginEmail || !loginPassword) { // Validate login inputs
      setLoginError("Enter both email and password."); // Set error if any field is empty
      return; // Stop login flow on validation failure
    } // End validation block

    setLoginError(""); // Clear previous error
    setIsAuthenticated(true); // Mark user as logged in
  }; // End handleLogin function

  const handleLogout = () => { // Handle logout action
    setIsAuthenticated(false); // Mark user as logged out
    setLoginEmail(""); // Clear login email field
    setLoginPassword(""); // Clear login password field
  }; // End handleLogout function

  if (!isAuthenticated) { // If user is not logged in, show login screen
    return ( // Return login UI
      <div className="auth-page"> {/* Full-page wrapper for login layout */}
        <div className="auth-card"> {/* Login card container */}
          <h1>Welcome Back</h1> {/* Login page heading */}
          <p className="auth-subtitle">Sign in to access your expense dashboard.</p> {/* Short login description */}

          <form onSubmit={handleLogin} className="auth-form"> {/* Login form with submit handler */}
            <input // Email input field
              type="email" // Browser-level email validation
              placeholder="Email" // Input hint text
              value={loginEmail} // Bind value to loginEmail state
              onChange={(e) => setLoginEmail(e.target.value)} // Update state on typing
            />

            <input // Password input field
              type="password" // Hide typed characters
              placeholder="Password" // Input hint text
              value={loginPassword} // Bind value to loginPassword state
              onChange={(e) => setLoginPassword(e.target.value)} // Update state on typing
            />

            {loginError && <p className="auth-error">{loginError}</p>} {/* Conditionally show error message */}

            <button type="submit" className="login-btn"> {/* Submit login form */}
              Login {/* Button text */}
            </button>
          </form>
        </div>
      </div>
    ); // End login return
  } // End unauthenticated block

  return ( // Return dashboard UI when user is authenticated
    <div className="container"> {/* Main dashboard container */}
      <div className="header-row"> {/* Header row with title and logout button */}
        <h2>Expense Dashboard</h2> {/* Dashboard heading */}
        <button className="logout-btn" onClick={handleLogout}> {/* Logout button */}
          Logout {/* Button text */}
        </button>
      </div>

      <h3 className="total">Total: Rs {totalAmount.toLocaleString()}</h3> {/* Display overall amount total */}

      <div className="input-group"> {/* Inputs row for adding a new expense */}
        <input // Expense title input
          placeholder="Title" // Input hint text
          value={title} // Bind value to title state
          onChange={(e) => setTitle(e.target.value)} // Update title state on typing
        />

        <input // Expense amount input
          placeholder="Amount" // Input hint text
          type="number" // Numeric input type
          value={amount} // Bind value to amount state
          onChange={(e) => setAmount(e.target.value)} // Update amount state on typing
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}> {/* Category dropdown */}
          <option value="Food">Food</option> {/* Food option */}
          <option value="Transport">Transport</option> {/* Transport option */}
          <option value="Bills">Bills</option> {/* Bills option */}
          <option value="Shopping">Shopping</option> {/* Shopping option */}
          <option value="Other">Other</option> {/* Other option */}
        </select>

        <button className="add-btn" onClick={addExpense}> {/* Add expense action button */}
          Add {/* Button text */}
        </button>
      </div>

      <div style={{ marginBottom: "20px" }}> {/* Filter section with bottom spacing */}
        <label>Filter by Category: </label> {/* Filter label */}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}> {/* Filter dropdown */}
          <option value="All">All</option> {/* Show all categories */}
          <option value="Food">Food</option> {/* Food filter */}
          <option value="Transport">Transport</option> {/* Transport filter */}
          <option value="Bills">Bills</option> {/* Bills filter */}
          <option value="Shopping">Shopping</option> {/* Shopping filter */}
          <option value="Other">Other</option> {/* Other filter */}
        </select>
      </div>

      <ul> {/* Expense list wrapper */}
        {filteredExpenses.map((exp) => ( // Loop through filtered expenses
          <li key={exp.id}> {/* Unique list item for each expense */}
            <span> {/* Expense text container */}
              {exp.title} - Rs {exp.amount} ({exp.category}) {/* Expense display text */}
            </span>
            <button className="delete-btn" onClick={() => deleteExpense(exp.id)}> {/* Delete expense button */}
              Delete {/* Button text */}
            </button>
          </li>
        ))}
      </ul>

      <h3>Category Summary</h3> {/* Category summary section title */}
      {Object.entries(categoryTotals).map(([cat, total]) => ( // Loop over category totals
        <p key={cat}> {/* Display each category summary line */}
          {cat}: Rs {total.toLocaleString()} {/* Category total text */}
        </p>
      ))}

      <h3>Monthly Summary</h3> {/* Monthly summary section title */}
      {Object.entries(monthlySummary).map(([month, total]) => ( // Loop over monthly totals
        <p key={month}> {/* Display each month summary line */}
          {month}: Rs {total.toLocaleString()} {/* Month total text */}
        </p>
      ))}
    </div>
  ); // End dashboard return
} // End App component

export default App; // Export component for use in app entry
