<script>
    import { get } from "svelte/store";
    import { USERNAME } from "../../stores/sessionStore.js";

    let username = $state("username");
    let password = $state("password");
    let errorMessages = $state([]);

    async function login(event){
        event.preventDefault();
        const response = await fetch("http://localhost:8080/api/login", {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({data: { username, password }})
        });
        const result = await response.json();
        if(!result.data.isLoggedIn){
            errorMessages = result.data.errorMessages;
        }else{
            USERNAME.set(result.data.profile.username);
            errorMessages = [result.data.profile.username];
        }
    }
</script>
<h1>Login form</h1>
{#each errorMessages as errorMessage}
    <p>{errorMessage}</p>
{/each}

<form onsubmit={login}>
    <label for="username-field">Username</label><br>
    <input id="username-field" type="text" required bind:value={username}><br>
    <label for="password-field">Password</label><br>
    <input id="password-field" type="password" required bind:value={password}><br>
    <input type="submit" value="Login">
</form>