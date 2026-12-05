<script>
    import { onMount } from "svelte";
    import { navigate } from "svelte-routing";

    import { USERNAME } from "../stores/sessionStore";

    import { fetchGet } from "../utils/fetch.js";

    let {children} = $props();
    let isAuthorized = $state(false);

        async function getAccount(){
        try {
            const result = await fetchGet("sessions");
            if(!result.isLoggedIn){
            $USERNAME = null;
            navigate("/login", { replace: true });
        }else{
            $USERNAME = result.username;
            isAuthorized = true;
        }
        }catch(err){
            console.log(err);
            navigate("/login", { replace: true });
            return;
        }
    }
    onMount(() => {
        if($USERNAME !== null){
            isAuthorized = true;
        }else{
            getAccount();
        }
    });
</script>
{#if isAuthorized}
{@render children()}
{/if}