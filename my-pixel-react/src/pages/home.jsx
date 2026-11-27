function Home() {
  const stats = [
    ["1,284", "Students", "+42 this term", "blue"],
    ["48", "Teaching staff", "4 on leave", "violet"],
    ["36", "Active courses", "Across 8 grades", "orange"],
    ["94%", "Attendance", "+2.4% this month", "green"]
  ];

  const activities = [
    ["MS", "Damaris Jebet", "New student admission", "10 min ago", "New"],
    ["RK", "Mathematics Department", "Grade 8 assessment published", "38 min ago", "Academic"],
    ["JN", "James Kamau", "Fee payment received", "1 hr ago", "Finance"]
  ];

  return (
    <>
      <section className="welcome-banner">
        <div><p>Good morning, Alex</p><h2>Here’s what is happening at Brightview.</h2></div>
        <button className="primary-button">+ Add student</button>
      </section>

      <section className="stats-grid">
        {stats.map(([value, label, note, tone]) => (
          <article className="stat-card" key={label}><div className={`stat-icon ${tone}`}>{label[0]}</div><div><p>{label}</p><strong>{value}</strong><small>{note}</small></div></article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel attendance-panel">
          <div className="panel-heading"><div><p className="panel-kicker">THIS WEEK</p><h3>Attendance overview</h3></div><select aria-label="Attendance period"><option>This week</option><option>This month</option></select></div>
          <div className="chart-bars">
            {[82,68,92,78,88,58,48].map((height,index) => <div className="bar-column" key={index}><div className="bar-track"><i style={{height:`${height}%`}} /></div><span>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][index]}</span></div>)}
          </div>
        </article>

        <article className="panel">
          <div className="panel-heading"><div><p className="panel-kicker">UPCOMING</p><h3>Today’s schedule</h3></div><button className="text-button">View calendar</button></div>
          <div className="schedule-list">
            <div className="schedule-item"><time>09:00</time><div><strong>Grade 8 Mathematics</strong><span>Room 204 • 32 students</span></div></div>
            <div className="schedule-item"><time>11:30</time><div><strong>Staff coordination meeting</strong><span>Conference Room</span></div></div>
            <div className="schedule-item"><time>14:00</time><div><strong>Parents & teachers forum</strong><span>Main Hall • 18 attendees</span></div></div>
          </div>
        </article>
      </section>

      <section className="panel recent-panel">
        <div className="panel-heading"><div><p className="panel-kicker">LATEST UPDATES</p><h3>Recent activity</h3></div><button className="text-button">View all</button></div>
        <div className="activity-list">
          {activities.map(([initials,name,action,time,type]) => <div className="activity-item" key={name}><div className="avatar small">{initials}</div><div className="activity-main"><strong>{name}</strong><span>{action}</span></div><span className={`status-pill ${type.toLowerCase()}`}>{type}</span><time>{time}</time></div>)}
        </div>
      </section>
    </>
  );
}

export default Home;
