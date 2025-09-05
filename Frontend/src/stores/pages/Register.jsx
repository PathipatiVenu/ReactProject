import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Register =()=>{

    return(
         <>
    <Navbar />
        <div className='register-wrapper'>
            <div className="register-container">
<form >
<h2>Create Account</h2>
<input type="text" name="username" placeholder="Full Name"  />
<input type="email" name="email" placeholder="Email"  />
<input type="password" name="password" placeholder="Password"  />
<button type="submit">Register</button>
<p>Already have an account? <Link to="/login">Login</Link></p>
</form>
</div>

        </div>
        </>
    )
}
export default Register