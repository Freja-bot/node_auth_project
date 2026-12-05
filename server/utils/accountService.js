import db from "../database/connection.js";
import bcrypt from "bcrypt";

export async function registerAccount(registrationData) {
    const { username, email, password } = registrationData;
    let hashedPassword;
    try{
        hashedPassword = await bcrypt.hash(password, 14);
    }catch(err){
        throw "password could not be safely saved. Please try a different one";
    }
    try{
        db.prepare("INSERT INTO accounts username, email, password VALUES(?, ?, ?)").run(username, email, hashedPassword);
    }catch(err){
        let message = "Something went wrong";
        if(err?.errcode == 2067){
            if(err?.message.includes("username")){
                message = `A user with the username ${username} already exists`;
            }else if(err?.message.includes("email")){
                message = `A user has already registered ${email}`;
            }
        }
        throw message
    }
}

export async function loginAccount(loginData){
    const { username, password } = loginData;
    let foundAccount;
    try{
        foundAccount = db.prepare("SELECT username, password FROM accounts WHERE username = ?").get(username);
    }catch(err){
        throw "Something went wrong loggin in";
    }
    
    if(foundAccount === undefined){
        throw `An account with the username "${username}", does not exists.`
    }
    if(!await bcrypt.compare(password, foundAccount.password)){
        throw "The provided password was not accepted"
    }
    return { 
        username: foundAccount.username,
        email: foundAccount.email
    };
}

export function getAccountByUsername(username){
    let foundAccount;
    try{
        foundAccount = db.prepare("SELECT username, email FROM accounts WHERE username = ?").get(username);
    }catch(err){
        throw "Something went wrong collection your account";
    }
    if(foundAccount === undefined){
        throw `An account with the username "${username}", does not exists.`
    }else{
        return { 
            username: foundAccount.username,
            email: foundAccount.email
        };
    }
}