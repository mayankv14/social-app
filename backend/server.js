const express = require ("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const authMiddleware = require("./middleware/auth");
const postRoutes = require("./routes/posts");
const cors = require("cors");

require("dotenv").config();

const app = express();
app.use(cors());

app.use(express.json());
app.use("/api/posts", postRoutes);

app.use((req, res, next) => {
    console.log("GLOBAL BODY:", req.body);
    next();
});

app.use("/api/auth", authRoutes);

// app.use("/api/auth", authRoutes);

console.log("URI =", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.get("/", (req,res) => {
    res.send("Server Running");
});

app.get("/api/protected", authMiddleware, (req, res) => {
    res.json({
        message: "Protected route accessed",
        user: req.user,
    });
});



// app.post("/test", (req, res) => {
//     console.log("TEST BODY:", req.body);
//     res.json(req.body);
// });


app.listen(process.env.PORT, () => {
    console.log(`server running on port ${process.env.PORT}`);
});