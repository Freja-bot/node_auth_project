const userDatabase = [{
    id: 1,
    username: "Freja",
    email: "freja@email.com",
    password: "$2b$14$q9ZsubLtqbCvHVGsx/i1cO9mBAfhMylFqkpBUJ0s21yzlSm6jC77m" // Secret123!
}];

import bcrypt from "bcrypt";

export async function registerAccount(registrationData) {
    const { username, email, password } = registrationData;
    if(queryAccountByUsername(username) !== undefined){
        throw `An account with the username "${username}", already exists.`
    }
    userDatabase.push({
        id: genreateId(),
        username,
        email,
        password: await bcrypt.hash(password, 14)
    });
}

export async function loginAccount(loginData){
    console.log(loginData)
    const { username, password } = loginData;
    const foundAccount = queryAccountByUsername(username);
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

export function getAccounts(){
    return userDatabase;
}

export function getAccountByUsername(username){
    const foundAccount = queryAccountByUsername(username);
    console.log(foundAccount)
    if(foundAccount === undefined){
        throw `An account with the username "${username}", does not exists.`
    }else{
        return { 
            username: foundAccount.username,
            email: foundAccount.email
        };
    }
}

function queryAccountByUsername(username){
    return userDatabase.find(user => user.username === username);
}

function genreateId(){
    return userDatabase.length + 1;
}