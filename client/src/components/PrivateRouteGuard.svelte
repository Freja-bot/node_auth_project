<script>
    import { onMount } from "svelte";
    import { navigate } from "svelte-routing";

    import { USERNAME } from "../stores/sessionStore";

    import { fetchGet } from "../utils/fetch.js";
    import { sendNotification } from "../utils/notify.js";

    let {children} = $props();
    let isAuthorized = $state(false);

        async function getAccount(){
        try {
            const result = await fetchGet("sessions");
            if(!result.isLoggedIn){
                $USERNAME = null;
                throw {messages: ["Please login to see this content."], type: "warning"}
                navigate("/login", { replace: true });
            }else{
                $USERNAME = result.username;
                isAuthorized = true;
            }
        }catch(err){
            err.messages.forEach(message => {sendNotification(message, err.type)});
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