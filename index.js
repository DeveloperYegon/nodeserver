const express = require("express");
const cors = require("cors");
const mysql = require("mysql2"); // Use mysql2 for modern features and performance

const app = express();

app.use(cors()); // Allow all origins
app.use(express.json());

// 💡 **Database Connection Configuration**
const db = mysql.createConnection({
  host: "localhost", // Your MySQL host
  user: "root", // Your MySQL username (default for XAMPP)
  password: "", // Your MySQL password (default empty for XAMPP)
  database: "nodejs_db", // The name of your database
  port: 3306 // Default MySQL port in XAMPP
});

// 💡 **Connect to the database**
db.connect(err => {
  if (err) {
    console.error("Error connecting to the database:", err);
    return;
  }
  console.log("Connected to the MySQL database!");
});

// 💡 **Updated POST route to insert data**
app.post("/submit", (req, res) => {
  const { name, email } = req.body; // Assuming the request body has 'name' and 'email'
  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  // SQL query to insert data into a 'users' table
  const sql = "INSERT INTO users (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error saving data to database" });
    }
    console.log("Data inserted successfully:", result.insertId);
    res.json({ message: "Data received and saved successfully!", id: result.insertId });
  });
});

app.get("/users", (req, res) => {
  const sql = "SELECT * FROM users";
  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error fetching data from database" });
    }
    res.json(result);
  });
});
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM users WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error deleting data from database" });
    }
    res.json({ message: "Data deleted successfully!" });
  });
});
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const sql = "UPDATE users SET name = ?, email = ? WHERE id = ?";
  db.query(sql, [name, email, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error updating data in database" });
    }
    res.json({ message: "Data updated successfully!" });
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));

module.exports = app;
