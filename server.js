const express = require("express")
const app = express() // This 'app' object is our server factory

app.get("/", (req, res) => {
  // res.json() formats our message as a clean JSON string
  res.json({ message: "Hello from the backend!" })
})
const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
