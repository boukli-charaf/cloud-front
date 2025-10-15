import { useState } from "react";
import {  useRegister } from "./use-login";
import { useNavigate } from "react-router-dom";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutateAsync } = useRegister();
  const navigate = useNavigate();
  const onChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const onChangePassword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    console.log("Submitting:", { email, password });
    event.preventDefault();
    try {
      const data = await mutateAsync({ email, password });
      console.log("Login successful:", data);
      localStorage.setItem("token", data.accessToken);
      // navigate to another page here
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="main">
      <p className="text">Login Form</p>
      <form onSubmit={onSubmit} className="form">
        <input
          className="input"
          value={email}
          onChange={onChangeEmail}
          type="text"
          placeholder="Username"
        />
        <input
          className="input"
          value={password}
          onChange={onChangePassword}
          type="password"
          placeholder="Password"
        />
        <button className="button" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
