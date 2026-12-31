import express from "express";
import path from "path";

const app = express();
const PORT = 5007;
app.use(express.json());

function globalMiddleware(req, res, next) {
  res.setHeader("Vandana", "Bharti");
  next();
}

app.use(globalMiddleware);
app.use("suraj", express.static(path.join(import.meta.dirname, "public")));

app.get("/", (req, res) => {
  res.send("OK");
});

function middleWare(req, res, next) {
  console.log("middleware executing");
  const id = Number(req.params.id);
  const isOwner = id === 5;

  if (!isOwner) {
    return next();
  }
  res.status(403).json({
    success: false,
    message: "Unathorized",
  });
}

function upadateProfile(req, res) {
  res.json({
    success: true,
    message: "Profile upadted",
  });
}

app.patch("/profile/:id", middleWare, upadateProfile);

app.listen(PORT, (req, res) => {
  console.log(`Server is running : https://localhost:${PORT}`);
});
