<script>
    import { USERNAME } from "./stores/sessionStore.js";
    import { Router, Route, Link } from "svelte-routing"

    import PrivateRoute from "./components/PrivateRoute.svelte";
    import Frontpage from "./pages/frontpage/Frontpage.svelte";
    import Login from "./pages/login/Login.svelte";
    import Register from "./pages/register/Register.svelte";
    import Logout from "./components/Logout.svelte";
    import Profile from "./pages/profilepage/Profile.svelte";
    USERNAME.set(document.cookie.split("; ").find(cookie => cookie.includes("public_username"))?.split("=")[1] || null)
</script>

<Router>
    <nav>
    <Link to="/">Home</Link>
    {#if $USERNAME }
        <Link to="/profile">Profile</Link>
        <Link to="/logout">Logout</Link>
    {:else}
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
    {/if}
        
    </nav>
    <div>
        <Route path="/"><Frontpage /></Route>
        <Route path="/login"><Login /></Route>
        <Route path="/register"><Register /></Route>
        <Route path="/logout"><Logout /></Route>
        <PrivateRoute path="/profile"></PrivateRoute>
    </div>
</Router>