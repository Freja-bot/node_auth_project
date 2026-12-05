<script>
    import { navigate } from "svelte-routing";

    import { USERNAME } from "../../stores/sessionStore";

    import { fetchGet } from "../../utils/fetch.js";

    let user = $state(null);
    
    if($USERNAME === null){
        navigate("/login", { replace: true });
    }else{
    
        async function getAccount(){
            try{
                const result = await fetchGet("users", {pathParameter: $USERNAME});
                if(!result.isLoggedIn){
                    navigate("/login", { replace: true });
                }else{
                    user = {
                        username: result.profile.username,
                        email: result.profile.email
                    }
                }
            }catch(err){
                console.log(err);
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