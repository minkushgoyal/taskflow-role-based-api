import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, UserPlus } from "lucide-react";
import { useState } from "react";
import Message from "../components/Message";
import { registerUser } from "../services/authService";

const RegisterPage = ({ onAuthSuccess, onNavigate }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await registerUser(form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onAuthSuccess(data.user);
      onNavigate("dashboard");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-topline">
          <div className="auth-icon"><UserPlus size={22} /></div>
          <span><ShieldCheck size={16} /> Secure signup</span>
        </div>
        <span className="eyebrow">Start organized</span>
        <h1>Create your TaskFlow workspace.</h1>
        <p className="auth-copy">Register a user or admin account and demonstrate a complete MERN authentication flow.</p>
        <div className="auth-badges">
          <span>bcrypt</span>
          <span>JWT</span>
          <span>Swagger docs</span>
        </div>
        <Message type="error">{message}</Message>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} minLength="2" placeholder="Your name" required />

          <label htmlFor="register-email">Email</label>
          <input
            id="register-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            minLength="6"
            placeholder="Minimum 6 characters"
            required
          />

          <label htmlFor="role">Role</label>
          <select id="role" name="role" value={form.role} onChange={handleChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button className="full-button" type="submit" disabled={loading}>
            {loading ? "Creating..." : <>Create account <ArrowRight size={18} /></>}
          </button>
        </form>

        <p className="auth-switch">
          Already registered? <button className="link-button" type="button" onClick={() => onNavigate("login")}>Login</button>
        </p>
      </section>

      <aside className="auth-showcase">
        <span className="live-badge"><Sparkles size={15} /> Backend ready</span>
        <h2>A focused MERN dashboard with production-style patterns.</h2>
        <div className="showcase-card">
          <div className="preview-header">
            <span />
            <span />
            <span />
          </div>
          <div className="preview-row">
            <strong>Password security</strong>
            <em>bcrypt</em>
          </div>
          <div className="preview-row">
            <strong>API versioning</strong>
            <em>/api/v1</em>
          </div>
          <div className="preview-progress"><span /></div>
        </div>
        <div className="showcase-list">
          <span><CheckCircle2 size={18} /> Encrypted passwords</span>
          <span><CheckCircle2 size={18} /> Admin permissions</span>
          <span><CheckCircle2 size={18} /> Swagger API docs</span>
        </div>
        <div className="showcase-metrics">
          <span><strong>2</strong> Roles</span>
          <span><strong>6+</strong> Endpoints</span>
          <span><strong>Clean</strong> MVC</span>
        </div>
      </aside>
    </main>
  );
};

export default RegisterPage;
