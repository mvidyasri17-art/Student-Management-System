require("dotenv").config();

const express = require("express");
const db = require("./db");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Test API
app.get("/", (req, res) => {
	res.send("Student Management API is running!");
});

// 1. GET - Get all students
app.get("/students", (req, res) => {
	const sql = "SELECT * FROM students";

	db.query(sql, (err, results) => {
		if (err) {
			return res.status(500).json({ error: err.message });
		}

		res.json(results);
	});
});

// Get student by ID
app.get("/students/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "SELECT * FROM students WHERE id = ?",
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json(err);
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.json(results[0]);
        }
    );
});

// Get student by ID
app.get("/students/:id", (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT * FROM students WHERE id = ?",
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json(err);
            }

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.json(results[0]);
        }
    );
});

// 2. POST - Register a student
app.post("/students", (req, res) => {
	const { name, email, age, course } = req.body;

	const sql = "INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)";

	db.query(sql, [name, email, age, course], (err, result) => {
		if (err) {
			return res.status(500).json({ error: err.message });
		}

		res.status(201).json({
			message: "Student registered successfully!",
			id: result.insertId
		});
	});
});

// 3. PUT - Update a student
app.put("/students/:id", (req, res) => {
	const { name, email, age, course } = req.body;
	const id = req.params.id;

	const sql = "UPDATE students SET name=?, email=?, age=?, course=? WHERE id=?";

	db.query(sql, [name, email, age, course, id], (err, result) => {
		if (err) {
			return res.status(500).json({ error: err.message });
		}

		// Check whether student exists
		db.query("SELECT id FROM students WHERE id=?", [id], (err, rows) => {
			if (err) {
				return res.status(500).json({ error: err.message });
			}

			if (rows.length === 0) {
				return res.status(404).json({
					message: "Student not found"
				});
			}

			res.json({
				message: "Student updated successfully!"
			});
		});
	});
});

// 4. DELETE - Delete a student
app.delete("/students/:id", (req, res) => {
	const id = req.params.id;

	const sql = "DELETE FROM students WHERE id=?";

	db.query(sql, [id], (err, result) => {
		if (err) {
			return res.status(500).json({ error: err.message });
		}

		if (result.affectedRows === 0) {
			return res.status(404).json({
				message: "Student not found"
			});
		}

		res.json({
			message: "Student deleted successfully!"
		});
	});
});

// Start server
app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
