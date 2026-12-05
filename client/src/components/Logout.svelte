<script>
    import { navigate } from "svelte-routing";
    import { fetchGet } from "../utils/fetch.js";
    import { sendNotification } from "../utils/notify.js";
    import { USERNAME } from "../stores/sessionStore.js";

            async function logout(){
                try {
                    const result = await fetchGet("logout", {withCredentials: true});
                    if(result.isAuthenticated){
                        $USERNAME = null;
                        navigate("/", { replace: true });
                    }else{
                        throw {messages: result.errorMessages, type: "warning"}
                        navigate("/login", { replace: true });
                    }
                }catch(err){
                    err.messages.forEach(message => {sendNotification(message, err.type)});
                    navigate("/login", { replace: true });
                    return;
                }
            }
            logout();
        </script>