<script>
    let username = $state("username");
    let email = $state("email@example.com");
    let password = $state("password");
    let repeatPassword = $state("repeat password");

    async function register(event){
        event.preventDefault();
        const response = await fetch("http://localhost:8080/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({data: { username, email, password, repeatPassword }})
        });
        const result = await response.json();
        console.log(result);
    }
</script>

<h1>Register form</h1>

<form onsubmit={register} >
    <label for="username-field">Username</label><br>
    <input bind:value={username} id="username-field" type="text"><br>
    <label for="email-field">Username</label><br>
    <input bind:value={email} id="email-field" type="email" required><br>
    <label for="password-field">Password</label><br>
    <input bind:value={password} id="password-field" type="password" required><br>
    <label for="repeat-password-field">Repeat password</label><br>
    <input bind:value={repeatPassword} id="repeat-password-field" type="password" required><br>
    <input type="submit" value="Register">
</form>