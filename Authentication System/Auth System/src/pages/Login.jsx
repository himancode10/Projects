import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


export default function Login() {
const [data, setData] = useState({ email: "", password: "" });
const navigate = useNavigate();


const handleLogin = (e) => {
e.preventDefault();


const user = JSON.parse(localStorage.getItem("user"));


if (user && user.email === data.email && user.password === data.password) {
localStorage.setItem("loggedIn", JSON.stringify(user));
navigate("/dashboard");
} else {
alert("Invalid Credentials");
}
};


return (
<div className="container">
<h2 style={{ textAlign: "center" }}>Login</h2>
<form onSubmit={handleLogin}>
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
<button>Login</button>
</form>
<p className="link" onClick={() => navigate("/signup")}>Create an account</p>
</div>
);
}