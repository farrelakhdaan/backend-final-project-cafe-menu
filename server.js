require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");
const menuRoutes = require("./src/routes/menu.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Cafe Menu API is running" });
});
app.use("/menus", menuRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
