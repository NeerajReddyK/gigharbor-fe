import React, { useState, type SetStateAction } from "react";

export const SignUp = ({setAuthType}: {setAuthType: React.Dispatch<React.SetStateAction<"login" | "signup">> } ) => {
  const beUrl = import.meta.env.VITE_BE_URL;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<"client" | "freelancer">("freelancer");
  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRole(e.target.value as SetStateAction<"client" | "freelancer">);
  }

  const handleSubmit = async () => {
    const response = await fetch(`${beUrl}/auth/signup`, {
      method: 'POST',
      body: JSON.stringify({name, email, password, role: selectedRole}),
      headers: {
        "Content-Type": "application/json"
      }
    });
    if(response.status === 201) {
      localStorage.setItem("email", email);
      setAuthType("login");
      console.log("success, moving to login");
    }
  }
  return (
    <div>
      <div>
        <label htmlFor="name">Name: </label>
        <input type="text" id="name" placeholder="type your name" onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="email">Email: </label>
        <input type="text" id="email" placeholder="type your email" onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="password">Password: </label>
        <input type="password" id="password" placeholder="type your password" onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div>
        <label htmlFor="role">Role: </label>
        <select id="role" value={selectedRole} onChange={handleRoleChange}>
          <option value="freelancer" defaultChecked>Freelancer</option>
          <option value="client">Client</option>
        </select>
      </div>

      <button type="submit" className="auth-btn" onClick={handleSubmit}>submit</button>
    </div>
  );
}