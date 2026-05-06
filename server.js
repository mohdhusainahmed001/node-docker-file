const express = require("express");

const app = express();
const PORT = 2000;

app.get("/", (req, res) => {
  res.send("Hello from Node.js Docker app running on port 2000!");
});

// IMPORTANT: listen on 0.0.0.0 for Docker
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
