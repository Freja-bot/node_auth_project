import 'dotenv/config';
import Router from "express"
import { registerAccount, loginAccount, getAccountByUsername } from "../utils/accountService.js";
import { sendMail } from "../utils/mailService.js";

const router = Router();

router.post("/api/users", emptyFieldRule, validCharacterRule, repeatPasswordRule, async (req, res) => {
    console.log(req.body)
    try{
        await registerAccount(req.body.data);
        await sendMail(
            req.body.data.email,
            "Welcome to your personal email viewer",
            `Dear ${req.body.data.username},
            
            We would like to welcome you to your safe email viewer, where you can sefly view your email as much as you like.
            You can view your email at any time, by visiting ${process.env.FORNTEND_BASE_URL} and loggin into your account
            We hope you enjoy the experience :)
            
            And thank you, for trusing us with your private email.`
        );
        req.session.username = req.body.data.username;
        res.cookie("public_username", req.body.data.username, {
            maxAge: 30 * 60 * 1000,
            secure: false,
            httpOnly: false
        });
        res.status(201).send({data: {isRegistered: true}});
    }catch(err){
        console.log(err)
        res.status(409).send({data: {
            isRegistered: false,
            errorMessages: [err]
        }});
    }
});

function emptyFieldRule(req, res, next) {
    const { username, email, password, repeatPassword } = req.body.data ?? {};
    const errorMessages = [];
    if (!username){
        errorMessages.push("The field 'username' is missing or empty.");
    }
    if (!email){
        errorMessages.push("The field 'email' is missing or empty.");
    }
    if (!password){
        errorMessages.push("The field 'password' is missing or empty.");
    }
    if (!repeatPassword){
        errorMessages.push("The field 'repeatPassword' is missing or empty.");
    }
    if(errorMessages.length !== 0){
        res.send({data: {
            isRegistered: false,
            errorMessages: errorMessages
        }});
    }else{
        next();
    }
}

function repeatPasswordRule(req, res, next) {
    if(req.body.data.password !== req.body.data.repeatPassword){
        res.send({data: {
            isRegistered: false,
            errorMessages: ["The repeated password is not the same as the first provided password."]
        }});
    }else{
        next();
    }
}

function validCharacterRule(req, res, next){
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{10,}$/;
    const usernamePattern = /^[a-zA-Z0-9_]{3,39}$/;
    const errorMessages = [];
    if(!req.body.data.username.match(usernamePattern)){
        errorMessages.push("Username should always be at least three characters, may only contain upper and lowercase letters, nubers and udnerscores (_).");
    }
    if(!req.body.data.email.match(emailPattern)){
        errorMessages.push("Email must start with text followed by '@' and text followed by '.' and again follwoed by text, like the following example: example@test.domain. ");
    }
    if(!req.body.data.password.match(passwordPattern)){
        errorMessages.push("Password must have at least on lowercase letter and one uppercase letter. One digit and one special character from the following list: ! @ # $ % ^ & *");
    }
    if(errorMessages.length !== 0){
        res.send({data: {
            isRegistered: false,
            errorMessages: errorMessages
        }});
    }else{
        next();
    }
}

router.get("/api/users/:username", (req, res) => {
    if(!req.session.username || req.session.username !== req.params.username){
        return res.status(401).send({data: {
            isLoggedIn: false,
            errorMessages: ["No valid profile was found for your session. Please log in again"]
        }});
    }
    try{
        const profile = getAccountByUsername(req.session.username);
        res.send({data: {
                isLoggedIn: true,
                profile: profile
            }});
    }catch(err){
        res.status(401).send({data: {
            isLoggedIn: false,
            errorMessages: [err]
        }});
    }
});

router.get("/api/logout", (req, res) => {
    if(!req.session.username){
        return res.status(401).send({data: {
            isAuthenticated: false,
            errorMessages: ["No valid profile was found for your session. Please log in again"]
        }});
    }
    try{
        req.session.destroy();
        res.clearCookie("public_username");
        res.send({data: {
                isAuthenticated: true,
            }});
    }catch(err){
        res.status(401).send({data: {
            isAuthenticated: false,
            errorMessages: ["Something went wrong with your session. Please login again"]
        }});
    }
});

router.post("/api/login", emptyFieldLoginRule, async (req, res) => {
    try {
        const username = await loginAccount(req.body.data);
        req.session.username = username;
        res.cookie("public_username", username, {
            maxAge: 30 * 60 * 1000,
            secure: false,
            httpOnly: false
        });
        res.status(201).send({data: {
            isLoggedIn: true,
            username: username
        }});
    }catch(err){
        res.status(401).send({data: {
            isLoggedIn: false,
            errorMessages: [err]
        }});
    }
});

router.get("/api/sessions", (req, res) => {
    if(!req.session.username){
        return res.status(401).send({data: {
            isLoggedIn: false,
            errorMessages: ["No valid profile was found for your session. Please log in again"]
        }});
    }
    try{
        const profile = getAccountByUsername(req.session.username);
        res.send({data: {
                isLoggedIn: true,
                username: profile.username
            }});
    }catch(err){
        res.status(401).send({data: {
            isLoggedIn: false,
            errorMessages: [err]
        }});
    }
});

function emptyFieldLoginRule(req, res, next) {
    const { username, password } = req.body.data ?? {};
    const errorMessages = [];
    if (!username){
        errorMessages.push("The field 'username' is missing or empty.");
    }
    if (!password){
        errorMessages.push("The field 'password' is missing or empty.");
    }
    if(errorMessages.length !== 0){
        res.send({data: {
            isRegistered: false,
            errorMessages: errorMessages
        }});
    }else{
        next();
    }
}

export default router;