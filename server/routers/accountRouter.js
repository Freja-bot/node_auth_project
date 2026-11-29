import Router from "express"
import { registerAccount, getAccounts } from "../utils/accountService.js";

const router = Router();

router.post("/api/users", emptyFieldRule, validCharacterRule, repeatPasswordRule, (req, res) => {
    if(registerAccount(req.body.data)){
        res.send({data: true});
    }else{
        res.send({data: false});
    }
});

function emptyFieldRule(req, res, next) {
    const { username, email, password, repeatPassword } = req.body.data ?? {};
    if(!username || !email || !password || !repeatPassword){
        res.send({data: false});
    }else{
        next();
    }
}

function repeatPasswordRule(req, res, next) {
    if(req.body.data.password !== req.body.data.repeatPassword){
        res.send({data: false});
    }else{
        next();
    }
}

function validCharacterRule(req, res, next){
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{10,}$/;
    const usernamePattern = /^[a-zA-Z][a-zA-Z0-9_]{2,39}$/;
    if(!req.body.data.username.match(usernamePattern) || !req.body.data.email.match(emailPattern) || !req.body.data.password.match(passwordPattern)){
        res.send({data: false});
    }else{
        next();
    }
}

router.get("/api/users", (req, res) => {
    res.send({data: getAccounts()})
});

export default router;