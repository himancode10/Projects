import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Signup() {
const [data, setData] = useState({ email: "", password: "" });
const navigate = useNavigate();


const handleSignup = (e) => {
e.preventDefault();
localStorage.setItem("user", JSON.stringify(data));
alert("Signup Successful. Please Login.");
navigate("/");
};


return (
<div className="container">
<h2 style={{ textAlign: "center" }}>Signup</h2>
<form onSubmit={handleSignup}>
<input
type="email"
placeholder="Email"
onChange={(e) => setData({ ...data, email: e.target.value })}
/>
<input
type="password"
placeholder="Password"
onChange={(e) => setData({ ...data, password: e.target.value })}
/>
<button>Signup</button>
</form>
<p className="link" onClick={() => navigate("/")}>Already have an account? Login</p>
</div>
);
}