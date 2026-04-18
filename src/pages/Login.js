import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login(){

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [error,setError] = useState("");

const handleLogin = () => {

if(!email || !password){
setError("Please enter email and password");
return;
}

const users = JSON.parse(localStorage.getItem("users")) || [];

const user = users.find(
(u)=> u.email === email && u.password === password
);

if(user){
navigate("/");
}
else{
setError("User not found. Please register first.");
}

};

return(

<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh",
background:"#f3f4f6"
}}>

<div style={{
background:"white",
padding:"30px",
borderRadius:"10px",
boxShadow:"0px 4px 10px rgba(0,0,0,0.1)",
width:"320px"
}}>

<h2 style={{marginBottom:"20px",textAlign:"center"}}>Login</h2>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
style={{width:"100%",padding:"10px",marginBottom:"10px"}}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={{width:"100%",padding:"10px",marginBottom:"10px"}}
/>

{error && <p style={{color:"red"}}>{error}</p>}

<button
onClick={handleLogin}
style={{
width:"100%",
padding:"10px",
background:"#6851b2",
color:"white",
border:"none",
borderRadius:"6px"
}}
>
Login
</button>

<p style={{marginTop:"15px",textAlign:"center"}}>
Not registered?{" "}
<Link to="/register" style={{color:"#6851b2",fontWeight:"bold"}}>
Register
</Link>
</p>

</div>

</div>

);
}

export default Login;