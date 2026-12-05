<script>
  import { navigate } from "svelte-routing";
    import { fetchPost } from "../../utils/fetch.js";
    import { sendNotification } from "../../utils/notify.js";

    let username = $state("username");
    let email = $state("email@example.com");
    let password = $state("password");
    let repeatPassword = $state("repeat password");

    let errorMessages = $state([]);

    async function register(event){
        event.preventDefault();
        try{
            const result = await fetchPost("users", { username, email, password, repeatPassword }, {withCredentials: true});
            if(!result.data.isRegistered){
                errorMessages = result.data.errorMessages;
                throw {messages: errorMessages, type: "warning"}
            }else{
                sendNotification("Welcome onboard!", "info");
                errorMessages = ["Welcome onboard!"];
                navigate("/profile", { replace: true });
            }
        }catch(err){
            err.messages.forEach(message => {sendNotification(message, err.type)});
        }
    }
</script>

<h1>Register form</h1>
{#each errorMessages as errorMessage}
    <p>{errorMessage}</p>
{/each}

<form onsubmit={register} >
    <label for="username-field">Username</label><br>
    <input bind:value={username} id="username-field" type="text" required><br>
    <label for="email-field">Username</label><br>
    <input bind:value={email} id="email-field" type="email" required><br>
    <label for="password-field">Password</label><br>
    <input bind:value={password} id="password-field" type="password" required><br>
    <label for="repeat-password-field">Repeat password</label><br>
    <input bind:value={repeatPassword} id="repeat-password-field" type="password" required><br>
    <input type="submit" value="Register">
</form>