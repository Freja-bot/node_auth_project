import Router from "express"
import { registerAccount, getAccounts, loginAccount } from "../utils/accountService.js";

const router = Router();

router.post("/api/users", emptyFieldRule, validCharacterRule, repeatPasswordRule, async (req, res) => {
    try{
        await registerAccount(req.body.data);
         res.status(201).send({data: {isRegistered: true}});
    }catch(err){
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

router.get("/api/users", (req, res) => {
    console.log("test")
    res.send({data: getAccounts()});
});

router.get("/api/users/:username", (req, res) => {
    if(!req.session.profile){
        console.log("no session")
    }
    console.log(req.params.username)
    res.send({data: `test: ${req.params.username}`});
});

router.post("/api/login", emptyFieldLoginRule, async (req, res) => {
    try {
        const profile = await loginAccount(req.body.data);
        req.session.profile = profile;
        res.status(201).send({data: {
            isLoggedIn: true,
            profile: profile
        }});
    }catch(err){
        res.status(404).send({data: {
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