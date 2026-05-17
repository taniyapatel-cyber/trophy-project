const express = require("express");

const dotenv = require("dotenv");

const cors = require("cors");

const connectDB =
require("./config/db");


// dotenv
dotenv.config();


// database
connectDB();


// app
const app = express();


// middleware
app.use(cors());

app.use(express.json());


// routes
app.use(
  "/api/auth",
  require("./routes/authroutes")
);
app.use(
  "/api/protected",
  require("./routes/protectedroutes")
);

app.use(
  "/api/journal",
  require("./routes/journalRoutes")
);

app.use(
  "/api/dashboard",
  require("./routes/dashboardRoutes")
);

// test route
app.get("/", (req, res) => {

  res.send("API Running");

});


// server
const PORT =
process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log(
    `Server running on ${PORT}`
  );

});