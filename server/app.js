import express from "express"

const app = express();

app.get("/", (req, res) => {
    res.send({data: "front page"});
});

const PORT = process.env.PORT ?? 8080;

app.listen(PORT, (err) => {
    if(err){
        console.log(`Error: Starting the server with port: ${PORT}`)
    }
    console.log(`Info: Server running on port: ${PORT}`)
});