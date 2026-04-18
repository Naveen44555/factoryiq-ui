import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register(){

const navigate = useNavigate();

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [message,setMessage] = useState("");

const handleRegister = () => {

if(!name || !email || !password){
setMessage("Please fill all fields");
return;
}

const users = JSON.parse(localStorage.getItem("users")) || [];

const userExists = users.find(u => u.email === email);

if(userExists){
setMessage("User already registered");
return;
}

users.push({name,email,password});

localStorage.setItem("users", JSON.stringify(users));

setMessage("Registered successfully");

setTimeout(()=>{
navigate("/login");
},1000);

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

<h2 style={{marginBottom:"20px"}}>Register</h2>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
style={{width:"100%",padding:"10px",marginBottom:"10px"}}
/>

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

{message && <p style={{color:"red"}}>{message}</p>}

<button
onClick={handleRegister}
style={{
width:"100%",
padding:"10px",
background:"#6851b2",
color:"white",
border:"none",
borderRadius:"6px"
}}
>
Register
</button>

<p style={{marginTop:"10px"}}>
Already have an account?
<Link to="/login"> Login</Link>
</p>

</div>

</div>

);
}

export default Register;