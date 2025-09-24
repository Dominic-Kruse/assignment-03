import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

let users = [];

app
  .use(cors())
  .use(express.json())
  .use(express.urlencoded({ extended: true }))
  .listen(PORT, () => {
    console.log("Server has started at http://localhost:3000");
  });

app.post("/signup", (req, res) => {
 const {username, email, password} = req.body;
 const existingUser = users.find(u => u.username === username)

 if (existingUser) {
  return res.status(400).json({message: "Username is already taken"})
 }
 users.push({username, email, password})
 console.log("Users:", users)

 res.json({message: "signup successful", user: {username, email}})
});

app.post("/login", (req, res) => {
  const { username, password, email } = req.body;

 
  const user = users.find(u => u.username === username && u.password === password && u.email === email);

  if (user) {
    console.log("Login successful:", user);
    res.json({ message: "Login successful", user: { username: user.username, email: user.email } });
  } else {
    res.status(401).json({ message: "Invalid username, email or password" });
  }
});
