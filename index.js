const express = require ("express");
const mongoose = require ("mongoose");
const app = express();
const port = 3000;
require("dotenv").config();

app.listen(port, () => {
	console.log(`Server is running on port ${port}`);
	
});

const connectionString = process.env.CONNECT_STRING

mongoose
	.connect(connectionString)
	.then(() => console.log("Connected to MongoDB"))
	.catch((err) => console.log(err));
	
//4fixmCemgBjuDWbO
//kaihidoro123_db_user
//X5yk9k4Q9kNMjaSO