const express = require('express');
const cors = require('cors');

const app = express();

// ✅ VERY IMPORTANT — put CORS FIRST
app.use(cors({
  origin: "*",   // allow all (simple fix for now)
}));

app.use(express.json());

// routes
const routes = require('./routes');
app.use('/leads', routes);

// test route
app.get('/test', (req, res) => {
  res.send("Test OK");
});

// start server
app.listen(9123, "0.0.0.0", () => {
  console.log("Server running on port 9123");
});
app.get('/test', (req, res) => {
  res.send("WORKING");
});