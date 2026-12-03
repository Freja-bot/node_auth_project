<script>
    import { USERNAME } from "../../stores/sessionStore.js";

    import { fetchPost } from "../../utils/fetch.js";

    let username = $state("username");
    let password = $state("password");
    let errorMessages = $state([]);

    async function login(event){
        event.preventDefault();
        const result = await fetchPost("login", { username, password }, {withCredentials: true});
        console.log(result)
        if(!result.data.isLoggedIn){
            errorMessages = result.data.errorMessages;
        }else{
            $USERNAME = result.data.username;
            errorMessages = [result.data.username];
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