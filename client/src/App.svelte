<script>
    import { Router, Route, Link } from "svelte-routing"
    import Frontpage from "./pages/frontpage/Frontpage.svelte";
  import Login from "./pages/login/Login.svelte";
  import Register from "./pages/register/Register.svelte";
  import Profile from "./pages/profilepage/Profile.svelte";
</script>

<Router>
    <nav>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/profile">Profile</Link>
    </nav>
    <div>
        <Route path="/"><Frontpage /></Route>
        <Route path="/login"><Login /></Route>
        <Route path="/register"><Register /></Route>
        <Route path="/profile"><Profile /></Route>
    </div>
</Router>