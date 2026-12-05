<script>
    import { Router, Route, Link } from "svelte-routing"

    import PrivateRoute from "./components/PrivateRoute.svelte";
    import Frontpage from "./pages/frontpage/Frontpage.svelte";
    import Login from "./pages/login/Login.svelte";
    import Register from "./pages/register/Register.svelte";
    import Logout from "./components/Logout.svelte";
    import Profile from "./pages/profilepage/Profile.svelte";
</script>

<Router>
    <nav>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/logout">Logout</Link>
        <Link to="/profile">Profile</Link>
    </nav>
    <div>
        <Route path="/"><Frontpage /></Route>
        <Route path="/login"><Login /></Route>
        <Route path="/register"><Register /></Route>
        <Route path="/logout"><Logout /></Route>
        <PrivateRoute path="/profile"></PrivateRoute>
    </div>
</Router>