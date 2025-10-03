import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = ({ setUser }) => {
  const [isSignup, setIsSignup] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSpinning, setIsSpinning] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() === "" || password.trim() === "") return;
    if (isSignup && name.trim() === "") return;

    const username = isSignup ? name : email.split("@")[0];
    setUser(username);

    if (isSignup) {
      // Start spinning animation
      setIsSpinning(true);

      // After animation, stop spinning and switch to login
      setTimeout(() => {
        setIsSpinning(false);
        setIsSignup(false);
        setName("");
        setEmail("");
        setPassword("");
      }, 1500); // animation duration matches CSS
    } else {
      navigate("/lendborrow");
    }
  };

  return (
    <div className={`login-container ${isSpinning ? "spin-animation" : ""}`}>
      <div className="login-left">
        <h1>WELCOME</h1>
        <p>Where every hunt is an adventure to uncover.</p>
      </div>

      <div className="login-right">
        <div className="login-box">
          <h2>{isSignup ? "Register" : "Login"}</h2>

          <form onSubmit={handleSubmit} className="login-form">
            {isSignup && (
              <>
                <label>Username</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={isSpinning}
                />
              </>
            )}

            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isSpinning}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isSpinning}
            />

            <button type="submit" disabled={isSpinning}>
              {isSignup ? "Register" : "Login"}
            </button>
          </form>

          <p className="toggle-text">
            {isSignup
              ? "Already have an account?"
              : "Don’t have an account?"}{" "}
            <span onClick={() => !isSpinning && setIsSignup(!isSignup)}>
              {isSignup ? "Sign In" : "Register"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
