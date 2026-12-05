import db from "./connection.js";
console.log("database ctreating");
const createMode = process.argv.includes("--create-database");
if(createMode){
    db.exec("DROP TABLE IF EXISTS accounts");
}

db.exec(`
    CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username  VARCHAR(255) UNIQUE NOT NULL,
    email  VARCHAR(255) UNIQUE NOT NULL,
    password  VARCHAR(255) NOT NULL
    );`
);

if(createMode){
    db.exec("INSERT INTO accounts (username, email, password) VALUES('Freja', 'user@example.com', '$2b$14$q9ZsubLtqbCvHVGsx/i1cO9mBAfhMylFqkpBUJ0s21yzlSm6jC77m')");
}