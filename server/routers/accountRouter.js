import Router from "express"
import { registerAccount, getAccounts } from "../utils/accountService.js";

const router = Router();

router.post("/api/users", emptyFieldRule, repeatPasswordRule, (req, res) => {
    if(registerAccount(req.body.data)){
        res.send({data: true});
    }else{
        res.send({data: false});
    }
});

function emptyFieldRule(req, res, next) {
    if(!req.body.data.username || !req.body.data.email || !req.body.data.password || !req.body.data.repeatPassword){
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

router.get("/api/users", (req, res) => {
    res.send({data: getAccounts()})
});

export default router;