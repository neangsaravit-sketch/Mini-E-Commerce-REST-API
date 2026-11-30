const express = require("express");
const path = require("path");
const route = require("./routes/product.route.js");
//const path = require("path");



const app = express();
app.use(express.json());


// async function testDatabase() {
//     try {
//         const connection = await pool.getConnection();

//         console.log("MySQL connected successfully");

//         connection.release();
//     } catch (error) {
//         console.error("MySQL connection failed:", error.message);
//     }
// }
// testDatabase();

app.use("/api/v1", route);

//404 - Not Found
app.use((req, res) => {
   const filePath = path.join(__dirname, "public", "404.html");
   res.sendFile(filePath);
});

// 500 - Global Error Handler
app.use((err, req, res, next) => {
    const filePath = path.join(__dirname, "public", "500.html");
    res.sendFile(filePath);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});