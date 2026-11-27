import { NavLink } from "react-router-dom";
import schoolLogo from "../assets/school-logo.svg";

function Navbar() {
  const links = [
    ["/", "⌂", "Overview"],
    ["/students", "◎", "Students"],
    ["/courses", "▦", "Courses"],
    ["/contact", "◫", "Support"]
  ];

  return (
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><img
  className="brand-mark"
  src={schoolLogo}
  alt="Brightview Academy crest"
/></div><div><strong>Brightview</strong><small>School Management</small></div></div>
      <nav className="side-nav" aria-label="Main navigation">
        {links.map(([to, icon, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
            <span className="nav-icon">{icon}</span><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-card"><span>Academic year</span><strong>2026 / 2027</strong><div className="term-progress"><i /></div><small>Term 1 • 68% complete</small></div>
    </aside>
  );
}

export default Navbar;
