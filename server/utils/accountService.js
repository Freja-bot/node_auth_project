const userDatabase = [{
    id: 1,
    username: "Freja",
    email: "freja@email.com",
    password: "$2b$14$q9ZsubLtqbCvHVGsx/i1cO9mBAfhMylFqkpBUJ0s21yzlSm6jC77m" // Secret123!
}];

import bcrypt from "bcrypt";

export async function registerAccount(registrationData) {
    const { username, email, password } = registrationData;
    if(getAccountByUsername(username) !== undefined){
        throw `An account with the username "${username}", already exists.`
    }
    userDatabase.push({
        id: genreateId(),
        username,
        email,
        password: await bcrypt.hash(password, 14)
    });
}

export function getAccounts(){
    return userDatabase;
}

function getAccountByUsername(username){
    return userDatabase.find(user => user.username === username);
}

function genreateId(){
    return userDatabase.length + 1;
}