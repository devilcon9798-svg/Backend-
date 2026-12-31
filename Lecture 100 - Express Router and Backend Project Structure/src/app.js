import express from "express"
import routes from "./routers/index.js"
const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
    res.send("OK")
});

// route mounting 
app.use("/api", routes);


app.listen(PORT, () => {
    console.log("Server is running on PORT :", PORT)
})