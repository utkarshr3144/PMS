import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("BE running")
});

app.listen(3000);