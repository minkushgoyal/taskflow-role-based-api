import { ArrowRight, CheckCircle2, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import Message from "../components/Message";
import { loginUser } from "../services/authService";

const LoginPage = ({ onAuthSuccess, onNavigate }) => {
  const [form, setForm] = useState({ email: "", password: "" });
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
      const data = await loginUser(form);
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
          <div className="auth-icon"><LockKeyhole size={22} /></div>
          <span><ShieldCheck size={16} /> JWT secured</span>
        </div>
        <span className="eyebrow">Welcome back</span>
        <h1>Login to your command center.</h1>
        <p className="auth-copy">A premium task workspace with secure authentication, role access, and fast CRUD workflows.</p>
        <div className="auth-badges">
          <span>REST API</span>
          <span>MongoDB</span>
          <span>Role-based</span>
        </div>
        <Message type="error">{message}</Message>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <button className="full-button" type="submit" disabled={loading}>
            {loading ? "Logging in..." : <>Login <ArrowRight size={18} /></>}
          </button>
        </form>

        <p className="auth-switch">
          New here? <button className="link-button" type="button" onClick={() => onNavigate("register")}>Create an account</button>
        </p>
      </section>

      <aside className="auth-showcase">
        <span className="live-badge"><Sparkles size={15} /> Live API</span>
        <h2>Built like a backend developer’s product demo.</h2>
        <div className="showcase-card">
          <div className="preview-header">
            <span />
            <span />
            <span />
          </div>
          <div className="preview-row">
            <strong>Authentication</strong>
            <em>JWT</em>
          </div>
          <div className="preview-row">
            <strong>Authorization</strong>
            <em>Admin/User</em>
          </div>
          <div className="preview-progress"><span /></div>
        </div>
        <div className="showcase-list">
          <span><CheckCircle2 size={18} /> JWT authentication</span>
          <span><CheckCircle2 size={18} /> Role-based access</span>
          <span><CheckCircle2 size={18} /> MongoDB persistence</span>
        </div>
        <div className="showcase-metrics">
          <span><strong>v1</strong> API</span>
          <span><strong>3</strong> Core flows</span>
          <span><strong>100%</strong> Modular</span>
        </div>
      </aside>
    </main>
  );
};

export default LoginPage;
