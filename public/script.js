const API_URL = "/students";

document.addEventListener("DOMContentLoaded", () => {
	const form = document.getElementById("studentForm");
	const studentList = document.getElementById("studentList");

	if (!form || !studentList) {
		console.error("Form or student list not found!");
		return;
	}

	// Load all student records
	async function loadStudents() {
		try {
			const response = await fetch(API_URL);

			if (!response.ok) {
				throw new Error("Unable to load students");
			}

			const students = await response.json();
			studentList.innerHTML = "";

			students.forEach(student => {
				const row = document.createElement("tr");

				[student.id, student.name, student.email,
				 student.age, student.course].forEach(value => {
					const cell = document.createElement("td");
					cell.textContent = value ?? "";
					row.appendChild(cell);
				});

				// Actions column
				const actionCell = document.createElement("td");

				const editButton = document.createElement("button");
				editButton.textContent = "Edit";
				editButton.type = "button";
				editButton.dataset.action = "edit";
				editButton.dataset.id = student.id;

				const deleteButton = document.createElement("button");
				deleteButton.textContent = "Delete";
				deleteButton.type = "button";
				deleteButton.dataset.action = "delete";
				deleteButton.dataset.id = student.id;

				actionCell.append(editButton, deleteButton);
				row.appendChild(actionCell);

				studentList.appendChild(row);
			});

		} catch (error) {
			console.error("Loading error:", error);
			alert("Could not load student records.");
		}
	}

	// Add student
	form.addEventListener("submit", async (event) => {
		event.preventDefault();

		const student = {
			name: form.querySelector('[name="name"]').value.trim(),
			email: form.querySelector('[name="email"]').value.trim(),
			age: Number(form.querySelector('[name="age"]').value),
			course: form.querySelector('[name="course"]').value.trim()
		};

		if (!student.name || !student.email ||
			!student.course || !Number.isInteger(student.age) ||
			student.age < 1) {
			alert("Please enter valid student details.");
			return;
		}

		try {
			const response = await fetch(API_URL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(student)
			});

			const result = await response.json();

			if (!response.ok) {
				throw new Error(result.message || result.error || "Add failed");
			}

			alert("Student added successfully!");
			form.reset();
			await loadStudents();

		} catch (error) {
			console.error(error);
			alert("Error adding student: " + error.message);
		}
	});

	// Edit and Delete buttons
	studentList.addEventListener("click", async (event) => {
		const button = event.target.closest("button[data-action]");

		if (!button) return;

		const id = button.dataset.id;
		const action = button.dataset.action;

		// Edit student
		if (action === "edit") {
			const row = button.closest("tr");
			const cells = row.querySelectorAll("td");

			const name = prompt("Enter student name:", cells[1].textContent);
			if (name === null) return;

			const email = prompt("Enter email:", cells[2].textContent);
			if (email === null) return;

			const ageInput = prompt("Enter age:", cells[3].textContent);
			if (ageInput === null) return;

			const course = prompt("Enter course:", cells[4].textContent);
			if (course === null) return;

			const student = {
				name: name.trim(),
				email: email.trim(),
				age: Number(ageInput),
				course: course.trim()
			};

			if (!student.name || !student.email ||
				!student.course || !Number.isInteger(student.age) ||
				student.age < 1) {
				alert("Please enter valid student details.");
				return;
			}

			try {
				const response = await fetch(`${API_URL}/${id}`, {
					method: "PUT",
					headers: {
						"Content-Type": "application/json"
					},
					body: JSON.stringify(student)
				});

				const result = await response.json();

				if (!response.ok) {
					throw new Error(result.message || result.error || "Update failed");
				}

				alert("Student updated successfully!");
				await loadStudents();

			} catch (error) {
				console.error(error);
				alert("Error updating student: " + error.message);
			}
		}

		// Delete student
		if (action === "delete") {
			const confirmDelete = confirm(
				"Are you sure you want to delete this student?"
			);

			if (!confirmDelete) return;

			try {
				const response = await fetch(`${API_URL}/${id}`, {
					method: "DELETE"
				});

				const result = await response.json();

				if (!response.ok) {
					throw new Error(result.message || result.error || "Delete failed");
				}

				alert("Student deleted successfully!");
				await loadStudents();

			} catch (error) {
				console.error(error);
				alert("Error deleting student: " + error.message);
			}
		}
	});

	// Initial loading
	loadStudents();
});
