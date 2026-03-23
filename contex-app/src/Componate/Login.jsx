import React, { useState, useContext } from "react";
import UserContex from "../Context/UserContext";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(UserContex);

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ username, password});
  };

  return (
    <div>
      <h1> Login</h1>
      <input
        type="text"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />{''}
      <input
        type="password"
        placeholder="passwrd"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Login;
