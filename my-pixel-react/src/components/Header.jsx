import { useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();
  const titles = {
    "/": ["Dashboard", "Monday, 25 November"],
    "/students": ["Students", "Manage student records and profiles"],
    "/courses": ["Courses", "Plan, organize and manage classes"],
    "/contact": ["Support", "Get help and contact the school"]
  };
  const [title, subtitle] = titles[location.pathname] || ["Dashboard", "School overview"];

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Brightview Academy</p>
        <h1>{title}</h1>
        <p className="topbar-subtitle">{subtitle}</p>
      </div>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Notifications">♢<span className="notification-dot" /></button>
        <div className="profile-chip"><div className="avatar">AM</div><div><strong>Alex Morgan</strong><small>Administrator</small></div></div>
      </div>
    </header>
  );
}

export default Header;
