const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const app = express();
app.use(cors());

const SECRET_KEY = "givenAdminSecretkey";
const JWT_SECRET = "your_jwt_secret";

app.use(express.json());

// now before allowing to protected route let's write a verify route
//--- means a page/route only access by user when jwt is valid
const verifyJWT = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) {
    res.status(401).json({ message: "no token provided" });
  }

  try {
    console.log(token);
    const deToken = jwt.verify(token, JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token provided" });
  }
};

//accessible by anyone
app.post("/admin/login", (req, res) => {
  const { secret } = req.body;

  if (secret == SECRET_KEY) {
    const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "24h" });
    res.json({ message: "access granted", token });
  } else {
    res.json({ message: "Invalid Key" });
  }
});

//protected route
app.get("/admin/api/data", verifyJWT, (req, res) => {
  res.json({ message: "Protected route accessible" });
});

app.listen(3000, () => {
  console.log("app is running on port 3000");
});
