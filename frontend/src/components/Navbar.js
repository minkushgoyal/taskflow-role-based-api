import { LogOut, ShieldCheck, Sparkles } from "lucide-react";

const Navbar = ({ user, onLogout, onNavigate }) => {
  return (
    <header className="navbar">
      <button className="brand" type="button" onClick={() => onNavigate("dashboard")}>
        <span className="brand-mark"><Sparkles size={18} /></span>
        <span>
          <strong>TaskFlow</strong>
          <small>Secure workspace</small>
        </span>
      </button>

      <nav className="nav-actions">
        {user ? (
          <>
            <span className="user-chip"><ShieldCheck size={16} />{user.name} - {user.role}</span>
            <button className="ghost-button icon-text-button" type="button" onClick={onLogout}>
              <LogOut size={17} />
              Logout
            </button>
          </>
        ) : (
          <>
            <button className="ghost-button" type="button" onClick={() => onNavigate("login")}>Login</button>
            <button type="button" onClick={() => onNavigate("register")}>Register</button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
