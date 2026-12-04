<script>
    import { onMount } from "svelte";
    import { navigate } from "svelte-routing";

    import { USERNAME } from "../stores/sessionStore";

    import { fetchGet } from "../utils/fetch.js";

    let {children} = $props();
    let isAuthorized = $state(false);

        async function getAccount(){
        const result = await fetchGet("sessions");
        if(!result.isLoggedIn){
            console.log(result)
            $USERNAME = null;
            navigate("/login", { replace: true });
        }else{
            console.log(result);
            $USERNAME = result.username;
            isAuthorized = true;
        }
    }
    onMount(() => {
        console.log("mounting")
        if($USERNAME !== null){
            isAuthorized = true;
        }else{
            getAccount();
        }
    });
    console.log(`is authorized: ${isAuthorized}`)
</script>
{#if isAuthorized}
{@render children()}
{/if}