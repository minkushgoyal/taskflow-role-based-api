import { LockKeyhole } from "lucide-react";

const ProtectedRoute = ({ user, children, onNavigate }) => {
  if (!user) {
    return (
      <main className="auth-page">
        <section className="auth-panel">
          <div className="auth-icon"><LockKeyhole size={22} /></div>
          <span className="eyebrow">Secure area</span>
          <h1>Login required</h1>
          <p className="auth-copy">Please login to manage your tasks.</p>
          <button type="button" onClick={() => onNavigate("login")}>Go to login</button>
        </section>
      </main>
    );
  }

  return children;
};

export default ProtectedRoute;
