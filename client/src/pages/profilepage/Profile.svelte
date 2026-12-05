<script>
    import { navigate } from "svelte-routing";

    import { USERNAME } from "../../stores/sessionStore";

    import { fetchGet } from "../../utils/fetch.js";
    import { sendNotification } from "../../utils/notify.js";

    let user = $state(null);
    
    if($USERNAME === null){
        navigate("/login", { replace: true });
    }else{
    
        async function getAccount(){
            try{
                const result = await fetchGet("users", {pathParameter: $USERNAME});
                if(!result.isLoggedIn){
                    throw {messages: ["Please login to see this content.test"], type: "warning"}
                    navigate("/login", { replace: true });
                }else{
                    user = {
                        username: result.profile.username,
                        email: result.profile.email
                    }
                }
            }catch(err){
                err.messages.forEach(message => {sendNotification(message, err.type)});
                return navigate("/login", { replace: true });
            }
        }
        getAccount();
    }
</script>
{#if user }
<h1>Welcome {user.username}!</h1>
<p>Your registered email is: {user.email}</p>
{/if}