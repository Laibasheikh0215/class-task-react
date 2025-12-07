import { useState } from "react";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "" || password === "") {
      setError("All fields are required!");
    } else {
      setError("");
      alert("Login Successful!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
      <br />
      <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" />
      <br />
      <button type="submit">Login</button>
{error && <p className="error">{error}</p>}
    </form>
  );
}
