import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { isAuthenticated, login, demoCredentials } = useAuth();
  const [formState, setFormState] = useState({
    email: demoCredentials.email,
    password: demoCredentials.password
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/browse", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((currentState) => ({
      ...currentState,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    try {
      login(formState);
      navigate("/browse", { replace: true });
    } catch (authError) {
      setError(authError.message);
    }
  };

  return (
    <div className="page page--login">
      <section className="login-card">
        <span className="section-heading__eyebrow">Sign In</span>
        <h1>Login to open the movie dashboard</h1>
        <p>
          Public trailer sabko available hai, lekin dashboard ke liye fixed demo credentials use karo.
        </p>

        <div className="credentials-box credentials-box--login">
          <strong>Fixed Login</strong>
          <span>Email: {demoCredentials.email}</span>
          <span>Password: {demoCredentials.password}</span>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              placeholder="demo@moviework.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={formState.password}
              onChange={handleChange}
              placeholder="Movie@123"
              required
            />
          </label>

          {error ? <p className="status-text status-text--error">{error}</p> : null}

          <Button type="submit" className="login-form__button">
            Login to Browse
          </Button>
        </form>
      </section>
    </div>
  );
}
