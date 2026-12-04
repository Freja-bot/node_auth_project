<script>
    import { Route } from "svelte-routing";

    import PrivateRouteGuard from "./PrivateRouteGuard.svelte";
    import Profile from "../pages/profilepage/Profile.svelte";

    let { path, component } = $props();

</script>
<Route {path} >
    <PrivateRouteGuard>
        {#snippet children()}
            <Profile />
        {/snippet}
    </PrivateRouteGuard>
</Route>