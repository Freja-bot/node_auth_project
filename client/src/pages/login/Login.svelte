<script>
  import { navigate } from "svelte-routing";
    import { USERNAME } from "../../stores/sessionStore.js";

    import { fetchPost } from "../../utils/fetch.js";
    import { sendNotification } from "../../utils/notify.js";

    let username = $state("username");
    let password = $state("password");
    let errorMessages = $state([]);

    async function login(event){
        event.preventDefault();
        try{
            const result = await fetchPost("login", { username, password }, {withCredentials: true});
            if(!result.data.isLoggedIn){
                errorMessages = result.data.errorMessages;
                throw {messages: result.data.errorMessages, type: "warning"}
            }else{
                $USERNAME = result.data.username;
                sendNotification(`Welcome ${result.data.username}`, "info")
                errorMessages = [`Welcome ${result.data.username}`];
                navigate("/profile", { replace: true })
            }
        }catch(err){
            err.messages.forEach(message => {sendNotification(message, err.type)});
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