
import { useState } from "react";
import "../styles/Auth.css";
import { SignUp } from "./SignUp";
import { LogIn } from "./LogIn";

export const Auth = () => {
  const [authType, setAuthType] = useState<"signup" | "login">("signup");
  return (
    <div className="container">
      <div className="first-half">
        <div>
          <button className="auth-btn" onClick={() => setAuthType("signup")}>SignUp</button>
          <button className="auth-btn" onClick={() => setAuthType("login")}>LogIn</button>
        </div>
        <div>
          {
            authType === "signup" && <SignUp setAuthType={setAuthType}/>
          }
          {
            authType === "login" && <LogIn />
          }
        </div>
      </div>
      <div className="second-half">
        Second Half
      </div>
    </div>
  );
}