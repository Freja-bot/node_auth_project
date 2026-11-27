const userDatabase = [{
    id: 1,
    username: "Freja",
    email: "freja@email.com",
    password: "secret"
}];

export function registerAccount(registrationData) {
    registrationData.id = genreateId();
    delete registrationData.repeatPassword
    userDatabase.push(registrationData);
    return true;
}

export function getAccounts(){
    return userDatabase;
}

function genreateId(){
    return userDatabase.length + 1;
}