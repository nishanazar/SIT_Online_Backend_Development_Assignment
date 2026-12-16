const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.use("/api/auth", authRoutes);

// URL that matches no route
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Central error handler: hides internal details from the user
app.use((error, req, res, next) => {
  const status = error.status || 500;
  const message = status === 500 ? "Something went wrong" : error.message;

  if (status === 500) console.error("Server error:", error.message);
  res.status(status).json({ message });
});

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();