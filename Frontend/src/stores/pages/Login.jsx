import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
const Login =()=>{
    return(
        <>
    <Navbar/>
    <div className="login-wrapper">
<div className="login-container">
<form >
<h2>Login</h2>
<input type="email" name="email" placeholder="Email" />
<input type="password" name="password" placeholder="Password" />
<button type="submit">Login</button>
<p>Don't have an account? <Link to="/Register">Register</Link></p>
</form>
</div>
</div>
        </>
    )
    
}
export default Login