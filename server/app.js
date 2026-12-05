import 'dotenv/config';
import express from "express";
import router from "./routers/accountRouter.js";
import helmet from "helmet";
import session from "express-session"
import { rateLimit } from 'express-rate-limit';

const app = express();

app.use(helmet());
console.log(process.env.PORT)
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", process.env.FORNTEND_BASE_URL);
    res.header("Access-Control-Allow-Headers", "Origin, X-request-With, Content-Type, Accept");
    res.header("Access-Control-Allow-Credentials", "true");
    res.header("Access-Control-Allow-Methods", "GET, POST");
    if(req.method === "OPTIONS"){
        return res.sendStatus(204);
    }
    next();
});//

app.use(session({
  secret: process.env.SESSION_KEY,
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false,
    maxAge: 30 * 60 * 1000
    }
}));
//
app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
	limit: 70,
	standardHeaders: 'draft-8',
	legacyHeaders: false,
	ipv6Subnet: 56,
}));

app.use(express.json());

app.use(router);


const PORT = process.env.PORT ?? 8080;
app.listen(PORT, (err) => {
    if(err){
        console.log(`Error: Starting the server with port: ${PORT}`)
    }
    console.log(`Info: Server running on port: ${PORT}`)
});