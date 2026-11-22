import express from "express"

const app = express();

app.get("/", (req, res) => {
    res.send({data: "front page"});
});

app.listen(8080);