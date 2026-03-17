import { useState } from "react";
import { useNavigate } from "react-router";

export const LogIn = () => {
  const emailLocalStorage = localStorage.getItem("email");
  const beUrl = import.meta.env.VITE_BE_URL;
  const [email, setEmail] = useState<string>(emailLocalStorage ?? "");
  const [password, setPassowrd] = useState("");
  const navigate = useNavigate();
  const handleLogin = async () => {
    const response = await fetch(`${beUrl}/auth/login`, {
      method: 'POST',
      body: JSON.stringify({email, password}),
      headers: {
        "Content-Type": "application/json"
      }
    });
    const res = await response.json();
    if(res.success) {
      const token = res.data.token;
      const email = res.data.user.email;
      const name = res.data.user.name;
      localStorage.setItem("token", token);
      localStorage.setItem("email", email);
      localStorage.setItem("name", name);
      navigate("/");
    }
  }
  return (
    <div>
      <div>
        <label htmlFor="email">Email: </label>
        <input type="text" id="email" value={email} placeholder="enter your email" onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="password">Password: </label>
        <input type="password" id="password" placeholder="enter your password" onChange={(e) => setPassowrd(e.target.value)}/>
      </div>
      <div>
        <button onClick={handleLogin}>LogIn</button>
      </div>
    </div>
  );
}