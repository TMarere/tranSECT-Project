import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../universal_css.css"; // Import styles
import type { FC } from 'react';
import { Page } from '@/components/Page.tsx';


  export const HomePage: FC = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (username && password) {
      alert(isRegistering ? "Registration successful!" : "Login successful!");
      navigate("/dashboard");
    } else {
      alert("Please fill all fields.");
    }
  };

  return (
   
    <Page>
    <div className="container">
      <div className="form-container">
        <h2 className="heading-2-login">{isRegistering ? "Register" : "Login"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          {isRegistering && (
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          )}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="login-btn" type="submit">{isRegistering ? "Register" : "Login"}</button>
        </form>
        <p onClick={() => setIsRegistering(!isRegistering)} className="toggle-text">
          {isRegistering ? "Login if you are an existing user" : "Click here to register an account"}
        </p>
      </div>
    </div>
  </Page>
  );
};


