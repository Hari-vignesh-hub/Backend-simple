const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Routes
const noteRoutes = require("./routes/noteRoutes");
app.use("/", noteRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000 🚀");
});