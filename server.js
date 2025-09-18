const express = require("express");
const sequelize = require("./config/db");
const app = express();
const PORT = 3000;
const authRoutes = require("./routes/authrouter");
const noteRoutes = require("./routes/noteroute");


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);


// Sync Database
sequelize.sync()
  .then(() => console.log("Database & tables created!"))
  .catch(err => console.error("Error:", err));



app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});