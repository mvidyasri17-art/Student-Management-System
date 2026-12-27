const mysql = require("mysql2");

const db = mysql.createConnection({allowPublicKeyRetrieval: true,
	host: "localhost",
	user: "root",
	password: "Mani1234",
	database: "student_management"

});

db.connect((err) => {
	if (err) {
		console.error("Database connection failed:", err);
		return;
	}
	console.log("MySQL Database Connected!");
});

module.exports = db;
