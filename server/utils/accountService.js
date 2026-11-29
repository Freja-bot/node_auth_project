const userDatabase = [{
    id: 1,
    username: "Freja",
    email: "freja@email.com",
    password: "secret"
}];

export function registerAccount(registrationData) {
    if(getAccountByUsername(registrationData.username) !== undefined){
        throw `An account with the username "${registrationData.username}", already exists.`
    }
    registrationData.id = genreateId();
    delete registrationData.repeatPassword
    userDatabase.push(registrationData);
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