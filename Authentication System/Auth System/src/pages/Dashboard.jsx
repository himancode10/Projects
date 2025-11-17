import { useNavigate } from "react-router-dom";


export default function Dashboard() {
const navigate = useNavigate();
const user = JSON.parse(localStorage.getItem("loggedIn"));


const logout = () => {
localStorage.removeItem("loggedIn");
navigate("/");
};


return (
<div className="container" style={{ textAlign: "center" }}>
<h2>Welcome, {user.email}</h2>
<button onClick={logout} style={{ background: "#dc2626" }}>Logout</button>
</div>
);
}