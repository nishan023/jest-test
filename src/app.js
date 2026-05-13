
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello,This is a simple test API!" });
});

app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "Nishan" },
    { id: 2, name: "Roman Reigns" },
    { id: 3, name: "Brock Lesnar" },
  ];
  res.status(200).json(users);
});

module.exports = app;
